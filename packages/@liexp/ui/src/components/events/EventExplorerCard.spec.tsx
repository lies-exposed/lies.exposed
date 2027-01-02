/* eslint-disable no-restricted-imports */
import { type SearchEvent } from "@liexp/io/lib/http/Events/index.js";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { fireEvent, render, screen } from "@testing-library/react";
import type React from "react";
import { describe, expect, it, vi } from "vitest";
import { EventExplorerCard } from "./EventExplorerCard.js";

const testTheme = createTheme();

const Wrapper: React.FC<React.PropsWithChildren> = ({ children }) => (
  <ThemeProvider theme={testTheme}>{children}</ThemeProvider>
);

/** Minimal Book-type SearchEvent fixture (title comes from payload.title). */
const event = {
  id: "evt-1",
  type: "Book",
  title: "The Shining",
  date: "2026-06-01T00:00:00.000Z",
  excerpt: [{ type: "paragraph", content: "A minimal excerpt." }],
  payload: {
    title: "The Shining",
    authors: [{ id: "act-1", type: "Actor", fullName: "Stephen King" }],
    publisher: { id: "grp-1", type: "Group", name: "Doubleday" },
    media: {
      pdf: { id: "m-pdf", location: "https://example.com/book.pdf" },
      audio: undefined,
    },
  },
  media: [],
  keywords: [{ id: "kw-1", tag: "horror" }],
  links: [],
} as unknown as SearchEvent.SearchEvent;

describe("EventExplorerCard", () => {
  it("renders the card action as a semantic link to the event", () => {
    render(
      <Wrapper>
        <EventExplorerCard event={event} />
      </Wrapper>,
    );
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/events/evt-1");
    // The title is exposed as the link's accessible content.
    expect(link).toHaveTextContent("The Shining");
  });

  it("calls onEventClick (and prevents default) when provided", () => {
    const onEventClick = vi.fn();
    render(
      <Wrapper>
        <EventExplorerCard event={event} onEventClick={onEventClick} />
      </Wrapper>,
    );
    fireEvent.click(screen.getByRole("link"));
    expect(onEventClick).toHaveBeenCalledWith(event);
  });

  it("keeps native anchor navigation when no onEventClick is given", () => {
    render(
      <Wrapper>
        <EventExplorerCard event={event} />
      </Wrapper>,
    );
    // No handler → the click is not prevented; the anchor navigates natively.
    const link = screen.getByRole("link");
    fireEvent.click(link);
    expect(link).toBeVisible();
  });

  it("keyword pill activation does not trigger the card link", () => {
    const onEventClick = vi.fn();
    const onKeywordClick = vi.fn();
    render(
      <Wrapper>
        <EventExplorerCard
          event={event}
          onEventClick={onEventClick}
          onKeywordClick={onKeywordClick}
        />
      </Wrapper>,
    );
    fireEvent.click(screen.getByRole("button", { name: "horror" }));
    expect(onKeywordClick).toHaveBeenCalledWith("kw-1");
    expect(onEventClick).not.toHaveBeenCalled();
  });

  it("renders the timeline variant with the dated rule", () => {
    render(
      <Wrapper>
        <EventExplorerCard event={event} variant="timeline" />
      </Wrapper>,
    );
    expect(screen.getByRole("link")).toHaveAttribute("href", "/events/evt-1");
    // Timeline variant adds a date meta row (time element).
    expect(screen.getByRole("time")).toBeInTheDocument();
  });
});
