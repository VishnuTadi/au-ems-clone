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
      <PanelCard icon="glyphicon glyphicon-book" title={`Examination Registration for ${student.regNo}`}>
        <LookupForm
          label="Registration Number"
          placeholder="Enter 12 Digit Registration Number"
          button="Submit"
          emptyMsg="No examination open for registration at the moment."
        />
      </PanelCard>
    </Shell>
  );
}
