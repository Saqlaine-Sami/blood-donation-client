"use client";
import { useParams } from "next/navigation";
import RequestForm from "@/components/RequestForm";
import { useApi } from "@/lib/client";
export default function Page() { const { id } = useParams(); const [r] = useApi(`/requests/${id}`); return r ? <RequestForm value={r} /> : <span className="loading" />; }
