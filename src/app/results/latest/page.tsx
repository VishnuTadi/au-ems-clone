import Link from "next/link";
import { requireLogin } from "@/lib/auth";
import { student, sampleMemo } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function Memo() {
  await requireLogin();
  const m = sampleMemo;
  return (
    <div className="container" style={{ paddingTop: 20, paddingBottom: 20 }}>
      <div
        className="panel panel-default"
        style={{ padding: 20, position: "relative", overflow: "hidden" }}
      >
        <div className="text-center" style={{ marginBottom: 10 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/images/aucoe_logo.png"
            alt="Andhra University"
            width={360}
            height={103}
          />
        </div>
        <div
          className="text-center"
          style={{
            background: "#d6e4f0",
            padding: "8px 12px",
            fontWeight: 600,
            margin: "12px 0",
          }}
        >
          {m.title}
        </div>

        <table className="table" style={{ marginBottom: 12 }}>
          <tbody>
            <tr>
              <td style={{ width: 160, border: 0 }}>Regd. No</td>
              <td style={{ border: 0 }}>: {student.regNo}</td>
            </tr>
            <tr>
              <td style={{ border: 0 }}>Name</td>
              <td style={{ border: 0 }}>: {student.name}</td>
            </tr>
            <tr>
              <td style={{ border: 0 }}>Course</td>
              <td style={{ border: 0 }}>: {student.course}</td>
            </tr>
            <tr>
              <td style={{ border: 0 }}>Semester</td>
              <td style={{ border: 0 }}>: {m.semester}</td>
            </tr>
          </tbody>
        </table>

        <div
          style={{ background: "#276aaa", color: "#fff", padding: "4px 8px", fontSize: 12 }}
        >
          The following marks/grades were secured by the student.
        </div>
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>S.No</th>
              <th>Paper Name</th>
              <th>Remarks</th>
              <th>Grade</th>
              <th>Points</th>
            </tr>
          </thead>
          <tbody>
            {m.subjects.map((s, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>{s.name}</td>
                <td></td>
                <td>{s.grade}</td>
                <td>{s.points}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <p style={{ fontWeight: 600 }}>REMARKS : {m.remarks}</p>

        <div className="row">
          <div className="col-sm-6">
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th colSpan={3} className="text-center">
                    Revaluation Details
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Apply Revaluation Through Online Only</td>
                  <td>Fee {m.revalFee}</td>
                  <td>Last Date {m.revalLastDate}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="col-sm-6">
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th colSpan={2} className="text-center">
                    Grade Point Average (GPA) Details
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="text-center">
                  <td style={{ background: "#5cb85c", color: "#fff" }}>
                    SGPA
                    <br />
                    <b>{m.sgpa}</b>
                  </td>
                  <td style={{ background: "#5cb85c", color: "#fff" }}>
                    CGPA
                    <br />
                    <b>{m.cgpa}</b>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <p className="text-muted" style={{ fontSize: 11 }}>
          Note: This is an Electronically Generated Marks Memo. (Demo document — not
          an official record.)
        </p>
      </div>
      <div className="text-center">
        <Link href="/results">&larr; Back to results</Link>
      </div>
    </div>
  );
}
