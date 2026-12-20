import LanguageSelect from "./LanguageSelect";
import RunButton from "./RunButton";

/** Bar above the editor: language choice on the left, Run on the right. */
export default function EditorToolbar({ languages, language, onLanguage, running, onRun }) {
  return (
    <div className="flex items-center justify-between border-b border-line p-3">
      <LanguageSelect languages={languages} value={language} onChange={onLanguage} />
      <RunButton running={running} onRun={onRun} />
    </div>
  );
}
