import { describe, it, expect } from "vitest"
import hash, { Hasher } from "../src/index.js"

describe("hash (scrypt default)", () => {
  it("produces a colon-delimited string with 3 parts", async () => {
    const encoded = await hash.encode("hello")
    const parts = encoded.split(":")
    expect(parts.length).toBe(3)
    expect(parts[0]).toBe("scrypt")
  })

  it("produces different hashes for same input (random salt)", async () => {
    const a = await hash.encode("same input")
    const b = await hash.encode("same input")
    expect(a).not.toBe(b)
  })

  it("verifies matching input", async () => {
    const encoded = await hash.encode("my password")
    expect(await hash.verify(encoded, "my password")).toBe(true)
  })

  it("rejects non-matching input", async () => {
    const encoded = await hash.encode("my password")
    expect(await hash.verify(encoded, "wrong password")).toBe(false)
  })

  it("handles empty string", async () => {
    const encoded = await hash.encode("")
    expect(await hash.verify(encoded, "")).toBe(true)
  })

  it("throws on malformed hash string", async () => {
    await expect(hash.verify("not-a-valid-hash", "test")).rejects.toThrow("Invalid hash string")
  })
})

describe("Hasher with sha256", () => {
  it("encodes and verifies with sha256", async () => {
    const h = new Hasher("sha256")
    const encoded = await h.encode("test")
    expect(encoded.startsWith("sha256:")).toBe(true)
    expect(await h.verify(encoded, "test")).toBe(true)
    expect(await h.verify(encoded, "wrong")).toBe(false)
  })
})

describe("Hasher with sha512", () => {
  it("encodes and verifies with sha512", async () => {
    const h = new Hasher("sha512")
    const encoded = await h.encode("test")
    expect(encoded.startsWith("sha512:")).toBe(true)
    expect(await h.verify(encoded, "test")).toBe(true)
  })
})

describe("Hasher options", () => {
  it("supports custom salt length", async () => {
    const h = new Hasher("scrypt", 128)
    const encoded = await h.encode("test")
    expect(await h.verify(encoded, "test")).toBe(true)
  })

  it("can verify hashes across instances with same algorithm", async () => {
    const h1 = new Hasher("scrypt")
    const h2 = new Hasher("scrypt")
    const encoded = await h1.encode("cross-instance")
    expect(await h2.verify(encoded, "cross-instance")).toBe(true)
  })

  it("scrypt hash can be verified by sha256-configured instance", async () => {
    const scryptHasher = new Hasher("scrypt")
    const sha256Hasher = new Hasher("sha256")
    const encoded = await scryptHasher.encode("test")
    expect(await sha256Hasher.verify(encoded, "test")).toBe(true)
  })
})
