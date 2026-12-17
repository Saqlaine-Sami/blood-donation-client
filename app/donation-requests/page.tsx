"use client";
import Cards from "@/components/Cards";
import { useApi } from "@/lib/client";
export default function Page() {
  const [items] = useApi("/requests/pending");
  return <><h1 className="text-2xl font-bold mb-4">Pending donation requests</h1>{!items ? <span className="loading" /> : items.length ? <Cards items={items} /> : <p>No pending requests.</p>}</>;
}
