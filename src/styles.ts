import createEmotion from "@emotion/css/create-instance";
import type { Interpolation } from "@emotion/react";

export interface ReactDiffViewerStyles {
  diffContainer: string;
  diffRemoved: string;
  diffAdded: string;
  diffChanged: string;
  line: string;
  highlightedGutter: string;
  contentText: string;
  lineContent: string;
  gutter: string;
  highlightedLine: string;
  lineNumber: string;
  contentFlex: string;
  lineIndent: string;
  lineBody: string;
  marker: string;
  wordDiff: string;
  wordAdded: string;
  wordRemoved: string;
  codeFoldGutter: string;
  codeFoldExpandButton: string;
  summary: string;
  codeFoldContentContainer: string;
  emptyGutter: string;
  emptyLine: string;
  codeFold: string;
  codeFoldContent: string;
  stickyHeader: string;
  columnHeaders: string;
  titleBlock: string;
  content: string;
  column: string;
  noSelect: string;
  noWrap: string;
  splitView: string;
  allExpandButton: string;
  activeDiff: string;
  diffNavigation: string;
  diffNavigationButton: string;
  block: string;
  blockAddition: string;
  blockDeletion: string;
  [key: string]: string;
}

export interface ReactDiffViewerStylesVariables {
  diffViewerBackground?: string;
  diffViewerTitleBackground?: string;
  diffViewerColor?: string;
  diffViewerTitleColor?: string;
  diffViewerTitleBorderColor?: string;
  addedBackground?: string;
  addedColor?: string;
  removedBackground?: string;
  removedColor?: string;
  changedBackground?: string;
  wordAddedBackground?: string;
  wordRemovedBackground?: string;
  addedGutterBackground?: string;
  removedGutterBackground?: string;
  gutterBackground?: string;
  gutterBackgroundDark?: string;
  highlightBackground?: string;
  highlightGutterBackground?: string;
  codeFoldGutterBackground?: string;
  codeFoldBackground?: string;
  emptyLineBackground?: string;
  gutterColor?: string;
  addedGutterColor?: string;
  removedGutterColor?: string;
  codeFoldContentColor?: string;
}

export interface ReactDiffViewerStylesOverride {
  variables?: {
    dark?: ReactDiffViewerStylesVariables;
    light?: ReactDiffViewerStylesVariables;
  };
  diffContainer?: Interpolation;
  diffRemoved?: Interpolation;
  diffAdded?: Interpolation;
  diffChanged?: Interpolation;
  marker?: Interpolation;
  emptyGutter?: Interpolation;
  highlightedLine?: Interpolation;
  lineNumber?: Interpolation;
  highlightedGutter?: Interpolation;
  contentText?: Interpolation;
  gutter?: Interpolation;
  lineContent?: Interpolation;
  line?: Interpolation;
  wordDiff?: Interpolation;
  wordAdded?: Interpolation;
  wordRemoved?: Interpolation;
  codeFoldGutter?: Interpolation;
  codeFoldExpandButton?: Interpolation;
  summary?: Interpolation;
  codeFoldContentContainer?: Interpolation;
  codeFold?: Interpolation;
  emptyLine?: Interpolation;
  content?: Interpolation;
  noSelect?: Interpolation;
  column?: Interpolation;
  titleBlock?: Interpolation;
  splitView?: Interpolation;
  allExpandButton?: Interpolation;
  activeDiff?: Interpolation;
  diffNavigation?: Interpolation;
  diffNavigationButton?: Interpolation;
}

export const defaultLightThemeVariables: Readonly<
  Required<ReactDiffViewerStylesVariables>
