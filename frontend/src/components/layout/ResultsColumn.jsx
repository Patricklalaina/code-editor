import OutputCard from "../output/OutputCard";
import IpfsCard from "../ipfs/IpfsCard";

/** Right column: the run output stacked above the IPFS publication. */
export default function ResultsColumn({ runner }) {
  return (
    <div className="flex flex-col gap-6">
      <OutputCard status={runner.status} result={runner.result} error={runner.error} />
      <IpfsCard ipfs={runner.ipfs} publishing={runner.publishing} error={runner.ipfsError} />
    </div>
  );
}
