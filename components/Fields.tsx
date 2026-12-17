"use client";
import { useState } from "react";
import data from "@/data/locations.json";

const places = data as Record<string, string[]>;
export const groups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export function Select({ name, options, value = "" }: { name: string; options: string[]; value?: string }) {
  return <select name={name} defaultValue={value} required className="select w-full"><option value="" disabled>Select {name}</option>{options.map((o) => <option key={o}>{o}</option>)}</select>;
}
export function Location({ value }: { value?: any }) {
  const [district, setDistrict] = useState<string>(value?.district ?? "");
  return <>
    <select name="district" required value={district} onChange={(e) => setDistrict(e.target.value)} className="select w-full"><option value="" disabled>Select district</option>{Object.keys(places).map((d) => <option key={d}>{d}</option>)}</select>
    <Select key={district} name="upazila" options={places[district] ?? []} value={district === value?.district ? value.upazila : ""} />
  </>;
}
