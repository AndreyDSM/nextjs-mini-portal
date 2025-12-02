"use client";

import { usePathname } from "next/navigation";

export default function SidebarItem({
  icon,
  label,
  href,
  collapsed,
}: {
  icon: React.ReactNode;
  label: string;
  href: string;
  collapsed: boolean;
}) {
  const pathname = usePathname();
  const active = pathname.startsWith(href);

  return (
    <a
      href={href}
      className={`
        flex items-center gap-3 px-4 py-2 rounded-md transition
        ${active ? "bg-blue-600 text-white" : "text-gray-300 hover:bg-gray-700"}
      `}
    >
      <span className="text-xl">{icon}</span>
      {!collapsed && <span className="text-sm font-medium">{label}</span>}
    </a>
  );
}
