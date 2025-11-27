import React from "react";
import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";
import "../styles/globals.css";

type Props = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: Props) {
  return (
    <html lang="ko">
      <body>
        <div className="layout-wrapper">
          <Header />
          <div className="layout-body">
            <Sidebar />
            <main className="layout-main">{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
