/* eslint-disable no-restricted-imports */
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { fireEvent, render, screen } from "@testing-library/react";
import type React from "react";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { EventsTabs, type EventsTab } from "./EventsTabs.js";

const testTheme = createTheme();

const tabs: EventsTab[] = [
  { label: "General" },
  { label: "Flow" },
  { label: "Network" },
  { label: "Links", count: 3 },
];

/** Controlled harness: mirrors how consumers wire value/onChange. */
const Harness: React.FC<{ initial?: number; ariaLabel?: string }> = ({
  initial = 0,
  ariaLabel,
}) => {
  const [value, setValue] = useState(initial);
  return (
    <ThemeProvider theme={testTheme}>
      <EventsTabs
        tabs={tabs}
        value={value}
        onChange={setValue}
        ariaLabel={ariaLabel}
      />
    </ThemeProvider>
  );
};

describe("EventsTabs", () => {
  it("renders a tablist with one tab per entry and the selected state", () => {
    render(<Harness initial={1} />);
    const tablist = screen.getByRole("tablist", { name: "Event views" });
    expect(tablist).toBeInTheDocument();
    const rendered = screen.getAllByRole("tab");
    expect(rendered).toHaveLength(tabs.length);
    expect(rendered[1]).toHaveAttribute("aria-selected", "true");
    expect(rendered[0]).toHaveAttribute("aria-selected", "false");
    // Count suffix from the tab definition
    expect(rendered[3]).toHaveTextContent("Links (3)");
  });

  it("wires tab ids and aria-controls to the TabPanel ids", () => {
    render(<Harness />);
    const rendered = screen.getAllByRole("tab");
    rendered.forEach((tab, i) => {
      expect(tab).toHaveAttribute("id", `simple-tab-${i}`);
      expect(tab).toHaveAttribute("aria-controls", `simple-tabpanel-${i}`);
    });
  });

  it("uses a roving tabindex: only the selected tab is in the tab order", () => {
    render(<Harness initial={2} />);
    const rendered = screen.getAllByRole("tab");
    expect(rendered[2]).toHaveAttribute("tabindex", "0");
    rendered.forEach((tab, i) => {
      if (i !== 2) expect(tab).toHaveAttribute("tabindex", "-1");
    });
  });

  it("moves selection and focus with ArrowRight / ArrowLeft (wrapping)", () => {
    render(<Harness initial={0} />);
    const general = screen.getByRole("tab", { name: /General/ });

    fireEvent.keyDown(general, { key: "ArrowRight" });
    expect(screen.getByRole("tab", { name: /Flow/ })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(document.activeElement).toBe(
      screen.getByRole("tab", { name: /Flow/ }),
    );

    // ArrowLeft wraps from the first tab to the last.
    fireEvent.keyDown(screen.getByRole("tab", { name: /General/ }), {
      key: "ArrowLeft",
    });
    expect(screen.getByRole("tab", { name: /Links/ })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(document.activeElement).toBe(
      screen.getByRole("tab", { name: /Links/ }),
    );
  });

  it("supports Home / End keys", () => {
    render(<Harness initial={1} />);
    fireEvent.keyDown(screen.getByRole("tab", { name: /Flow/ }), {
      key: "End",
    });
    expect(screen.getByRole("tab", { name: /Links/ })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(document.activeElement).toBe(
      screen.getByRole("tab", { name: /Links/ }),
    );

    fireEvent.keyDown(screen.getByRole("tab", { name: /Links/ }), {
      key: "Home",
    });
    expect(screen.getByRole("tab", { name: /General/ })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(document.activeElement).toBe(
      screen.getByRole("tab", { name: /General/ }),
    );
  });

  it("ignores unrelated keys", () => {
    const onChange = vi.fn();
    render(
      <ThemeProvider theme={testTheme}>
        <EventsTabs tabs={tabs} value={0} onChange={onChange} />
      </ThemeProvider>,
    );
    fireEvent.keyDown(screen.getByRole("tab", { name: /General/ }), {
      key: "a",
    });
    expect(onChange).not.toHaveBeenCalled();
  });
});
