/// <reference types="@testing-library/jest-dom/vitest" />
/* eslint-disable no-restricted-imports */
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type React from "react";
import { describe, expect, it, beforeEach, vi } from "vitest";
import { CssBaseline } from "../mui/index.js";
import {
  ConversationList,
  formatConversationDate,
  type ConversationItem,
} from "./ConversationList.js";

const testTheme = createTheme();

const Wrapper: React.FC<React.PropsWithChildren> = ({ children }) => (
  <ThemeProvider theme={testTheme}>
    <CssBaseline />
    {children}
  </ThemeProvider>
);

const mockConversations: ConversationItem[] = [
  {
    id: "c1",
    title: "First chat",
    updatedAt: new Date().toISOString(),
    modified: true,
  },
  {
    id: "c2",
    title: "Second chat",
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
  },
];

describe("formatConversationDate", () => {
  it("returns 'Today' for today's date", () => {
    expect(formatConversationDate(new Date().toISOString())).toBe("Today");
  });

  it("returns 'Yesterday' for yesterday's date", () => {
    const yesterday = new Date(Date.now() - 86400000).toISOString();
    expect(formatConversationDate(yesterday)).toBe("Yesterday");
  });

  it("returns a relative day count within a week", () => {
    const threeDaysAgo = new Date(Date.now() - 3 * 86400000).toISOString();
    expect(formatConversationDate(threeDaysAgo)).toBe("3 days ago");
  });

  it("falls back to a locale date string beyond a week", () => {
    const longAgo = new Date(Date.now() - 30 * 86400000).toISOString();
    expect(formatConversationDate(longAgo)).toBe(
      new Date(longAgo).toLocaleDateString(),
    );
  });
});

describe("ConversationList", () => {
  let onSelect: (conversationId: string) => void;
  let onNew: () => void;
  let onDelete: (conversationId: string) => void;
  let onRetry: () => void;

  beforeEach(() => {
    onSelect = vi.fn();
    onNew = vi.fn();
    onDelete = vi.fn();
    onRetry = vi.fn();
  });

  it("renders a labelled listbox with the conversations", () => {
    render(
      <Wrapper>
        <ConversationList
          label="History"
          conversations={mockConversations}
          onSelectConversation={onSelect}
        />
      </Wrapper>,
    );

    expect(
      screen.getByRole("listbox", { name: "History" }),
    ).toBeInTheDocument();
    expect(screen.getByText("First chat")).toBeInTheDocument();
    expect(screen.getByText("Second chat")).toBeInTheDocument();
  });

  it("shows the empty state when there are no conversations", () => {
    render(
      <Wrapper>
        <ConversationList conversations={[]} onSelectConversation={onSelect} />
      </Wrapper>,
    );

    expect(screen.getByText(/no conversations yet/i)).toBeInTheDocument();
  });

  it("shows loading indicator while fetching", () => {
    render(
      <Wrapper>
        <ConversationList
          conversations={[]}
          conversationsLoading
          onSelectConversation={onSelect}
        />
      </Wrapper>,
    );

    expect(screen.getByLabelText(/loading conversations/i)).toBeInTheDocument();
  });

  it("shows an error alert with a retry action", () => {
    render(
      <Wrapper>
        <ConversationList
          conversations={[]}
          conversationsError="boom"
          onRetryConversations={onRetry}
          onSelectConversation={onSelect}
        />
      </Wrapper>,
    );

    expect(screen.getByText(/failed to load history/i)).toBeInTheDocument();
    const retry = screen.getByRole("button", { name: /^retry$/i });
    retry.click();
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it("selects a conversation when its option is clicked", async () => {
    const user = userEvent.setup();
    render(
      <Wrapper>
        <ConversationList
          conversations={mockConversations}
          activeConversationId="c2"
          onSelectConversation={onSelect}
        />
      </Wrapper>,
    );

    await user.click(screen.getByText("First chat"));
    expect(onSelect).toHaveBeenCalledWith("c1");
  });

  it("marks the active conversation as selected", () => {
    render(
      <Wrapper>
        <ConversationList
          conversations={mockConversations}
          activeConversationId="c2"
          onSelectConversation={onSelect}
        />
      </Wrapper>,
    );

    expect(
      screen.getByRole("option", { name: /second chat/i }),
    ).toHaveAttribute("aria-selected", "true");
  });

  it("supports ArrowDown / Enter keyboard navigation", async () => {
    const user = userEvent.setup();
    render(
      <Wrapper>
        <ConversationList
          conversations={mockConversations}
          onSelectConversation={onSelect}
        />
      </Wrapper>,
    );

    const options = screen.getAllByRole("option");
    options[0].focus();
    await user.keyboard("{ArrowDown}");
    await user.keyboard("{Enter}");

    expect(onSelect).toHaveBeenCalledWith("c2");
  });

  it("calls onNewConversation from the New conversation button", async () => {
    const user = userEvent.setup();
    render(
      <Wrapper>
        <ConversationList
          conversations={mockConversations}
          onNewConversation={onNew}
          onSelectConversation={onSelect}
        />
      </Wrapper>,
    );

    await user.click(screen.getByRole("button", { name: /new conversation/i }));
    expect(onNew).toHaveBeenCalledTimes(1);
  });

  it("calls onDeleteConversation from a row's delete button", async () => {
    const user = userEvent.setup();
    render(
      <Wrapper>
        <ConversationList
          conversations={mockConversations}
          onDeleteConversation={onDelete}
          onSelectConversation={onSelect}
        />
      </Wrapper>,
    );

    const deleteButtons = screen.getAllByRole("button", {
      name: /^delete conversation/i,
    });
    await user.click(deleteButtons[0]);
    expect(onDelete).toHaveBeenCalledWith("c1");
  });

  it("separates record-linked conversations into their own section", () => {
    render(
      <Wrapper>
        <ConversationList
          conversations={mockConversations}
          recordConversations={[
            {
              id: "r1",
              title: "Linked chat",
              updatedAt: new Date().toISOString(),
            },
          ]}
          onSelectConversation={onSelect}
        />
      </Wrapper>,
    );

    expect(screen.getByText("This record")).toBeInTheDocument();
    expect(screen.getByText("All conversations")).toBeInTheDocument();
    expect(screen.getByText("Linked chat")).toBeInTheDocument();
  });
});
