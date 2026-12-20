import ValueField from "./ValueField";
import CopyButton from "./CopyButton";
import IpfsActions from "./IpfsActions";

/** Everything about a published run: its CID, its gateway link and actions. */
export default function IpfsDetails({ ipfs }) {
  return (
    <div className="space-y-4 p-5">
      <ValueField label="CID" value={ipfs.cid}>
        <CopyButton value={ipfs.cid} />
      </ValueField>
      <ValueField label="PASSERELLE" value={ipfs.gateway_url}>
        <CopyButton value={ipfs.gateway_url} />
      </ValueField>
      <IpfsActions url={ipfs.gateway_url} />
    </div>
  );
}
