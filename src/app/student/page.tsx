import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { requireLogin } from "@/lib/auth";
import { student } from "@/lib/data";

export const dynamic = "force-dynamic";

const rows: [string, string][] = [
  ["Registration Number", student.regNo],
  ["Name", student.name],
  ["Father Name", student.fatherName],
  ["Mother Name", student.motherName],
  ["Sex", student.sex],
  ["Dob", student.dob],
  ["Category", student.category],
  ["Course", student.course],
  ["College", student.college],
  ["Mole 1", student.mark1],
  ["Mole 2", student.mark2],
  ["Religion", student.religion],
  ["Address", student.address],
  ["Mobile", student.mobile],
  ["E-Mail", student.email],
  ["Foreign Candidate", student.foreignCandidate],
];

export default async function StudentDetails() {
  await requireLogin();
  return (
    <>
      <Header />
      <div className="container">
        <div className="row">
          <div className="panel panel-primary">
            <div className="panel-heading">
              <h3 className="panel-title">
                <span className="glyphicon glyphicon-user"></span> Student Details
                for Registration Number {student.regNo}
                <Link href="/dashboard" style={{ float: "right" }}>
                  <b>
                    <span className="glyphicon glyphicon-remove"></span> Close
                  </b>
                </Link>
              </h3>
            </div>
            <div className="panel-body">
              <table className="table table-striped table-bordered">
                <tbody>
                  {rows.map(([k, v]) => (
                    <tr key={k}>
                      <th style={{ width: "30%" }}>{k}</th>
                      <td>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <h4 className="text-center">Photo &amp; Signature</h4>
              <div className="row text-center">
                <div className="col-xs-6">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={student.photo}
                    alt={student.name}
                    style={{
                      width: 180,
                      height: 220,
                      objectFit: "cover",
                      border: "1px solid #ccc",
                      padding: 3,
                      background: "#fff",
                    }}
                  />
                  <p>Photo</p>
                </div>
                <div className="col-xs-6">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={student.signature}
                    alt="Signature"
                    style={{
                      width: 200,
                      height: 120,
                      objectFit: "contain",
                      border: "1px solid #ccc",
                      padding: 6,
                      background: "#fff",
                    }}
                  />
                  <p>Signature</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
