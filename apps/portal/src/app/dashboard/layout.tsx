export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
      <div className="dashboard-layout">
        <aside>Menu lateral</aside>
        <main>{children}</main>
      </div>
    );
  }
  