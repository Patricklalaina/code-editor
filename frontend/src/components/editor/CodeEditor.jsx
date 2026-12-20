import { useMemo } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { padTheme } from "../../editor/theme";
import { extensionsFor } from "../../editor/languages";

/** Code input powered by CodeMirror (highlighting follows the language). */
export default function CodeEditor({ language, value, onChange }) {
  // Memoized so CodeMirror is only reconfigured when the language changes.
  const extensions = useMemo(() => extensionsFor(language), [language]);
  return (
    <CodeMirror
      value={value}
      height="34rem"
      theme={padTheme}
      extensions={extensions}
      onChange={onChange}
      basicSetup={{ foldGutter: false }}
    />
  );
}
