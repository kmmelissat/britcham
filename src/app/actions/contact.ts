"use server";

import { contact } from "@content/site";

export type ContactState = {
  status: "idle" | "sent" | "invalid" | "error";
  values?: { name: string; email: string; message: string };
};

/**
 * Sends the contact form through Resend's HTTP API.
 * Needs RESEND_API_KEY and CONTACT_FROM; without them it reports an error and never fakes success.
 */
export async function sendContact(_previous: ContactState, data: FormData): Promise<ContactState> {
  const read = (key: string, max: number) => String(data.get(key) ?? "").trim().slice(0, max);
  const values = { name: read("name", 100), email: read("email", 200), message: read("message", 5000) };

  // Honeypot: people never see this field, bots fill it in.
  if (data.get("website")) return { status: "sent" };
  if (!values.name || !values.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    return { status: "invalid", values };
  }

  const { RESEND_API_KEY, CONTACT_FROM, CONTACT_TO = contact.email } = process.env;
  if (!RESEND_API_KEY || !CONTACT_FROM) {
    console.error("Contact form: RESEND_API_KEY or CONTACT_FROM is not set.");
    return { status: "error", values };
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: CONTACT_TO,
        reply_to: values.email,
        subject: `Contacto web: ${values.name.replace(/[\r\n]+/g, " ")}`,
        text: `Nombre: ${values.name}\nE-mail: ${values.email}\n\n${values.message}`,
      }),
    });
    if (response.ok) return { status: "sent" };
    console.error("Contact form: Resend responded", response.status);
  } catch (error) {
    console.error("Contact form:", error);
  }
  return { status: "error", values };
}
