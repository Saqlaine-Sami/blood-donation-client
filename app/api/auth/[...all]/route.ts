import { getAuth, resetAuth } from "@/lib/auth";

async function handle(req: Request) {
  const retry = req.clone();
  const first = getAuth();
  let res = await first.auth.handler(req);
  if (res.status >= 500) {
    resetAuth(first);
    res = await getAuth().auth.handler(retry);
  }
  return res;
}

export const GET = handle;
export const POST = handle;