> = Object.freeze({
  diffViewerBackground: "#fff",
  diffViewerColor: "#212529",
  addedBackground: "#e6ffed",
  addedColor: "#24292e",
  removedBackground: "#ffeef0",
  removedColor: "#24292e",
  changedBackground: "#fffbdd",
  wordAddedBackground: "#acf2bd",
  wordRemovedBackground: "#fdb8c0",
  addedGutterBackground: "#cdffd8",
  removedGutterBackground: "#ffdce0",
  gutterBackground: "#f7f7f7",
  gutterBackgroundDark: "#f3f1f1",
  highlightBackground: "#fffbdd",
  highlightGutterBackground: "#fff5b1",
  codeFoldGutterBackground: "#dbedff",
  codeFoldBackground: "#f1f8ff",
  emptyLineBackground: "#fafbfc",
  gutterColor: "#212529",
  addedGutterColor: "#212529",
  removedGutterColor: "#212529",
  codeFoldContentColor: "#212529",
  diffViewerTitleBackground: "#fafbfc",
  diffViewerTitleColor: "#212529",
  diffViewerTitleBorderColor: "#eee",
});

export const defaultDarkThemeVariables: Readonly<
  Required<ReactDiffViewerStylesVariables>
> = Object.freeze({
  diffViewerBackground: "#2e303c",
  diffViewerColor: "#FFF",
  addedBackground: "#2ea04326",
  addedColor: "white",
  removedBackground: "#f851491a",
  removedColor: "white",
  changedBackground: "#3e302c",
  wordAddedBackground: "#2ea04366",
  wordRemovedBackground: "#f8514966",
  addedGutterBackground: "#3fb9504d",
  removedGutterBackground: "#f851494d",
  gutterBackground: "#2c2f3a",
  gutterBackgroundDark: "#262933",
  highlightBackground: "#2a3967",
  highlightGutterBackground: "#2d4077",
  codeFoldGutterBackground: "#262831",
  codeFoldBackground: "#262831",
  emptyLineBackground: "#363946",
  gutterColor: "#f0f6fc",
  addedGutterColor: "#f0f6fc",
  removedGutterColor: "#f0f6fc",
  codeFoldContentColor: "#9198a1",
  diffViewerTitleBackground: "#2f323e",
  diffViewerTitleColor: "#f0f6fc",
  diffViewerTitleBorderColor: "#353846",
});

