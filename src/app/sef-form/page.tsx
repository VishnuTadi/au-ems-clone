import Shell from "@/components/Shell";
import PanelCard from "@/components/PanelCard";
import { requireLogin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function Page() {
  await requireLogin();
  return (
    <Shell>
      <PanelCard icon="glyphicon glyphicon-ok" title="Download SEF Form">
        <p className="text-muted">
          SEF form download is not available in this demo.
        </p>
      </PanelCard>
    </Shell>
  );
}
