"use client";
import { List } from "@/components/Requests";
import { useUser } from "@/lib/client";
export default function Page() { const { user } = useUser(); return user && user.role !== "donor" ? <List path="/requests" user={user} manage /> : <p>Not allowed.</p>; }
