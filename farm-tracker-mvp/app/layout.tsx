import "./globals.css";
import Link from "next/link";
import { ReactNode } from "react";

export const metadata = {
  title: "Farm Tracker MVP",
  description: "Free-first farm and research tracker starter"
};

const navItems = [
  { href: "/", label: "Dashboard" },
  { href: "/farms", label: "Farms" },
  { href: "/scheduler", label: "Scheduler" },
  { href: "/weather", label: "Weather" },
  { href: "/integrations", label: "Integrations" }
];

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="layout">
          <aside className="sidebar">
            <div className="brand">Farm Tracker MVP</div>
            <div className="subbrand">Farmer and Research workspaces</div>
            <nav className="nav">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </aside>
          <div className="content">{children}</div>
        </div>
      </body>
    </html>
  );
}
