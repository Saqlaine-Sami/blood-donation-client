"use client";
import { useState } from "react";
import { Location, Select, groups } from "@/components/Fields";
import { api, run, values } from "@/lib/client";

export default function Search() {
  const [donors, setDonors] = useState<any[] | null>(null);
  const [filters, setFilters] = useState<Record<string, string>>({});

  async function downloadPdf() {
    const { jsPDF } = await import("jspdf");
    const autoTable = (await import("jspdf-autotable")).default;
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("LifeThread - Donor search results", 14, 18);
    doc.setFontSize(10);
    doc.text(`Blood group: ${filters.bloodGroup} | District: ${filters.district} | Upazila: ${filters.upazila}`, 14, 25);
    doc.text(`Generated: ${new Date().toLocaleDateString("en-GB")}`, 14, 31);
    autoTable(doc, {
      startY: 36,
      head: [["#", "Name", "Blood group", "Location", "Email"]],
      body: (donors ?? []).map((d, i) => [i + 1, d.name, d.bloodGroup, `${d.upazila}, ${d.district}`, d.email]),
      headStyles: { fillColor: [15, 118, 110] },
    });
    doc.save("donor-search-results.pdf");
  }

  return <><h1 className="text-2xl font-bold mb-4">Search donors</h1>
    <form className="grid md:grid-cols-4 gap-3" onSubmit={(e) => { const f = values(e); const q = new URLSearchParams(f); run(async () => { setDonors(await api(`/donors?${q}`)); setFilters(f); }); }}>
      <Select name="bloodGroup" options={groups} /><Location /><button className="btn btn-primary">Search</button>
    </form>
    {donors && !donors.length && <p className="mt-4">No donors found.</p>}
    {!!donors?.length && <button className="btn btn-outline btn-sm mt-4" onClick={downloadPdf}>Download PDF</button>}
    <div className="grid md:grid-cols-3 gap-4 mt-4">{donors?.map((d) => <div key={d._id} className="card border border-base-300 p-4 items-center"><img src={d.image} alt={d.name} className="size-20 rounded-full object-cover" /><h2 className="font-bold">{d.name}</h2><p>{d.bloodGroup} · {d.upazila}, {d.district}</p><a className="link" href={`mailto:${d.email}`}>{d.email}</a></div>)}</div>
  </>;
}