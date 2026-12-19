import Shell from "@/components/Shell";
import PanelCard from "@/components/PanelCard";
import { requireLogin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function Page() {
  await requireLogin();
  return (
    <Shell>
      <PanelCard icon="fa fa-pencil-square-o" title="Feedback for Faculty">
        <p className="text-muted">
          The feedback form is not open in this demo.
        </p>
      </PanelCard>
    </Shell>
  );
}
