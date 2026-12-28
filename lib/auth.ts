import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";

const field = { type: "string" as const, required: true };

function create() {
  const client = new MongoClient(process.env.MONGODB_URI!, { serverSelectionTimeoutMS: 8000 });
  const auth = betterAuth({
    database: mongodbAdapter(client.db(process.env.DB_NAME)),
    emailAndPassword: { enabled: true },
    user: { additionalFields: {
      bloodGroup: field, district: field, upazila: field,
      role: { type: "string", defaultValue: "donor", input: false },
      status: { type: "string", defaultValue: "active", input: false },
    } },
    plugins: [jwt()],
  });
  return { client, auth };
}

type Instance = ReturnType<typeof create>;
const globalForAuth = globalThis as unknown as { authInstance?: Instance };

export const getAuth = () => (globalForAuth.authInstance ??= create());

export function resetAuth(failed: Instance) {
  if (globalForAuth.authInstance === failed) globalForAuth.authInstance = undefined;
  failed.client.close().catch(() => {});
}