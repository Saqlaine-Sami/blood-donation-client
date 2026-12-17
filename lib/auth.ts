import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGODB_URI!);
const field = { type: "string" as const, required: true };

export const auth = betterAuth({
  database: mongodbAdapter(client.db(process.env.DB_NAME)),
  emailAndPassword: { enabled: true },
  user: { additionalFields: {
    bloodGroup: field, district: field, upazila: field,
    role: { type: "string", defaultValue: "donor", input: false },
    status: { type: "string", defaultValue: "active", input: false },
  } },
  plugins: [jwt()],
});
