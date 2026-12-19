import Link from "next/link";
import { ReactNode } from "react";

/* Bootstrap-3 panel matching the original inner pages. */
export default function PanelCard({
  icon = "glyphicon glyphicon-list-alt",
  title,
  children,
  closeHref = "/dashboard",
}: {
  icon?: string;
  title: string;
  children: ReactNode;
  closeHref?: string | null;
}) {
  return (
    <div className="row">
      <div className="panel panel-primary">
        <div className="panel-heading">
          <h3 className="panel-title">
            <span className={icon}></span> {title}
            {closeHref && (
              <Link href={closeHref} style={{ float: "right" }}>
                <b>
                  <span className="glyphicon glyphicon-remove"></span> Close
                </b>
              </Link>
            )}
          </h3>
        </div>
        <div className="panel-body">{children}</div>
      </div>
    </div>
  );
}
