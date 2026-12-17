"use client";
import Link from "next/link";
import { useState } from "react";
import { Toaster } from "react-hot-toast";
import { api, authClient, run, useUser, values } from "@/lib/client";

function Chat() {
  const [open, setOpen] = useState(false);
  const [log, setLog] = useState<string[]>([]);
  return <div className="fixed bottom-4 right-4 z-20">
    {open && <div className="card bg-base-100 shadow-xl w-80 p-3 mb-2 gap-2">
      <p className="text-xs">General information only. Consult a healthcare professional for personal medical advice.</p>
      <div className="max-h-60 overflow-auto text-sm">{log.map((m, i) => <p key={i} className="mb-2 whitespace-pre-wrap">{m}</p>)}</div>
      <form className="join" onSubmit={(e) => { const form = e.currentTarget; const { message } = values(e); form.reset(); run(async () => { setLog((l) => [...l, "You: " + message]); const { reply } = await api("/chat", "POST", { message }); setLog((l) => [...l, reply]); }); }}>
        <input name="message" required className="input join-item" placeholder="Ask about donation" /><button className="btn btn-primary join-item">Send</button>
      </form>
    </div>}
    <button className="btn btn-primary" onClick={() => setOpen(!open)}>Ask AI</button>
  </div>;
}
export default function Shell({ children }: { children: React.ReactNode }) {
  const { user } = useUser();
  return <>
    <header className="navbar bg-base-100 shadow-sm flex-wrap gap-2 px-4">
      <Link href="/" className="text-xl font-bold text-primary flex-1">🩸 LifeThread</Link>
      <Link className="btn btn-ghost btn-sm" href="/donation-requests">Donation Requests</Link>
      {user ? <>
        <Link className="btn btn-ghost btn-sm" href="/funding">Funding</Link>
        <div className="dropdown dropdown-end">
          <button className="avatar"><img src={user.image} alt={user.name} className="size-10! rounded-full object-cover" /></button>
          <ul className="dropdown-content menu bg-base-100 shadow rounded-box z-30"><li><Link href="/dashboard">Dashboard</Link></li><li><button onClick={async () => { await authClient.signOut(); location.href = "/"; }}>Logout</button></li></ul>
        </div>
      </> : <Link className="btn btn-primary btn-sm" href="/login">Login</Link>}
    </header>
    <main className="max-w-6xl mx-auto p-4 min-h-[75vh]">{children}</main>
    <footer className="footer footer-center bg-neutral text-neutral-content p-6">
      <p>LifeThread: every donation matters.</p>
      <nav className="flex gap-4"><Link href="/donation-requests">Requests</Link><Link href="/search">Find donors</Link><Link href="/register">Join</Link><a href="https://x.com" aria-label="X">𝕏</a></nav>
    </footer>
    <Chat /><Toaster />
  </>;
}
