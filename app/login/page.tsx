"use client";
import Link from "next/link";
import { authClient, run, values } from "@/lib/client";

export default function Login() {
  return <form className="max-w-sm mx-auto grid gap-3" onSubmit={(e) => { const data = values(e) as any; run(async () => { const { error } = await authClient.signIn.email(data); if (error) throw new Error(error.message); location.href = "/dashboard"; }); }}>
    <h1 className="text-2xl font-bold">Login</h1>
    <input name="email" type="email" required className="input w-full" placeholder="Email" /><input name="password" type="password" required className="input w-full" placeholder="Password" />
    <button className="btn btn-primary">Login</button><Link href="/register" className="link">Create an account</Link>
  </form>;
}
