import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { prepareInquiry } from "./inquiry-validate.ts";

const base = {
  name: "Ada Hurtt",
  email: "ada@example.com",
  phone: "",
  subject: "Hello",
  message: "A note",
  source: "contact",
};

describe("prepareInquiry", () => {
  it("drops a filled honeypot without sending", () => {
    assert.deepEqual(prepareInquiry({ ...base, website: "https://spam.test" }), { drop: true });
  });

  it("drops a form rendered less than two seconds ago", () => {
    const now = 10_000;
    assert.deepEqual(prepareInquiry({ ...base, renderedAt: now - 1500 }, now), { drop: true });
    const kept = prepareInquiry({ ...base, renderedAt: now - 2500 }, now);
    assert.equal(kept.drop, false);
  });

  it("strips newlines from header fields and caps length", () => {
    const prepared = prepareInquiry({
      ...base,
      name: "Ada\nBcc: evil@example.com",
      email: "ada@example.com\r\n",
      subject: "Line\nTwo",
      phone: "1".repeat(80),
      message: "m".repeat(5000),
      details: Array.from({ length: 45 }, (_, index) => ({
        label: `Label ${index}`,
        value: "v".repeat(600),
      })),
    });
    assert.equal(prepared.drop, false);
    if (prepared.drop) return;
    assert.equal(prepared.inquiry.name, "Ada Bcc: evil@example.com");
    assert.equal(prepared.inquiry.email, "ada@example.com");
    assert.equal(prepared.inquiry.subject, "Line Two");
    assert.equal(prepared.inquiry.phone.length, 40);
    assert.equal(prepared.inquiry.message.length, 4000);
    assert.equal(prepared.inquiry.details.length, 40);
    assert.equal(prepared.inquiry.details[0].value.length, 500);
  });

  it("still accepts the existing contact fields", () => {
    const prepared = prepareInquiry(base);
    assert.equal(prepared.drop, false);
    if (prepared.drop) return;
    assert.equal(prepared.inquiry.source, "contact");
    assert.equal(prepared.inquiry.details.length, 0);
  });
});
