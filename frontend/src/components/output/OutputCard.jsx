import Card from "../ui/Card";
import CardHeader from "../ui/CardHeader";
import ConsoleOutput from "./ConsoleOutput";
import RunBadge from "./RunBadge";

/** Right-top panel: run result with a status pill in the header. */
export default function OutputCard({ status, result, error }) {
  return (
    <Card>
      <CardHeader title="Output">
        {result && <RunBadge result={result} />}
      </CardHeader>
      <ConsoleOutput status={status} result={result} error={error} />
    </Card>
  );
}
