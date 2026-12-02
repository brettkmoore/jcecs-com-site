import { useState } from "react";
import { sendInquiry } from "@/lib/inquiry";

export function InquiryForm({
  source,
  messageLabel = "Your message (optional)",
  messageRequired = false,
  showSubject = false,
}: {
  source: string;
  messageLabel?: string;
  messageRequired?: boolean;
  showSubject?: boolean;
}) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "unconfigured" | "failed">("idle");

  if (state === "sent") {
    return <p className="thanks">Thank you. Carl and Cindy have your note and will be in touch.</p>;
  }

  if (state === "unconfigured") {
    return (
      <p className="thanks">
        Online messages are not connected to the office yet. Call{" "}
        <a href="tel:+14256437986">(425) 643-7986</a> and Carl or Cindy will take it from there.
      </p>
    );
  }

  return (
    <form
      className="contact"
      onSubmit={async (event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        setState("sending");
        try {
          const result = await sendInquiry({
            data: {
              name: String(form.get("your-name") ?? ""),
              email: String(form.get("your-email") ?? ""),
              phone: String(form.get("your-phone") ?? ""),
              subject: String(form.get("your-subject") ?? ""),
              message: String(form.get("your-message") ?? ""),
              source,
            },
          });
          setState(result.ok ? "sent" : result.reason);
        } catch {
          setState("failed");
        }
      }}
    >
      <label>
        Your name
        <input name="your-name" required autoComplete="name" />
      </label>
      <label>
        Your email
        <input name="your-email" type="email" required autoComplete="email" />
      </label>
      <label>
        Phone (optional)
        <input name="your-phone" type="tel" autoComplete="tel" />
      </label>
      {showSubject ? (
        <label>
          Subject
          <input name="your-subject" required />
        </label>
      ) : null}
      <label>
        {messageLabel}
        <textarea name="your-message" rows={5} required={messageRequired} />
      </label>
      {state === "failed" ? (
        <p className="form-note">
          That note did not go through. Call <a href="tel:+14256437986">(425) 643-7986</a>.
        </p>
      ) : null}
      <button className="send" type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending" : "Submit"}
      </button>
    </form>
  );
}
