import Message from "../ui/Message";
import RunLog from "./RunLog";

/** Console body: chooses what to show for each state of the run. */
export default function ConsoleOutput({ status, result, error }) {
  if (status === "running") return <Message>Exécution en cours…</Message>;
  if (status === "error") return <Message tone="error">{error}</Message>;
  if (!result) return <Message>Cliquez sur Run pour exécuter votre code.</Message>;
  return <RunLog result={result} />;
}
