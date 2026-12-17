"use client";
import { useRef } from "react";
import { useParams } from "next/navigation";
import { api, run, useApi, useGuard } from "@/lib/client";

function Details({ user }: { user: any }) {
  const { id } = useParams();
  const [r, reload] = useApi(`/requests/${id}`);
  const modal = useRef<HTMLDialogElement>(null);
  if (!r) return <span className="loading" />;
  const rows = [["Requester", r.requesterName], ["Requester email", r.requesterEmail], ["Recipient", r.recipientName], ["District", r.district], ["Upazila", r.upazila], ["Hospital", r.hospital], ["Address", r.address], ["Blood group", r.bloodGroup], ["Date", r.date], ["Time", r.time], ["Message", r.message], ["Status", r.status]];
  return <div className="max-w-xl mx-auto">
    <table className="table"><tbody>{rows.map(([k, v]) => <tr key={k}><th>{k}</th><td>{v}</td></tr>)}</tbody></table>
    <button className="btn btn-primary" disabled={r.status !== "pending" || r.requesterId === user.id || user.status === "blocked"} onClick={() => modal.current?.showModal()}>Donate</button>
    <dialog ref={modal} className="modal"><div className="modal-box grid gap-3">
      <input readOnly value={user.name} className="input w-full" /><input readOnly value={user.email} className="input w-full" />
      <button className="btn btn-primary" onClick={() => run(async () => { await api(`/requests/${id}/donate`, "PATCH"); modal.current?.close(); await reload(); })}>Confirm donation</button>
      <button className="btn" onClick={() => modal.current?.close()}>Close</button>
    </div></dialog>
  </div>;
}
export default function Page() {
  const user = useGuard();
  return user ? <Details user={user} /> : <span className="loading" />;
}
