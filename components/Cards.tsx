import Link from "next/link";
export default function Cards({ items }: { items: any[] }) {
  return <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{items.map((r) => <div key={r._id} className="card border border-base-300 p-5 gap-1">
    <span className="badge badge-primary">{r.bloodGroup}</span><h2 className="font-bold">{r.recipientName}</h2><p>{r.upazila}, {r.district}</p><p>{r.date} at {r.time}</p>
    <Link href={`/donation-requests/${r._id}`} className="btn btn-primary btn-sm mt-2">View</Link>
  </div>)}</div>;
}
