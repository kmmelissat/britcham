"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { sendContact, type ContactState } from "@/app/actions/contact";

const field = "mt-2 w-full rounded-sm border border-navy/25 bg-white px-4 py-3 text-base focus:border-navy";

export function ContactForm({ email }: { email: string }) {
  const t = useTranslations("contact");
  const [state, action, pending] = useActionState<ContactState, FormData>(sendContact, { status: "idle" });

  return (
    <form action={action} className="mt-8 space-y-5">
      <label className="block text-sm font-semibold">
        {t("name")}
        <input name="name" required maxLength={100} autoComplete="name" defaultValue={state.values?.name} className={field} />
      </label>
      <label className="block text-sm font-semibold">
        {t("email")}
        <input name="email" type="email" required maxLength={200} autoComplete="email" defaultValue={state.values?.email} className={field} />
      </label>
      <label className="block text-sm font-semibold">
        {t("message")}
        <textarea name="message" required maxLength={5000} rows={5} defaultValue={state.values?.message} className={field} />
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <button type="submit" disabled={pending} className="btn-red disabled:opacity-60">
        {pending ? t("sending") : t("send")}
      </button>
      <p role="status" className="text-sm font-semibold">
        {state.status === "sent" && t("sent")}
        {state.status === "invalid" && <span className="text-red">{t("invalid")}</span>}
        {state.status === "error" && (
          <span className="text-red">
            {t("error")}{" "}
            <a href={`mailto:${email}`} className="underline">
              {email}
            </a>
          </span>
        )}
      </p>
    </form>
  );
}
