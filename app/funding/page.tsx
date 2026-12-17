"use client";
import { api, run, useApi, useGuard, values } from "@/lib/client";

function Funds() {
  const [funds] = useApi("/funds");
  return <><h1 className="text-2xl font-bold mb-4">Funding</h1>
    <form className="join mb-4" onSubmit={(e) => { const body = values(e); run(async () => { location.href = (await api("/funds/init", "POST", body)).url; }); }}>
      <input name="amount" type="number" min={10} required className="input join-item" placeholder="Amount (BDT)" /><button className="btn btn-primary join-item">Give Fund</button>
    </form>
    <div className="overflow-x-auto"><table className="table"><thead><tr><th>Name</th><th>Amount</th><th>Date</th></tr></thead><tbody>{funds?.map((f: any) => <tr key={f._id}><td>{f.name}</td><td>৳{f.amount}</td><td>{new Date(f.paidAt).toLocaleDateString()}</td></tr>)}</tbody></table></div>
  </>;
}
export default function Page() { return useGuard() ? <Funds /> : <span className="loading" />; }
