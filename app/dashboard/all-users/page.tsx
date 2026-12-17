"use client";
import { useState } from "react";
import { Pager } from "@/components/Requests";
import { api, run, useApi, useUser } from "@/lib/client";

export default function Users() {
  const { user } = useUser();
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [data, reload] = useApi(`/users?status=${status}&page=${page}`);
  const update = (id: string, body: object) => run(async () => { await api(`/users/${id}`, "PATCH", body); reload(); });
  if (user?.role !== "admin") return <p>Not allowed.</p>;
  return <><select className="select mb-3" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}><option value="">All</option><option>active</option><option>blocked</option></select>
    <div className="overflow-x-auto"><table className="table"><thead><tr>{["Avatar", "Email", "Name", "Role", "Status", "Actions"].map((h) => <th key={h}>{h}</th>)}</tr></thead><tbody>{data?.items.map((u: any) => <tr key={u._id}><td><img src={u.image} alt={u.name} className="size-10 rounded-full object-cover" /></td><td>{u.email}</td><td>{u.name}</td><td>{u.role ?? "donor"}</td><td>{u.status ?? "active"}</td>
      <td className="flex gap-1">{u._id !== user.id && <><button className="btn btn-xs" onClick={() => update(u._id, { status: u.status === "blocked" ? "active" : "blocked" })}>{u.status === "blocked" ? "Unblock" : "Block"}</button>{(u.role ?? "donor") === "donor" && <button className="btn btn-xs" onClick={() => update(u._id, { role: "volunteer" })}>Make volunteer</button>}{u.role !== "admin" && <button className="btn btn-xs" onClick={() => update(u._id, { role: "admin" })}>Make admin</button>}</>}</td></tr>)}</tbody></table></div>
    {data && <Pager page={page} pages={data.pages} set={setPage} />}</>;
}