export default (
  styleOverride: ReactDiffViewerStylesOverride,
  useDarkTheme = false,
  nonce = "",
): ReactDiffViewerStyles => {
  const { variables: overrideVariables = {}, ...styles } = styleOverride;

  const themeVariables = {
    light: {
      ...defaultLightThemeVariables,
      ...(overrideVariables.light || {}),
    },
    dark: {
      ...defaultDarkThemeVariables,
      ...(overrideVariables.dark || {}),
    },
  };

  const variables = useDarkTheme ? themeVariables.dark : themeVariables.light;

  const { css, cx } = createEmotion({ key: "react-diff", nonce });

  const content = css({
    width: "auto",
    overflow: "hidden",
    // Host `:where(th,td){ padding }` (daisyui `.table`) would indent the code
    // column; we own horizontal spacing via gutter/marker instead.
    padding: 0,
    label: "content",
  });

  const splitView = css({
    label: "split-view",
  });

  const stickyHeader = css({
    position: "sticky",
    top: 0,
    zIndex: 2,
    label: "sticky-header",
  });

  const summary = css({
    background: variables.diffViewerTitleBackground,
    color: variables.diffViewerTitleColor,
    padding: "0.5em 1em",
    display: "flex",
    alignItems: "center",
    gap: "0.5em",
    fontFamily: "monospace",
    fontSize: 12,
    fill: variables.diffViewerTitleColor,
  });

  const columnHeaders = css({
    display: "flex",
    label: "column-headers",
  });

  const diffContainer = css({
    width: "100%",
    minWidth: "1000px",
    overflowX: "auto",
    tableLayout: "fixed",
    fontSize: 12,
    background: variables.diffViewerBackground,
    pre: {
      margin: 0,
      whiteSpace: "pre-wrap",
      lineHeight: "1.6em",
      width: "fit-content",
    },
    label: "diff-container",
    borderCollapse: "collapse",
    borderRadius: 0,
    // Isolate from host table CSS (e.g. daisyui `.table` / `.table-zebra`, Bootstrap,
    // etc.). Such frameworks emit their table rules inside `@layer` with `:where()`
    // selectors, so these unlayered declarations win regardless of specificity. We
    // only reset properties a host injects onto our rows/cells that we do NOT set
    // ourselves per-cell — background, font-size and padding are pinned on the
    // individual line/gutter/marker/content classes instead, so this container rule
    // never outranks and clobbers our own diff colouring.
    "& td, & th": {
      border: 0,
      verticalAlign: "baseline",
    },
    "@media (max-width: 768px)": {
      minWidth: "unset",
    },
  });

  const lineContent = css({
    overflow: "hidden",
    width: "100%",
  });

  const contentText = css({
    color: variables.diffViewerColor,
    whiteSpace: "pre-wrap",
    fontFamily: "monospace",
    lineBreak: "anywhere",
    textDecoration: "none",
    label: "content-text",
  });

  // Line content is laid out as two flex items: a fixed indent column carrying the
  // line's leading whitespace, and a flexible body that wraps. This gives wrapped
  // continuation lines a hanging indent — they align under the first character of
  // the line's content instead of falling back to the cell's left edge.
  const contentFlex = css({
    display: "flex",
    alignItems: "baseline",
    label: "content-flex",
  });

  // The indent column. `pre` + `flex-shrink: 0` keep the whitespace intact and
  // prevent it from ever collapsing or wrapping, so it sizes exactly to the indent.
  const lineIndent = css({
    whiteSpace: "pre",
    wordBreak: "keep-all",
    flex: "0 0 auto",
    label: "line-indent",
  });

  // The wrapping body. `min-width: 0` is required so a long unbreakable run wraps
  // within the flex item instead of overflowing the row.
  const lineBody = css({
    flex: "1 1 auto",
    minWidth: 0,
    label: "line-body",
  });

  const unselectable = css({
    userSelect: "none",
    label: "unselectable",
  });

  const noWrap = css({
    label: "no-wrap",
    pre: {
      whiteSpace: "pre",
    },
    [`.${contentText}`]: {
      whiteSpace: "pre",
      lineBreak: "auto",
    },
  });

  const allExpandButton = css({
    background: "transparent",
    border: "none",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: 0,
    label: "all-expand-button",
    ":hover": {
      fill: variables.addedGutterColor,
    },
    ":focus": {
      outline: `1px ${variables.addedGutterColor} solid`,
    },
  });

  // Marks the change most recently navigated to with an accent bar on the
  // row's first cell, leaving the added/removed backgrounds untouched.
  const activeDiff = css({
    label: "active-diff",
    "& > td:first-of-type": {
      boxShadow: `inset 3px 0 0 ${variables.diffViewerColor}`,
    },
  });

  const diffNavigation = css({
    label: "diff-navigation",
    display: "flex",
    alignItems: "center",
    gap: "0.25em",
    marginLeft: "auto",
    whiteSpace: "nowrap",
  });

  const diffNavigationButton = css({
    label: "diff-navigation-button",
    background: "transparent",
    border: "none",
    borderRadius: 4,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 2,
    margin: 0,
    fill: "inherit",
    ":hover:not(:disabled)": {
      fill: variables.addedGutterColor,
    },
    ":focus-visible": {
      outline: `1px ${variables.addedGutterColor} solid`,
    },
    ":disabled": {
      cursor: "default",
      opacity: 0.4,
    },
  });

  const titleBlock = css({
    background: variables.diffViewerTitleBackground,
    padding: "0.5em",
    lineHeight: "1.4em",
    height: "2.4em",
    overflow: "hidden",
    width: "50%",
    borderBottom: `1px solid ${variables.diffViewerTitleBorderColor}`,
    boxSizing: "border-box",
    fontSize: 12,
    label: "title-block",
    ":only-child": {
      width: "100%",
    },
    ":last-child:not(:only-child)": {
      borderLeft: `1px solid ${variables.diffViewerTitleBorderColor}`,
    },
    [`.${contentText}`]: {
      color: variables.diffViewerTitleColor,
    },
  });

  const lineNumber = css({
    color: variables.gutterColor,
    label: "line-number",
  });

  const diffRemoved = css({
    background: variables.removedBackground,
    color: variables.removedColor,
    pre: {
      color: variables.removedColor,
    },
    [`.${lineNumber}`]: {
      color: variables.removedGutterColor,
    },
    label: "diff-removed",
  });

  const diffAdded = css({
    background: variables.addedBackground,
    color: variables.addedColor,
    pre: {
      color: variables.addedColor,
    },
    [`.${lineNumber}`]: {
      color: variables.addedGutterColor,
    },
    label: "diff-added",
  });

  const diffChanged = css({
    background: variables.changedBackground,
    [`.${lineNumber}`]: {
      color: variables.gutterColor,
    },
    label: "diff-changed",
  });

  const wordDiff = css({
    display: "inline",
    textDecoration: "none",
    label: "word-diff",
  });

  const wordAdded = css({
    background: variables.wordAddedBackground,
    label: "word-added",
  });

  const wordRemoved = css({
    background: variables.wordRemovedBackground,
    label: "word-removed",
  });

  const codeFoldGutter = css({
    backgroundColor: variables.codeFoldGutterBackground,
    label: "code-fold-gutter",
    minWidth: "50px",
    width: "50px",
    // Neutralize host `:where(th,td){ padding }` on the fold gutter cell.
    padding: 0,
    textAlign: "center",
    fill: variables.codeFoldContentColor,
  });

  const codeFoldContentContainer = css({
    // Neutralize host `:where(th,td){ padding }` on the fold content cell.
    padding: 0,
    // Clip the button to the cell box so any residual misalignment can't bleed into the row flow.
    overflow: "hidden",
    // `diffContainer`'s `& td` isolation reset pins vertical-align:baseline at specificity
    // (0,2,0), which out-ranks this single class and drags the fold cell back onto the row
    // baseline (the ~2-3px offset). Self-chain the selector to (0,3,0) so the fold cell's
    // middle alignment wins over that reset.
    "&&&": {
      verticalAlign: "middle",
    },
    label: "code-fold-content-container",
  });

  const codeFoldExpandButton = css({
    background: variables.codeFoldBackground,
    cursor: "pointer",
    // `display: inline` puts the button in the cell's line box, so baseline/line-height
    // metrics nudge it ~2-3px down from the cell top and it spills past the bottom.
    // A block box leaves the inline formatting context and sits flush.
    display: "block",
    margin: 0,
    padding: 0,
    border: "none",
    font: "inherit",
    lineHeight: "inherit",
    textAlign: "left",
    fill: variables.codeFoldContentColor,
    label: "code-fold-expand-button",
  });

  const codeFoldContent = css({
    color: variables.codeFoldContentColor,
    fontFamily: "monospace",
    label: "code-fold-content",
  });

  const block = css({
    display: "block",
    width: "10px",
    height: "10px",
    backgroundColor: "#ddd",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: variables.diffViewerTitleBorderColor,
  });

  const blockAddition = css({
    backgroundColor: variables.wordAddedBackground,
  });

  const blockDeletion = css({
    backgroundColor: variables.wordRemovedBackground,
  });

  const codeFold = css({
    backgroundColor: variables.codeFoldBackground,
    fontSize: 12,
    alignItems: "center",
    userSelect: "none",
    fontWeight: 700,
    cursor: "pointer",
    label: "code-fold",
    // The fold row has empty/classless placeholder cells (spacer gutters, line-number
    // stand-ins) that pin no padding of their own. Host `:where(th,td){ padding }`
    // (daisyui `.table`) inflates their vertical padding and stretches the fold row
    // out of line with the code rows. Zero block padding on every cell in the row.
    "& td": {
      paddingTop: 0,
      paddingBottom: 0,
    },
    "&:hover": {
      color: variables.diffViewerColor,
      fill: variables.diffViewerColor,
      "& *": {
        color: variables.diffViewerColor,
        fill: variables.diffViewerColor,
      },
    },
    a: {
      textDecoration: "underline !important",
      cursor: "pointer",
      pre: {
        display: "inline",
      },
    },
  });

  const emptyLine = css({
    backgroundColor: variables.emptyLineBackground,
    label: "empty-line",
  });

  const marker = css({
    width: 28,
    paddingLeft: 10,
    paddingRight: 10,
    // Host `padding-block` (daisyui `:where(th,td){ padding }`) would misalign the
    // +/- marker against its line; pin the vertical padding to zero.
    paddingTop: 0,
    paddingBottom: 0,
    userSelect: "none",
    label: "marker",
    [`&.${diffAdded}`]: {
      pre: {
        color: variables.addedColor,
      },
    },
    [`&.${diffRemoved}`]: {
      pre: {
        color: variables.removedColor,
      },
    },
  });

  const highlightedLine = css({
    background: variables.highlightBackground,
    label: "highlighted-line",
    [`.${wordAdded}, .${wordRemoved}`]: {
      backgroundColor: "initial",
    },
  });

  const highlightedGutter = css({
    label: "highlighted-gutter",
  });

  const gutter = css({
    userSelect: "none",
    minWidth: 50,
    width: "50px",
    padding: "0 10px",
    whiteSpace: "nowrap",
    label: "gutter",
    textAlign: "center",
    color: variables.gutterColor,
    background: variables.gutterBackground,
    "&:hover": {
      cursor: "pointer",
      background: variables.gutterBackgroundDark,
      pre: {
        opacity: 1,
      },
    },
    pre: {
      opacity: 0.5,
      textAlign: "center",
      width: "100%",
    },
    [`&.${diffAdded}`]: {
      background: variables.addedGutterBackground,
    },
    [`&.${diffRemoved}`]: {
      background: variables.removedGutterBackground,
    },
    [`&.${highlightedGutter}`]: {
      background: variables.highlightGutterBackground,
      "&:hover": {
        background: variables.highlightGutterBackground,
      },
    },
  });

  const emptyGutter = css({
    "&:hover": {
      background: variables.gutterBackground,
      cursor: "initial",
    },
    label: "empty-gutter",
  });

  const line = css({
    verticalAlign: "baseline",
    label: "line",
    textDecoration: "none",
    // Neutralize host row styling (e.g. daisyui `.table-zebra` striping and the
    // `tr { font-size }` set by `.table-*` size variants). Cell-level diff colours
    // are painted on the td, so a transparent row lets them show through.
    backgroundColor: "transparent",
    fontSize: 12,
  });

  const column = css({});

  const defaultStyles: any = {
    diffContainer,
    diffRemoved,
    diffAdded,
    diffChanged,
    splitView,
    marker,
    highlightedGutter,
    highlightedLine,
    gutter,
    line,
    lineContent,
    wordDiff,
    wordAdded,
    summary,
    block,
    blockAddition,
    blockDeletion,
    wordRemoved,
    noSelect: unselectable,
    noWrap,
    codeFoldGutter,
    codeFoldExpandButton,
    codeFoldContentContainer,
    codeFold,
    emptyGutter,
    emptyLine,
    lineNumber,
    contentText,
    contentFlex,
    lineIndent,
    lineBody,
    content,
    column,
    codeFoldContent,
    stickyHeader,
    columnHeaders,
    titleBlock,
    allExpandButton,
    activeDiff,
    diffNavigation,
    diffNavigationButton,
  };

  const computerOverrideStyles: Record<string, string> = Object.keys(
    styles,
  ).reduce(
    (acc, key) => ({
      ...acc,
      [key]: css((styles as any)[key]),
    }),
    {} as Record<string, string>,
  );

  return Object.keys(defaultStyles).reduce(
    (acc, key) => ({
      ...acc,
      [key]: computerOverrideStyles[key]
        ? cx(defaultStyles[key], computerOverrideStyles[key])
        : defaultStyles[key],
    }),
    {} as ReactDiffViewerStyles,
  );
};
