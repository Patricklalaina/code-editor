import { Hexagon } from "lucide-react";
import Card from "../ui/Card";
import CardHeader from "../ui/CardHeader";
import Badge from "../ui/Badge";
import IpfsBody from "./IpfsBody";

/** Right-bottom panel: where the last successful run lives on IPFS. */
export default function IpfsCard({ ipfs, publishing, error }) {
  return (
    <Card className="border-accent/35">
      <CardHeader
        icon={<Hexagon size={22} className="text-accent" />}
        title={ipfs ? "Publié sur IPFS" : "IPFS"}
        subtitle={ipfs && `Contenu immuable · ${ipfs.size} B`}
      >
        {ipfs?.pinned && <Badge>Pinned</Badge>}
      </CardHeader>
      <IpfsBody ipfs={ipfs} publishing={publishing} error={error} />
    </Card>
  );
}
