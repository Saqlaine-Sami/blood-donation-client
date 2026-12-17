"use client";
import { List } from "@/components/Requests";
import { useUser } from "@/lib/client";
export default function Page() { const { user } = useUser(); return user && <List path="/requests/mine" user={user} />; }
