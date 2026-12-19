import Shell from "@/components/Shell";
import PanelCard from "@/components/PanelCard";
import { requireLogin } from "@/lib/auth";
import { student } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function Page() {
  await requireLogin();
  return (
    <Shell>
      <PanelCard icon="glyphicon glyphicon-book" title={`Backlog Subject(s) for ${student.regNo}`}>
        <p className="text-muted">
          No backlog subjects found. You are cleared in all registered subjects.
        </p>
      </PanelCard>
    </Shell>
  );
}
