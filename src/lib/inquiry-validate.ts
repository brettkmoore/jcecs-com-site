export type InquiryDetail = { label: string; value: string };

export type InquiryInput = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  source: string;
  details?: InquiryDetail[];
  website?: string;
  renderedAt?: number;
  visitorText?: string;
};

export type PreparedInquiry = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  source: string;
  details: InquiryDetail[];
  visitorText: string;
};

const LIMITS = {
  name: 200,
  email: 200,
  phone: 40,
  subject: 200,
  message: 4000,
  source: 80,
  label: 60,
  value: 500,
  details: 40,
  visitorText: 12000,
};

export function stripHeader(value: string) {
  return value.replace(/[\r\n]+/g, " ").replace(/[ \t]+/g, " ").trim();
}

function clip(value: string, max: number) {
  return value.length > max ? value.slice(0, max) : value;
}

export function prepareInquiry(
  data: InquiryInput,
  now = Date.now(),
): { drop: true } | { drop: false; inquiry: PreparedInquiry } {
  const website = (data.website ?? "").trim();
  if (website) return { drop: true };
  if (typeof data.renderedAt === "number" && Number.isFinite(data.renderedAt) && now - data.renderedAt < 2000) {
    return { drop: true };
  }

  const name = clip(stripHeader(data.name ?? ""), LIMITS.name);
  const email = clip(stripHeader(data.email ?? ""), LIMITS.email);
  const phone = clip((data.phone ?? "").trim(), LIMITS.phone);
  const subject = clip(stripHeader(data.subject ?? ""), LIMITS.subject);
  const message = clip((data.message ?? "").trim(), LIMITS.message);
  const source = clip(stripHeader(data.source ?? "") || "website", LIMITS.source);
  if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Name and a valid email are required.");
  }

  const details = (data.details ?? [])
    .slice(0, LIMITS.details)
    .map((item) => ({
      label: clip(stripHeader(item.label ?? ""), LIMITS.label),
      value: clip((item.value ?? "").trim(), LIMITS.value),
    }))
    .filter((item) => item.label && item.value);

  return {
    drop: false,
    inquiry: {
      name,
      email,
      phone,
      subject,
      message,
      source,
      details,
      visitorText: clip((data.visitorText ?? "").trim(), LIMITS.visitorText),
    },
  };
}
