import { lazy, Suspense } from "react";
import Card from "../ui/Card";
import Message from "../ui/Message";
import EditorToolbar from "./EditorToolbar";

// CodeMirror is heavy: load it in its own chunk so the page paints first.
const CodeEditor = lazy(() => import("./CodeEditor"));

/** Left panel: toolbar (language + Run) above the code editor. */
export default function EditorCard({ languages, language, setLanguage, code, setCode, running, onRun }) {
  return (
    <Card className="overflow-hidden">
      <EditorToolbar languages={languages} language={language} onLanguage={setLanguage} running={running} onRun={onRun} />
      <Suspense fallback={<Message>Chargement de l'éditeur…</Message>}>
        <CodeEditor language={language} value={code} onChange={setCode} />
      </Suspense>
    </Card>
  );
}
