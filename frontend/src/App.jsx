import Header from "./components/layout/Header";
import EditorCard from "./components/editor/EditorCard";
import ResultsColumn from "./components/layout/ResultsColumn";
import { useEditor } from "./hooks/useEditor";
import { useLanguages } from "./hooks/useLanguages";
import { useRunner } from "./hooks/useRunner";

/** Root component: owns the state (hooks) and lays out the panels. */
export default function App() {
  const { languages } = useLanguages();
  const editor = useEditor();
  const runner = useRunner();
  const run = () => runner.run(editor.language, editor.code);

  return (
    <div className="mx-auto flex min-h-screen max-w-7xl flex-col gap-6 p-6 lg:p-8">
      <Header />
      <main className="grid items-start gap-6 lg:grid-cols-[1fr_28rem]">
        <EditorCard {...editor} languages={languages} running={runner.status === "running"} onRun={run} />
        <ResultsColumn runner={runner} />
      </main>
    </div>
  );
}
