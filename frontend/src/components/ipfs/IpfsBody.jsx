import Message from "../ui/Message";
import IpfsDetails from "./IpfsDetails";

/** Body of the IPFS card: publishing, failed, waiting, or published. */
export default function IpfsBody({ ipfs, publishing, error }) {
  if (publishing) return <Message>Publication en cours…</Message>;
  if (error) return <Message tone="error">{error}</Message>;
  if (!ipfs) {
    return <Message>Une exécution réussie est publiée ici automatiquement.</Message>;
  }
  return <IpfsDetails ipfs={ipfs} />;
}
