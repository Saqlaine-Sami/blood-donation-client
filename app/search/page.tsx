"use client";
import { useState } from "react";
import { Location, Select, groups } from "@/components/Fields";
import { api, run, values } from "@/lib/client";

export default function Search() {
  const [donors, setDonors] = useState<any[] | null>(null);
  return <><h1 className="text-2xl font-bold mb-4">Search donors</h1>
    <form className="grid md:grid-cols-4 gap-3" onSubmit={(e) => { const q = new URLSearchParams(values(e)); run(async () => setDonors(await api(`/donors?${q}`))); }}>
      <Select name="bloodGroup" options={groups} /><Location /><button className="btn btn-primary">Search</button>
    </form>
    {donors && !donors.length && <p className="mt-4">No donors found.</p>}
    <div className="grid md:grid-cols-3 gap-4 mt-4">{donors?.map((d) => <div key={d._id} className="card border border-base-300 p-4 items-center"><img src={d.image} alt={d.name} className="size-20 rounded-full object-cover" /><h2 className="font-bold">{d.name}</h2><p>{d.bloodGroup} · {d.upazila}, {d.district}</p><a className="link" href={`mailto:${d.email}`}>{d.email}</a></div>)}</div>
  </>;
}
