"use client";

import "../../styles/dashboard.css";
import { useState } from "react";
import Sidebar from "../../components/layout/Sidebar";
import AdminTopbar from "../../components/layout/AdminTopbar";
import Breadcrumbs from "../../components/layout/Breadcrumbs";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="dashboard-wrapper">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />

      <div className={`dashboard-main ${collapsed ? "collapsed" : ""}`}>
        <AdminTopbar />

        <div className="dashboard-content">
          <div className="dashboard-breadcrumbs">
            <Breadcrumbs />
          </div>

          {children}
        </div>

      </div>
    </div>
  );
}
