"use client";
import { useState } from "react";
import { Location, Select, groups } from "@/components/Fields";
import { api, run, useUser, values } from "@/lib/client";

export default function Profile() {
  const { user } = useUser();
  const [edit, setEdit] = useState(false);
  if (!user) return null;
  return <div className="max-w-md grid gap-3">
    <img src={user.image} alt={user.name} className="size-24 rounded-full object-cover" />
    {!edit && <button className="btn" onClick={() => setEdit(true)}>Edit</button>}
    <form key={String(edit)} onSubmit={(e) => { const form = new FormData(e.currentTarget); const { avatar, ...body } = values(e) as any; run(async () => {
      const file = form.get("avatar") as File;
      if (file?.size) { const up = new FormData(); up.append("image", file); const img = await (await fetch(`https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_KEY}`, { method: "POST", body: up })).json(); if (!img.success) throw new Error("Avatar upload failed"); body.image = img.data.display_url; }
      await api("/users/me", "PATCH", body); location.reload(); }); }}>
      <fieldset disabled={!edit} className="grid gap-3">
        <input name="name" required defaultValue={user.name} className="input w-full" /><input disabled value={user.email} className="input w-full" />
        {edit && <input name="avatar" type="file" accept="image/*" className="file-input w-full" />}
        <Select name="bloodGroup" options={groups} value={user.bloodGroup} /><Location value={user} />
        {edit && <button className="btn btn-primary">Save</button>}
      </fieldset>
    </form>
  </div>;
}
