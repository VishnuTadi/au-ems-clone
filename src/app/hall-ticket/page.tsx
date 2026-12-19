import Shell from "@/components/Shell";
import PanelCard from "@/components/PanelCard";
import { requireLogin } from "@/lib/auth";
import { student } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function Page() {
  await requireLogin();
  return (
    <Shell>
      <PanelCard icon="glyphicon glyphicon-download-alt" title={`Hall-Ticket Download for ${student.regNo}`}>
        <p className="text-muted">
          No hall-ticket is available for download right now.
        </p>
      </PanelCard>
    </Shell>
  );
}
