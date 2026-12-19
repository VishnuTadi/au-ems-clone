import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { requireLogin } from "@/lib/auth";
import { logout } from "@/app/actions";
import { student } from "@/lib/data";

export const dynamic = "force-dynamic";

type Tile = { label: string; icon: string; btn: string; href: string; fa?: boolean };

const tiles: Tile[] = [
  { label: "Student Details", icon: "glyphicon glyphicon-list-alt", btn: "btn-primary", href: "/student" },
  { label: "Exam Registration", icon: "glyphicon glyphicon-book", btn: "btn-success", href: "/exam-registration" },
  { label: "Challan Generation", icon: "glyphicon glyphicon-edit", btn: "btn-info", href: "/challan" },
  { label: "Challan Payment", icon: "glyphicon glyphicon-shopping-cart", btn: "btn-warning", href: "/challan" },
  { label: "Payment Status", icon: "glyphicon glyphicon-tag", btn: "btn-info", href: "/payment-status" },
  { label: "Print Receipt", icon: "glyphicon glyphicon-list", btn: "btn-danger", href: "/receipt" },
  { label: "Download Hall-Ticket", icon: "glyphicon glyphicon-download-alt", btn: "btn-primary", href: "/hall-ticket" },
  { label: "Results", icon: "glyphicon glyphicon-thumbs-up", btn: "btn-success", href: "/results" },
  { label: "Download SEF Form", icon: "glyphicon glyphicon-ok", btn: "btn-success", href: "/sef-form" },
  { label: "Tuition Fees", icon: "glyphicon glyphicon-list-alt", btn: "btn-warning", href: "/tuition-fees" },
  { label: "Check Backlog Subjects", icon: "glyphicon glyphicon-book", btn: "btn-success", href: "/backlogs" },
  { label: "Feedback for Faculty", icon: "fa fa-pencil-square-o", btn: "btn-danger", href: "/feedback", fa: true },
  { label: "Attendance", icon: "fa fa-check-square-o", btn: "btn-primary", href: "/attendance", fa: true },
];

export default async function Dashboard() {
  await requireLogin();
  return (
    <>
      <Header />
      <div className="container">
        <div className="row">
          <div className="panel panel-primary">
            <div className="panel-heading">
              <h3 className="panel-title">
                <span className="glyphicon glyphicon-user"></span> Welcome{" "}
                {student.name} ({student.regNo})
                <form action={logout} style={{ float: "right", display: "inline" }}>
                  <button
                    type="submit"
                    style={{
                      background: "none",
                      border: "none",
                      color: "#fff",
                      padding: 0,
                    }}
                  >
                    <b>
                      <span className="glyphicon glyphicon-log-out"></span> Logout
                    </b>
                  </button>
                </form>
              </h3>
            </div>
            <div className="panel-body">
              {tiles.map((t, i) => (
                <Link
                  key={i}
                  href={t.href}
                  className={`btn ${t.btn} btn-lg`}
                  role="button"
                >
                  <span className={t.icon}></span> <br />
                  {t.label}
                </Link>
              ))}{" "}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
