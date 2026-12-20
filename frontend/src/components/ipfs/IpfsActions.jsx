import CopyLinkButton from "./CopyLinkButton";
import OpenLinkButton from "./OpenLinkButton";

/** Two equal-width actions on the published link: copy it, or open it. */
export default function IpfsActions({ url }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <CopyLinkButton url={url} />
      <OpenLinkButton url={url} />
    </div>
  );
}
