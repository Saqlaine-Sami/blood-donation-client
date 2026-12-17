"use client";
import Link from "next/link";
import { useGuard } from "@/lib/client";

export default function Layout({ children }: { children: React.ReactNode }) {
  const user = useGuard();
  if (!user) return <span className="loading" />;
  const links = [["", "Home"], ["/profile", "Profile"], ["/my-donation-requests", "My Requests"], ["/create-donation-request", "Create Request"],
    ...(user.role !== "donor" ? [["/all-blood-donation-request", "All Requests"]] : []), ...(user.role === "admin" ? [["/all-users", "All Users"]] : [])];
  return <div className="flex flex-col md:flex-row gap-4">
    <aside className="md:w-56 shrink-0"><ul className="menu bg-base-200 rounded-box w-full">{links.map(([h, t]) => <li key={t}><Link href={`/dashboard${h}`}>{t}</Link></li>)}</ul></aside>
    <section className="flex-1 min-w-0">{children}</section>
  </div>;
}
