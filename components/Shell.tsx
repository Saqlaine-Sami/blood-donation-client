"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Toaster } from "react-hot-toast";
import { authClient, useUser, values } from "@/lib/client";

type Msg = { role: "user" | "model"; text: string };

// Edit these to customize the chatbot
const BOT = {
  name: "LifeThread Assistant",
  greeting: "Hi! Ask me anything about blood donation.",
  questions: ["Who can donate blood?", "How do I prepare?", "What happens during donation?", "Aftercare tips"],
};

const render = (text: string) =>
  text.replace(/^\s*\* /gm, "• ").split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part));

function Chat() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [busy, setBusy] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs]);

  const patchLast = (fn: (old: string) => string) =>
    setMsgs((m) => [...m.slice(0, -1), { role: "model", text: fn(m[m.length - 1].text) }]);

  async function ask(message: string) {
    if (busy) return;
    const history = msgs.slice(-6);
    setMsgs([...msgs, { role: "user", text: message }, { role: "model", text: "" }]);
    setBusy(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/chat`, {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message, history }),
      });
      if (!res.ok || !res.body) throw new Error("failed");
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        patchLast((old) => old + chunk);
      }
    } catch {
      patchLast(() => "Sorry, something went wrong. Please try again.");
    }
    setBusy(false);
  }

  return <div className="fixed bottom-4 right-4 z-20">
    {open && <div className="card bg-base-100 shadow-xl w-80 max-w-[90vw] mb-2 overflow-hidden border border-base-300">
      <div className="bg-primary text-primary-content px-3 py-2 flex justify-between items-center">
        <b>{BOT.name}</b>
        <span className="flex gap-2"><button className="text-xs underline" onClick={() => setMsgs([])}>Clear</button><button onClick={() => setOpen(false)}>✕</button></span>
      </div>
      <div className="h-72 overflow-auto p-3 text-sm">
        <div className="chat chat-start"><div className="chat-bubble">{BOT.greeting}</div></div>
        {msgs.map((m, i) => <div key={i} className={`chat ${m.role === "user" ? "chat-end" : "chat-start"}`}>
          <div className={`chat-bubble whitespace-pre-wrap ${m.role === "user" ? "chat-bubble-primary" : ""}`}>
            {m.text ? render(m.text) : <span className="loading loading-dots loading-sm" />}
          </div>
        </div>)}
        {!msgs.length && <div className="flex flex-wrap gap-1 mt-2">{BOT.questions.map((q) => <button key={q} className="btn btn-outline btn-xs" onClick={() => ask(q)}>{q}</button>)}</div>}
        <div ref={end} />
      </div>
      <p className="text-[11px] px-3 text-base-content/60">General information only. Consult a healthcare professional for personal medical advice.</p>
      <form className="join p-3" onSubmit={(e) => { const form = e.currentTarget; const { message } = values(e); form.reset(); ask(message); }}>
        <input name="message" required className="input input-sm join-item w-full" placeholder="Ask about donation" disabled={busy} />
        <button className="btn btn-primary btn-sm join-item" disabled={busy}>Send</button>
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