"use client";
import { useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useApi } from "@/lib/client";

const tabs = [["daily", "Daily"], ["weekly", "Weekly"], ["monthly", "Monthly"]];

export default function TrendChart() {
  const [period, setPeriod] = useState("daily");
  const [data] = useApi(`/stats/trend?period=${period}`);
  return <div className="my-6">
    <div className="flex justify-between items-center flex-wrap gap-2 mb-2">
      <h2 className="font-bold">Donation requests over time</h2>
      <div role="tablist" className="tabs tabs-box">{tabs.map(([key, label]) => <button key={key} role="tab" className={`tab ${period === key ? "tab-active" : ""}`} onClick={() => setPeriod(key)}>{label}</button>)}</div>
    </div>
    <div className="h-64 w-full">{data ? <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="label" /><YAxis allowDecimals={false} /><Tooltip /><Bar dataKey="count" name="Requests" fill="#0f766e" radius={[4, 4, 0, 0]} /></BarChart>
    </ResponsiveContainer> : <span className="loading" />}</div>
  </div>;
}