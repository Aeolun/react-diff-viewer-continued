/**
 * @vitest-environment happy-dom
 *
 * Previous/next change navigation (#69).
 */

import {
  act,
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "@testing-library/react";
import * as React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { computeLineInformation, DiffType } from "../src/compute-lines";
import {
  computeChangeHunks,
  getAdjacentHunkIndex,
} from "../src/diff-navigation";
import DiffViewer from "../src/index";

// 40 lines; line 6 is modified, line 31 is modified and a new line follows it.
const oldLines = Array.from({ length: 40 }, (_, i) => `line ${i + 1}`);
const newLines = [...oldLines];
newLines[5] = "line 6 (edited)";
newLines[30] = "line 31 (edited)";
newLines.splice(31, 0, "inserted after 31");
const oldValue = oldLines.join("\n");
const newValue = newLines.join("\n");

describe("computeChangeHunks", () => {
  it("groups consecutive changed lines into hunks", () => {
    const { lineInformation } = computeLineInformation(oldValue, newValue);
    const { hunks, lineToHunk } = computeChangeHunks(lineInformation);

    expect(hunks).toHaveLength(2);
    for (const [index, hunk] of hunks.entries()) {
      for (let i = hunk.startLine; i <= hunk.endLine; i++) {
        expect(lineToHunk[i]).toBe(index);
        const { left, right } = lineInformation[i];
        expect(
          left.type !== DiffType.DEFAULT || right.type !== DiffType.DEFAULT,
        ).toBe(true);
      }
    }
    // Lines between and around the hunks belong to none.
    expect(lineToHunk[0]).toBe(-1);
    expect(lineToHunk[hunks[0].endLine + 1]).toBe(-1);
    expect(lineToHunk[hunks[1].startLine - 1]).toBe(-1);
    expect(lineToHunk[lineInformation.length - 1]).toBe(-1);
  });

  it("returns no hunks for identical input", () => {
    const { lineInformation } = computeLineInformation(oldValue, oldValue);
    const { hunks, lineToHunk } = computeChangeHunks(lineInformation);
    expect(hunks).toEqual([]);
    expect(Array.from(lineToHunk).every((h) => h === -1)).toBe(true);
  });

  it("treats a change at the very start and very end as separate hunks", () => {
    const { lineInformation } = computeLineInformation(
      "a\nb\nc\nd",
      "A\nb\nc\nD",
    );
    const { hunks } = computeChangeHunks(lineInformation);
    expect(hunks).toHaveLength(2);
    expect(hunks[0].startLine).toBe(0);
    expect(hunks[1].endLine).toBe(lineInformation.length - 1);
  });

  it("handles pure additions and pure deletions", () => {
    const added = computeChangeHunks(
      computeLineInformation("a\nb", "a\nx\ny\nb").lineInformation,
    );
    expect(added.hunks).toHaveLength(1);
    expect(added.hunks[0].endLine - added.hunks[0].startLine).toBe(1);

    const removed = computeChangeHunks(
      computeLineInformation("a\nx\nb", "a\nb").lineInformation,
    );
    expect(removed.hunks).toHaveLength(1);
  });
});

describe("getAdjacentHunkIndex", () => {
  it("starts at the first hunk going forward and the last going back", () => {
    expect(getAdjacentHunkIndex(null, 3, 1)).toBe(0);
    expect(getAdjacentHunkIndex(null, 3, -1)).toBe(2);
  });

  it("steps and stops at the ends without wrapping", () => {
    expect(getAdjacentHunkIndex(0, 3, 1)).toBe(1);
    expect(getAdjacentHunkIndex(2, 3, 1)).toBeNull();
    expect(getAdjacentHunkIndex(1, 3, -1)).toBe(0);
    expect(getAdjacentHunkIndex(0, 3, -1)).toBeNull();
  });

  it("returns null when there are no hunks and recovers from a stale index", () => {
    expect(getAdjacentHunkIndex(null, 0, 1)).toBeNull();
    expect(getAdjacentHunkIndex(5, 2, 1)).toBe(0);
  });
});

describe("DiffViewer change navigation", () => {
  const originalScrollIntoView = Element.prototype.scrollIntoView;

  afterEach(() => {
    cleanup();
    Element.prototype.scrollIntoView = originalScrollIntoView;
  });

  const renderViewer = async (
    props: Partial<React.ComponentProps<typeof DiffViewer>> = {},
  ) => {
    const ref = React.createRef<DiffViewer>();
    const utils = render(
      <DiffViewer
        ref={ref}
        oldValue={oldValue}
        newValue={newValue}
        disableWorker
        {...props}
      />,
    );
    await waitFor(() => expect(ref.current?.getDiffCount()).toBe(2));
    return { ref, ...utils };
  };

  const activeRows = (container: HTMLElement) =>
    Array.from(container.querySelectorAll("tr[data-line-index]")).filter((tr) =>
      tr.className.includes("active-diff"),
    );

  it("renders prev/next controls and moves between changes", async () => {
    const onDiffNavigate = vi.fn();
    const { getByRole, getByText, container } = await renderViewer({
      showDiffNavigation: true,
      onDiffNavigate,
    });

    const prev = getByRole("button", {
      name: "Previous change",
    }) as HTMLButtonElement;
    const next = getByRole("button", {
      name: "Next change",
    }) as HTMLButtonElement;
    expect(getByText("2 changes")).toBeTruthy();
    expect(activeRows(container)).toHaveLength(0);

    fireEvent.click(next);
    await waitFor(() => expect(getByText("1 of 2")).toBeTruthy());
    expect(onDiffNavigate).toHaveBeenLastCalledWith(0, 2);
    expect(prev.disabled).toBe(true);
    expect(next.disabled).toBe(false);
    // The modified line 6 is a single row in split view.
    expect(activeRows(container)).toHaveLength(1);

    fireEvent.click(next);
    await waitFor(() => expect(getByText("2 of 2")).toBeTruthy());
    expect(onDiffNavigate).toHaveBeenLastCalledWith(1, 2);
    expect(next.disabled).toBe(true);
    expect(prev.disabled).toBe(false);
    // Modified line 31 plus the inserted line.
    expect(activeRows(container)).toHaveLength(2);

    fireEvent.click(prev);
    await waitFor(() => expect(getByText("1 of 2")).toBeTruthy());
    expect(onDiffNavigate).toHaveBeenCalledTimes(3);
  });

  it("does not render controls unless showDiffNavigation is set", async () => {
    const { queryByRole } = await renderViewer();
    expect(queryByRole("button", { name: "Next change" })).toBeNull();
  });

  it("exposes navigation as instance methods", async () => {
    const onDiffNavigate = vi.fn();
    const { ref } = await renderViewer({ onDiffNavigate });
    const viewer = ref.current as DiffViewer;

    let moved = false;
    act(() => {
      moved = viewer.goToPreviousDiff();
    });
    expect(moved).toBe(true);
    await waitFor(() => expect(onDiffNavigate).toHaveBeenLastCalledWith(1, 2));

    act(() => {
      moved = viewer.goToNextDiff();
    });
    expect(moved).toBe(false);

    act(() => {
      moved = viewer.goToDiff(0);
    });
    expect(moved).toBe(true);
    await waitFor(() => expect(onDiffNavigate).toHaveBeenLastCalledWith(0, 2));

    expect(viewer.goToDiff(2)).toBe(false);
    expect(viewer.goToDiff(-1)).toBe(false);
    expect(viewer.goToDiff(0.5)).toBe(false);
    expect(onDiffNavigate).toHaveBeenCalledTimes(2);
  });

  it("scrolls the first row of the change into view", async () => {
    const scrollIntoView = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoView;
    const { ref } = await renderViewer();
    const { lineInformation } = computeLineInformation(oldValue, newValue);
    const { hunks } = computeChangeHunks(lineInformation);

    act(() => {
      ref.current?.goToDiff(1);
    });
    await waitFor(() => expect(scrollIntoView).toHaveBeenCalledTimes(1));
    const row = scrollIntoView.mock.contexts[0] as HTMLElement;
    expect(row.getAttribute("data-line-index")).toBe(
      String(hunks[1].startLine),
    );
    expect(scrollIntoView).toHaveBeenCalledWith({ block: "center" });
  });

  it("marks both rows of a modified line active in inline view", async () => {
    const { ref, container } = await renderViewer({ splitView: false });
    act(() => {
      ref.current?.goToDiff(0);
    });
    // Inline view renders the old and new version of line 6 as two rows.
    await waitFor(() => expect(activeRows(container).length).toBe(1));
    const firstActive = activeRows(container)[0];
    expect((firstActive.nextElementSibling as HTMLElement).className).toContain(
      "active-diff",
    );
  });

  it("scrolls a virtualized viewer to rows that are not mounted yet", async () => {
    const lines = Array.from({ length: 2000 }, (_, i) => `row ${i + 1}`);
    const changed = [...lines];
    changed[1500] = "row 1501 (edited)";
    const ref = React.createRef<DiffViewer>();
    const { container } = render(
      <DiffViewer
        ref={ref}
        oldValue={lines.join("\n")}
        newValue={changed.join("\n")}
        disableWorker
        showDiffOnly={false}
        hideSummary
        infiniteLoading={{ pageSize: 50, containerHeight: "400px" }}
      />,
    );
    await waitFor(() => expect(ref.current?.getDiffCount()).toBe(1));
    // The changed row is far outside the initial render window.
    expect(container.querySelector('tr[data-line-index="1500"]')).toBeNull();

    act(() => {
      ref.current?.goToNextDiff();
    });

    await waitFor(() =>
      expect(
        container.querySelector('tr[data-line-index="1500"]'),
      ).not.toBeNull(),
    );
    const scroller = container.querySelector(
      'div[style*="overflow-y"]',
    ) as HTMLElement;
    expect(scroller.scrollTop).toBeGreaterThan(0);
    expect(
      container.querySelector('tr[data-line-index="1500"]')?.className,
    ).toContain("active-diff");
  });

  it("resets the active change when the diff changes", async () => {
    const { ref, rerender, getByText } = await renderViewer({
      showDiffNavigation: true,
    });
    act(() => {
      ref.current?.goToDiff(1);
    });
    await waitFor(() => expect(getByText("2 of 2")).toBeTruthy());

    rerender(
      <DiffViewer
        ref={ref}
        oldValue={oldValue}
        newValue={`${newValue}\nappended`}
        disableWorker
        showDiffNavigation
      />,
    );
    await waitFor(() => expect(getByText("3 changes")).toBeTruthy());
  });
});
