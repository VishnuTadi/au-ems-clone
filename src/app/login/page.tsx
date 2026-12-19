import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { login } from "@/app/actions";
import { isLoggedIn } from "@/lib/auth";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  if (await isLoggedIn()) redirect("/dashboard");
  const { error } = await searchParams;

  const a = Math.floor(Math.random() * 9) + 1;
  const b = Math.floor(Math.random() * 9) + 1;
  const answer = String(a + b);

  return (
    <>
      <Header />
      <div className="container">
        <div className="row">
          <div className="panel panel-primary">
            <div className="panel-heading">
              <h3 className="panel-title">
                <span className="glyphicon glyphicon-log-in"></span>&nbsp; Student
                Portal Login
              </h3>
            </div>
            <div
              className="panel-body"
              style={{ backgroundImage: "url('/assets/images/bg1.jpg')" }}
            >
              <div className="col-md-6 col-md-offset-3">
                <div className="login-form">
                  <form action={login} autoComplete="off">
                    <h3 className="text-center">Student Login</h3>

                    {error && (
                      <div id="result" className="text-center">
                        {error === "captcha"
                          ? "Incorrect Security Code."
                          : "Invalid username or password."}
                      </div>
                    )}

                    <input type="hidden" name="captchaAnswer" value={answer} />
                    <div className="form-group">
                      <input
                        type="text"
                        name="username"
                        className="form-control"
                        placeholder="Enter Username"
                        defaultValue="324207360007"
                        required
                        autoComplete="off"
                      />
                    </div>
                    <div className="form-group">
                      <input
                        type="password"
                        name="password"
                        className="form-control"
                        placeholder="Enter Password"
                        required
                        autoComplete="off"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="scode" style={{ paddingRight: 150 }}>
                        Security Code *
                      </label>
                      <div className="input-group">
                        <span
                          className="input-group-addon"
                          style={{ padding: "0px 0px" }}
                        >
                          <span className="captcha-box">
                            {a} + {b}
                          </span>
                        </span>
                        <input
                          type="text"
                          className="form-control"
                          style={{ height: 42 }}
                          name="captcha"
                          id="scode"
                          maxLength={7}
                          placeholder="Security Code"
                          required
                        />
                      </div>
                    </div>
                    <div className="form-group">
                      <input
                        type="submit"
                        className="btn btn-primary btn-block"
                        value="Login"
                      />
                    </div>
                  </form>
                  <p className="text-center">
                    <a href="#">
                      <span className="glyphicon glyphicon-edit"></span> Change
                      Password
                    </a>
                  </p>
                  <h5 style={{ textAlign: "center" }}>
                    <b>
                      <a href="#" style={{ color: "#0232e0" }}>
                        Click Here for Student Enrollment Form
                      </a>
                    </b>
                  </h5>
                  <h5 style={{ textAlign: "center" }}>
                    <b>
                      <a href="#" style={{ color: "#07839f" }}>
                        Click Here for Login Help Document
                      </a>
                    </b>
                  </h5>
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
