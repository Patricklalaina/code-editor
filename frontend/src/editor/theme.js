import { createTheme } from "@uiw/codemirror-themes";
import { tags as t } from "@lezer/highlight";

// CodeMirror theme matching the app palette (flat colors, no gradients).
export const padTheme = createTheme({
  theme: "dark",
  settings: {
    background: "#0e1117",
    foreground: "#d6deeb",
    caret: "#22d3ee",
    selection: "#6366f133",
    lineHighlight: "#6366f117",
    gutterBackground: "#0e1117",
    gutterForeground: "#434b60",
    gutterBorder: "transparent",
    fontFamily: "var(--font-mono)",
  },
  // Syntax colors: which token type gets which color.
  styles: [
    { tag: [t.comment, t.lineComment], color: "#5c6773", fontStyle: "italic" },
    { tag: [t.keyword, t.controlKeyword, t.definitionKeyword], color: "#c792ea" },
    { tag: [t.string, t.special(t.string)], color: "#c3e88d" },
    { tag: [t.number, t.bool, t.null], color: "#f78c6c" },
    { tag: [t.operator, t.punctuation], color: "#89ddff" },
    { tag: [t.function(t.variableName), t.function(t.propertyName)], color: "#82aaff" },
    { tag: [t.definition(t.variableName), t.className], color: "#82aaff" },
  ],
});
