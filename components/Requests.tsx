"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { api, run, useApi } from "@/lib/client";

export function Table({ items, reload, user, manage }: { items: any[]; reload: () => void; user: any; manage?: boolean }) {
  const modal = useRef<HTMLDialogElement>(null);
  const [target, setTarget] = useState("");
  const setStatus = (id: string, status: string) => run(async () => { await api(`/requests/${id}/status`, "PATCH", { status }); reload(); });
  return <div className="overflow-x-auto"><table className="table"><thead><tr>{["Recipient", "Location", "Date", "Time", "Blood", "Status", "Donor", "Actions"].map((h) => <th key={h}>{h}</th>)}</tr></thead><tbody>
    {items.map((r) => {
      const full = user.role === "admin" || r.requesterId === user.id;
      const staff = manage && user.role !== "donor";
      return <tr key={r._id}><td>{r.recipientName}</td><td>{r.upazila}, {r.district}</td><td>{r.date}</td><td>{r.time}</td><td>{r.bloodGroup}</td><td><span className="badge">{r.status}</span></td><td>{r.status === "inprogress" && r.donor && <>{r.donor.name}<br />{r.donor.email}</>}</td>
        <td className="flex flex-wrap gap-1">
          {r.status === "inprogress" && (full || staff) && <><button className="btn btn-xs btn-success" onClick={() => setStatus(r._id, "done")}>Done</button><button className="btn btn-xs" onClick={() => setStatus(r._id, "canceled")}>Cancel</button></>}
          {r.status === "pending" && staff && <button className="btn btn-xs" onClick={() => setStatus(r._id, "canceled")}>Cancel</button>}
          {full && !(manage && user.role === "volunteer") && <><Link className="btn btn-xs" href={`/dashboard/edit-donation-request/${r._id}`}>Edit</Link><button className="btn btn-xs btn-error" onClick={() => { setTarget(r._id); modal.current?.showModal(); }}>Delete</button></>}
          {!(manage && user.role === "volunteer") && <Link className="btn btn-xs" href={`/donation-requests/${r._id}`}>View</Link>}
        </td></tr>;
    })}
  </tbody></table>
    <dialog ref={modal} className="modal"><div className="modal-box"><p>Delete this donation request?</p><div className="modal-action"><button className="btn" onClick={() => modal.current?.close()}>No</button><button className="btn btn-error" onClick={() => run(async () => { await api(`/requests/${target}`, "DELETE"); modal.current?.close(); reload(); })}>Delete</button></div></div></dialog>
  </div>;
}
export function Pager({ page, pages, set }: { page: number; pages: number; set: (n: number) => void }) {
  return <div className="join mt-4"><button className="btn join-item" disabled={page <= 1} onClick={() => set(page - 1)}>Prev</button><span className="btn join-item">{page} / {pages || 1}</span><button className="btn join-item" disabled={page >= pages} onClick={() => set(page + 1)}>Next</button></div>;
}
export function List({ path, user, manage }: { path: string; user: any; manage?: boolean }) {
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [data, reload] = useApi(`${path}?status=${status}&page=${page}`);
  return <><select className="select mb-3" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}><option value="">All</option>{["pending", "inprogress", "done", "canceled"].map((s) => <option key={s}>{s}</option>)}</select>
    {data && <><Table items={data.items} reload={reload} user={user} manage={manage} /><Pager page={page} pages={data.pages} set={setPage} /></>}</>;
}
