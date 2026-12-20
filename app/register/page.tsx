"use client";
import Link from "next/link";
import toast from "react-hot-toast";
import { Location, Select, groups } from "@/components/Fields";
import { authClient, run } from "@/lib/client";

export default function Register() {
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const { avatar, confirm_password, ...data } = Object.fromEntries(form) as any;
    if (data.password !== confirm_password) return toast.error("Passwords do not match");
    run(async () => {
      let image = `https://ui-avatars.com/api/?name=${encodeURIComponent(data.name)}&background=0f766e&color=fff&size=200`;
      try {
        const upload = new FormData(); upload.append("image", avatar);
        const img = await (await fetch(`https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_KEY}`, { method: "POST", body: upload })).json();
        if (img.success) image = img.data.display_url;
        else toast("Avatar service is busy, a default avatar was used");
      } catch {
        toast("Avatar service is busy, a default avatar was used");
      }
      const { error } = await authClient.signUp.email({ ...data, image });
      if (error) throw new Error(error.message);
      location.href = "/dashboard";
    });
  };
  return <form onSubmit={submit} className="max-w-md mx-auto grid gap-3">
    <h1 className="text-2xl font-bold">Join as a donor</h1>
    <input name="name" required className="input w-full" placeholder="Name" /><input name="email" type="email" required className="input w-full" placeholder="Email" />
    <input name="avatar" type="file" accept="image/*" required className="file-input w-full" />
    <Select name="bloodGroup" options={groups} /><Location />
    <input name="password" type="password" minLength={8} required className="input w-full" placeholder="Password" /><input name="confirm_password" type="password" required className="input w-full" placeholder="Confirm password" />
    <button className="btn btn-primary">Register</button><Link href="/login" className="link">Already registered? Login</Link>
  </form>;
}