"use client";
import { useRouter } from "next/navigation";
import { Location, Select, groups } from "@/components/Fields";
import { api, run, useUser, values } from "@/lib/client";

export default function RequestForm({ value }: { value?: any }) {
  const { user } = useUser();
  const router = useRouter();
  const input = (name: string, label: string, type = "text") => <label className="grid gap-1">{label}<input name={name} type={type} defaultValue={value?.[name]} required className="input w-full" /></label>;
  if (!user) return null;
  if (!value && user.status === "blocked") return <p>Your account is blocked, so you cannot create requests.</p>;
  return <form className="grid md:grid-cols-2 gap-3" onSubmit={(e) => { const body = values(e); run(async () => { await api(value ? `/requests/${value._id}` : "/requests", value ? "PUT" : "POST", body); router.push("/dashboard/my-donation-requests"); }); }}>
    <input readOnly value={user.name} className="input w-full" /><input readOnly value={user.email} className="input w-full" />
    {input("recipientName", "Recipient name")}<Select name="bloodGroup" options={groups} value={value?.bloodGroup} /><Location value={value} />
    {input("hospital", "Hospital name")}{input("address", "Full address")}{input("date", "Donation date", "date")}{input("time", "Donation time", "time")}
    <textarea name="message" required defaultValue={value?.message} placeholder="Why is blood needed?" className="textarea w-full md:col-span-2" />
    <button className="btn btn-primary md:col-span-2">{value ? "Update donation request" : "Request"}</button>
  </form>;
}
