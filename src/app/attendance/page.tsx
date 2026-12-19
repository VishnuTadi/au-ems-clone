import Shell from "@/components/Shell";
import PanelCard from "@/components/PanelCard";
import { requireLogin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function Page() {
  await requireLogin();
  return (
    <Shell>
      <PanelCard icon="fa fa-check-square-o" title="Attendance">
        <p className="text-muted">Attendance data not found.</p>
      </PanelCard>
    </Shell>
  );
}
