"use client";
import Link from "next/link";
import { Table } from "@/components/Requests";
import TrendChart from "@/components/TrendChart";
import { useApi, useUser } from "@/lib/client";

function Recent({ user }: { user: any }) {
  const [data, reload] = useApi("/requests/mine");
  if (!data?.items.length) return null;
  return <><h2 className="font-bold mt-6">Recent requests</h2><Table items={data.items.slice(0, 3)} reload={reload} user={user} /><Link className="btn btn-primary" href="/dashboard/my-donation-requests">View my all requests</Link></>;
}
export default function Page() {
  const { user } = useUser();
  const [stats] = useApi("/stats");
  if (!user) return null;
  const total = stats?.byStatus.reduce((n: number, s: any) => n + s.count, 0) || 1;
  return <><h1 className="text-2xl font-bold mb-4">Welcome, {user.name}</h1>
    {user.role !== "donor" && stats && <div className="stats stats-vertical lg:stats-horizontal shadow w-full">{[["👥", "Total donors", stats.donors], ["💰", "Total funding ($)", stats.funding], ["🩸", "Donation requests", stats.requests]].map(([i, t, n]) => <div className="stat" key={t}><div className="stat-figure text-3xl">{i}</div><div className="stat-title">{t}</div><div className="stat-value">{n}</div></div>)}</div>}
        {user.role !== "donor" && <TrendChart />}
    {stats?.byStatus.length > 0 && <div className="my-4"><h2 className="font-bold">Requests by status</h2>{stats.byStatus.map((s: any) => <div key={s._id}>{s._id}: {s.count}<progress className="progress progress-primary w-full" value={s.count} max={total} /></div>)}</div>}
    {user.role === "donor" && <Recent user={user} />}
  </>;
}
