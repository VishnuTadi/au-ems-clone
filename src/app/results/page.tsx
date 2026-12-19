import Link from "next/link";
import Shell from "@/components/Shell";
import PanelCard from "@/components/PanelCard";
import { requireLogin } from "@/lib/auth";
import { student, resultsList } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function Results() {
  await requireLogin();
  return (
    <Shell>
      <PanelCard
        icon="glyphicon glyphicon-user"
        title={`Results for ${student.name} (${student.regNo})`}
      >
        <div className="list-group">
          {resultsList.map((r, i) => {
            const isMemo = i === resultsList.length - 1;
            const inner = (
              <i style={{ fontWeight: 600, color: "#276aaa" }}>
                {i + 1}. {r}
              </i>
            );
            return isMemo ? (
              <Link key={i} href="/results/latest" className="list-group-item">
                {inner}
              </Link>
            ) : (
              <div key={i} className="list-group-item" style={{ opacity: 0.7 }}>
                {inner}
              </div>
            );
          })}
        </div>
        <p className="text-muted" style={{ fontSize: 12 }}>
          In this demo only the most recent result opens a marks memo.
        </p>
      </PanelCard>
    </Shell>
  );
}
