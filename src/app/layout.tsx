import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Andhra University Examination Computerization System",
  icons: { icon: "/assets/images/logo_ico.png" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="/assets/plugins/bootstrap/css/bootstrap.min.css"
        />
        <link
          rel="stylesheet"
          href="/assets/plugins/font-awesome/css/font-awesome.css"
        />
        <link rel="stylesheet" href="/assets/css/styles.css" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Open+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
