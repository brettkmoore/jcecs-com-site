import { createServerFn } from "@tanstack/react-start";

export type InquiryInput = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  source: string;
};

export type InquiryResult =
  | { ok: true }
  | { ok: false; reason: "unconfigured" | "failed" };

export const sendInquiry = createServerFn({ method: "POST" })
  .validator((data: InquiryInput) => {
    const name = data.name.trim();
    const email = data.email.trim();
    const phone = data.phone.trim();
    const subject = data.subject.trim();
    const message = data.message.trim();
    const source = data.source.trim() || "website";
    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error("Name and a valid email are required.");
    }
    return { name, email, phone, subject, message, source };
  })
  .handler(async ({ data }): Promise<InquiryResult> => {
    const key = process.env.RESEND_API_KEY;
    const to = process.env.INQUIRY_TO;
    const from = process.env.INQUIRY_FROM;
    if (!key || !to || !from) return { ok: false, reason: "unconfigured" };

    const lines = [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      data.phone ? `Phone: ${data.phone}` : null,
      data.subject ? `Subject: ${data.subject}` : null,
      `Page: ${data.source}`,
      "",
      data.message || "(no message)",
    ].filter((line) => line !== null);

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject: data.subject || `Inquiry from ${data.name}`,
        text: lines.join("\n"),
      }),
    });

    if (!response.ok) return { ok: false, reason: "failed" };
    return { ok: true };
  });
