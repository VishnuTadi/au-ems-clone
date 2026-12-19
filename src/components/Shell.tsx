import { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";

export default function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <div className="container">{children}</div>
      <Footer />
    </>
  );
}
