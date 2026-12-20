import { useState } from "react";
import { DEFAULT_LANGUAGE, STARTERS } from "../config/starters";

/**
 * Editor state: the selected language and one code buffer per language,
 * so switching language never throws away what the user typed.
 */
export function useEditor() {
  const [language, setLanguage] = useState(DEFAULT_LANGUAGE);
  const [codes, setCodes] = useState(STARTERS);

  const code = codes[language] ?? "";
  // Only the buffer of the current language is updated.
  const setCode = (value) => setCodes((all) => ({ ...all, [language]: value }));

  return { language, setLanguage, code, setCode };
}
