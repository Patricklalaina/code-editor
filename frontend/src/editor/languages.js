import { python } from "@codemirror/lang-python";
import { javascript } from "@codemirror/lang-javascript";

// Syntax-highlighting extension per language id. To highlight a new language
// supported by the backend, add its CodeMirror package here.
const EXTENSIONS = {
  python: () => [python()],
  javascript: () => [javascript()],
};

/** CodeMirror extensions for a language id ([] = plain text fallback). */
export const extensionsFor = (id) => (EXTENSIONS[id] ?? (() => []))();
