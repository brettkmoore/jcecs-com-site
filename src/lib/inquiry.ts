import { createServerFn } from "@tanstack/react-start";
import { prepareInquiry, type InquiryInput, type PreparedInquiry } from "./inquiry-validate.ts";

export type { InquiryDetail, InquiryInput } from "./inquiry-validate.ts";

export type InquiryResult = { ok: true } | { ok: false; reason: "unconfigured" | "failed" };

function officeText(data: PreparedInquiry) {
  const lines = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    data.phone ? `Phone: ${data.phone}` : null,
    data.subject ? `Subject: ${data.subject}` : null,
    `Page: ${data.source}`,
    "",
    data.message || "(no message)",
  ];
  if (data.details.length) {
    lines.push("", "Can We Build answers");
    for (const item of data.details) lines.push(`${item.label}: ${item.value}`);
  }
  return lines.filter((line) => line !== null).join("\n");
}

async function sendMail(key: string, payload: Record<string, unknown>) {
  return fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
}

export const sendInquiry = createServerFn({ method: "POST" })
  .validator((data: InquiryInput) => prepareInquiry(data))
  .handler(async ({ data }): Promise<InquiryResult> => {
    if (data.drop) return { ok: true };
    const inquiry = data.inquiry;
    const key = process.env.RESEND_API_KEY;
    const to = process.env.INQUIRY_TO;
    const from = process.env.INQUIRY_FROM;
    if (!key || !to || !from) return { ok: false, reason: "unconfigured" };

    const response = await sendMail(key, {
      from,
      to: [to],
      reply_to: inquiry.email,
      subject: inquiry.subject || `Inquiry from ${inquiry.name}`,
      text: officeText(inquiry),
    });
    if (!response.ok) return { ok: false, reason: "failed" };

    if (inquiry.visitorText) {
      try {
        await sendMail(key, {
          from,
          to: [inquiry.email],
          reply_to: to,
          subject: inquiry.subject || "Your buildability analysis",
          text: inquiry.visitorText,
        });
      } catch {
        // The office already has the lead. A missed copy to the visitor is not a failed lead.
      }
    }
    return { ok: true };
  });
