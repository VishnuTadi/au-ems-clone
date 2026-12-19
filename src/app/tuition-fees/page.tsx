import Shell from "@/components/Shell";
import PanelCard from "@/components/PanelCard";
import { requireLogin } from "@/lib/auth";
import { student, feeParticulars, feePaid } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function Page() {
  await requireLogin();
  const totalPaid = feePaid.reduce((s, f) => s + parseFloat(f.fee), 0).toFixed(2);
  return (
    <Shell>
      <PanelCard
        icon="glyphicon glyphicon-list-alt"
        title={`Tuition / Course Fee for ${student.regNo}`}
      >
        <h4 className="text-center">COURSE FEE PARTICULARS</h4>
        <table
          className="table table-striped table-bordered"
          style={{ maxWidth: 560, margin: "0 auto 25px" }}
        >
          <tbody>
            {feeParticulars.map((f) => (
              <tr key={f.label}>
                <td>{f.label}</td>
                <td className="text-right" style={{ fontWeight: f.bold ? 700 : 400 }}>
                  {f.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <h4 className="text-center">PARTICULARS OF FEE PAID</h4>
        <table
          className="table table-striped table-bordered"
          style={{ maxWidth: 560, margin: "0 auto" }}
        >
          <thead>
            <tr>
              <th>Transaction ID</th>
              <th>Date</th>
              <th className="text-right">Fee</th>
            </tr>
          </thead>
          <tbody>
            {feePaid.map((f) => (
              <tr key={f.txn}>
                <td>{f.txn}</td>
                <td>{f.date}</td>
                <td className="text-right">{f.fee}</td>
              </tr>
            ))}
            <tr style={{ fontWeight: 700 }}>
              <td colSpan={2}>Total Paid</td>
              <td className="text-right">{totalPaid}</td>
            </tr>
          </tbody>
        </table>
      </PanelCard>
    </Shell>
  );
}
