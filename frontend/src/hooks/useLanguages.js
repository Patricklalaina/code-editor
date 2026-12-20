import { useEffect, useState } from "react";
import { fetchLanguages } from "../api/runnerApi";

/** Loads the list of runnable languages once, when the app mounts. */
export function useLanguages() {
  const [languages, setLanguages] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchLanguages()
      .then(setLanguages)
      .catch((err) => setError(err.message));
  }, []);

  return { languages, error };
}
