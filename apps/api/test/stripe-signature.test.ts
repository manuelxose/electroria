import assert from "node:assert/strict";
import crypto from "node:crypto";
import { test } from "node:test";

// env.ts exits without DATABASE_URL; set it before importing the service.
process.env["DATABASE_URL"] ??= "postgres://test@127.0.0.1/test";
const { verifyStripeSignature } = await import("../src/services/stripe.js");

const secret = "whsec_test";
const payload = JSON.stringify({ id: "evt_1", type: "checkout.session.completed" });
const now = 1_765_000_000;
const sign = (t: number, body = payload, key = secret) =>
  crypto.createHmac("sha256", key).update(`${t}.${body}`).digest("hex");

test("accepts a valid v1 signature", () => {
  assert.equal(verifyStripeSignature(payload, `t=${now},v1=${sign(now)}`, secret, now), true);
});

test("accepts when one of several v1 signatures matches (secret rotation)", () => {
  const header = `t=${now},v1=${sign(now, payload, "old")},v1=${sign(now)}`;
  assert.equal(verifyStripeSignature(payload, header, secret, now), true);
});

test("rejects a tampered body", () => {
  assert.equal(verifyStripeSignature(`${payload} `, `t=${now},v1=${sign(now)}`, secret, now), false);
});

test("rejects a wrong secret", () => {
  assert.equal(verifyStripeSignature(payload, `t=${now},v1=${sign(now, payload, "other")}`, secret, now), false);
});

test("rejects a timestamp outside the tolerance (replay)", () => {
  const old = now - 301;
  assert.equal(verifyStripeSignature(payload, `t=${old},v1=${sign(old)}`, secret, now), false);
});

test("rejects malformed headers", () => {
  assert.equal(verifyStripeSignature(payload, "", secret, now), false);
  assert.equal(verifyStripeSignature(payload, `v1=${sign(now)}`, secret, now), false);
  assert.equal(verifyStripeSignature(payload, `t=${now}`, secret, now), false);
});
