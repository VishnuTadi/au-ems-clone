import Shell from "@/components/Shell";
import PanelCard from "@/components/PanelCard";
import LookupForm from "@/components/LookupForm";
import { requireLogin } from "@/lib/auth";
import { student } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function Page() {
  await requireLogin();
  return (
    <Shell>
      <PanelCard icon="glyphicon glyphicon-tag" title={`Payment Status for Registration Number ${student.regNo}`}>
        <LookupForm
          label="Hall Ticket Number"
          placeholder="Enter Hall Ticket Number"
          button="Check Payment Status"
          emptyMsg="No payment record found for the entered hall ticket number."
        />
      </PanelCard>
    </Shell>
  );
}
