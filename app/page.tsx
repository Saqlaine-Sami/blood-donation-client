"use client";
import Link from "next/link";
import toast from "react-hot-toast";
import { api, run, values } from "@/lib/client";

export default function Home() {
  return <div className="space-y-12">
    <section className="hero bg-primary text-primary-content rounded-box py-20 text-center"><div>
      <h1 className="text-4xl font-bold">Your blood can carry someone home</h1>
      <p className="my-4">Find donors nearby or become one today.</p>
      <div className="flex gap-3 justify-center flex-wrap"><Link href="/register" className="btn">Join as a donor</Link><Link href="/search" className="btn btn-neutral">Search Donors</Link></div>
    </div></section>
    <section><h2 className="text-2xl font-bold mb-4">How it works</h2><div className="grid md:grid-cols-3 gap-4">
      {[["Register", "Share your blood group and location."], ["Respond", "Pick a pending request near you."], ["Donate", "Meet at the hospital and save a life."]].map(([t, d]) => <div key={t} className="card border border-base-300 p-6"><h3 className="font-bold text-lg">{t}</h3><p>{d}</p></div>)}
    </div></section>
    <section className="max-w-lg mx-auto"><h2 className="text-2xl font-bold">Contact us</h2><p className="mb-3">Phone: +880 1700-000000</p>
      <form className="grid gap-3" onSubmit={(e) => { const form = e.currentTarget; const body = values(e); run(async () => { await api("/contact", "POST", body); form.reset(); toast.success("Message sent"); }); }}>
        <input name="name" required className="input w-full" placeholder="Name" /><input name="email" type="email" required className="input w-full" placeholder="Email" /><textarea name="message" required className="textarea w-full" placeholder="Message" /><button className="btn btn-primary">Send</button>
      </form>
    </section>
  </div>;
}
