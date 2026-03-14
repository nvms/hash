import { describe, it, expect } from "vitest"
import hash, { Hasher } from "../src/index.js"

describe("hash", () => {
  describe("encode", () => {
    it("produces a colon-delimited string with 3 parts", () => {
      const encoded = hash.encode("hello")
      const parts = encoded.split(":")
      expect(parts.length).toBe(3)
      expect(parts[0]).toBe("sha256")
    })

    it("produces different hashes for same input (random salt)", () => {
      const a = hash.encode("same input")
      const b = hash.encode("same input")
      expect(a).not.toBe(b)
    })

    it("produces different hashes for different inputs", () => {
      const a = hash.encode("input one")
      const b = hash.encode("input two")
      expect(a).not.toBe(b)
    })
  })

  describe("verify", () => {
    it("returns true for matching input", () => {
      const encoded = hash.encode("my password")
      expect(hash.verify(encoded, "my password")).toBe(true)
    })

    it("returns false for non-matching input", () => {
      const encoded = hash.encode("my password")
      expect(hash.verify(encoded, "wrong password")).toBe(false)
    })

    it("returns true for empty string", () => {
      const encoded = hash.encode("")
      expect(hash.verify(encoded, "")).toBe(true)
    })

    it("throws on malformed hash string", () => {
      expect(() => hash.verify("not-a-valid-hash", "test")).toThrow("Invalid hash string")
    })
  })

  describe("Hasher", () => {
    it("supports sha512", () => {
      const h = new Hasher("sha512")
      const encoded = h.encode("test")
      const parts = encoded.split(":")
      expect(parts[0]).toBe("sha512")
      expect(h.verify(encoded, "test")).toBe(true)
    })

    it("supports custom salt length", () => {
      const h = new Hasher("sha256", 128)
      const encoded = h.encode("test")
      expect(h.verify(encoded, "test")).toBe(true)
    })

    it("sha512 and sha256 produce different outputs", () => {
      const h256 = new Hasher("sha256")
      const h512 = new Hasher("sha512")
      const e256 = h256.encode("same")
      const e512 = h512.encode("same")
      expect(e256.startsWith("sha256:")).toBe(true)
      expect(e512.startsWith("sha512:")).toBe(true)
    })

    it("can verify hashes from other instances with same algorithm", () => {
      const h1 = new Hasher("sha256")
      const h2 = new Hasher("sha256")
      const encoded = h1.encode("cross-instance")
      expect(h2.verify(encoded, "cross-instance")).toBe(true)
    })
  })
})
