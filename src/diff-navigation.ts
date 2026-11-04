import { DiffType, type LineInformation } from "./compute-lines.js";

/**
 * A run of consecutive changed lines (added, removed or changed on either
 * side). This is the unit that "previous/next change" navigation moves between.
 */
export interface ChangeHunk {
  /** Index into `lineInformation` of the first line in the run. */
  startLine: number;
  /** Index into `lineInformation` of the last line in the run (inclusive). */
  endLine: number;
}

export interface ChangeHunkIndex {
  hunks: ChangeHunk[];
  /** For each line index, the hunk it belongs to, or -1 for unchanged lines. */
  lineToHunk: Int32Array;
}

const isChanged = (type: DiffType | undefined): boolean =>
  type !== undefined && type !== DiffType.DEFAULT;

/**
 * Groups consecutive changed lines into hunks, in document order.
 */
export function computeChangeHunks(
  lineInformation: LineInformation[],
): ChangeHunkIndex {
  const hunks: ChangeHunk[] = [];
  const lineToHunk = new Int32Array(lineInformation.length).fill(-1);
  let current: ChangeHunk | null = null;

  for (let i = 0; i < lineInformation.length; i++) {
    const { left, right } = lineInformation[i];
    if (isChanged(left?.type) || isChanged(right?.type)) {
      if (current) {
        current.endLine = i;
      } else {
        current = { startLine: i, endLine: i };
        hunks.push(current);
      }
      lineToHunk[i] = hunks.length - 1;
    } else {
      current = null;
    }
  }

  return { hunks, lineToHunk };
}

/**
 * Resolves which hunk "next" (`direction = 1`) or "previous" (`direction = -1`)
 * should move to. With no active hunk, next starts at the first hunk and
 * previous at the last one. Returns `null` when there is nowhere to go; it does
 * not wrap around.
 */
export function getAdjacentHunkIndex(
  activeIndex: number | null,
  total: number,
  direction: 1 | -1,
): number | null {
  if (total <= 0) return null;
  if (activeIndex === null || activeIndex < 0 || activeIndex >= total) {
    return direction === 1 ? 0 : total - 1;
  }
  const next = activeIndex + direction;
  return next >= 0 && next < total ? next : null;
}
