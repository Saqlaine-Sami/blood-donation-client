"use client";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createAuthClient } from "better-auth/react";
import toast from "react-hot-toast";

export const authClient = createAuthClient();
export const useUser = () => {
  const { data, isPending } = authClient.useSession() as any;
  return { user: data?.user as any, isPending };
};
export function useGuard() {
  const state = useUser();
  const router = useRouter();
  useEffect(() => { if (!state.isPending && !state.user) router.replace("/login"); }, [state.isPending, state.user, router]);
  return state.user;
}
export async function api(path: string, method = "GET", body?: unknown) {
  const t: any = await fetch("/api/auth/token").then((r) => (r.ok ? r.json() : {}));
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api${path}`, {
    method, body: body ? JSON.stringify(body) : undefined,
    headers: { "Content-Type": "application/json", ...(t.token && { Authorization: `Bearer ${t.token}` }) },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data;
}
export const run = async (fn: () => Promise<unknown>) => {
  try { await fn(); } catch (e: any) { toast.error(e.message); }
};
export function useApi(path: string) {
  const [data, setData] = useState<any>(null);
  const load = useCallback(() => run(async () => setData(await api(path))), [path]);
  useEffect(() => { load(); }, [load]);
  return [data, load] as const;
}
export const values = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  return Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
};
