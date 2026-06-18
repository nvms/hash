import crypto from "node:crypto"

export class Hasher {
  /**
   * @param {'scrypt' | 'sha256' | 'sha512'} [algorithm] - Hashing algorithm to use. Use scrypt for password-safe hashing (slow by design); use sha256 or sha512 for fast, non-security hashing (default: "scrypt").
   * @param {number} [saltLength] - Number of random bytes generated for the salt on each encode (default: 64).
   */
  constructor(algorithm = "scrypt", saltLength = 64) {
    this.algorithm = algorithm
    this.saltLength = saltLength
  }

  /**
   * @param {string} string - Plain string to hash. A fresh random salt is generated for each call, so identical inputs produce different hashes.
   * @returns {Promise<string>} Resolves to the encoded hash in the format "algorithm:salt:digest".
   */
  async encode(string) {
    const salt = crypto.randomBytes(this.saltLength).toString("base64")
    return this._hash(string, this.algorithm, salt)
  }

  /**
   * @param {string} encoded - Previously encoded hash string in the format "algorithm:salt:digest". The algorithm and salt are read from this string, so any instance can verify any hash.
   * @param {string} unencoded - Plain string to check against the encoded hash.
   * @returns {Promise<boolean>} Resolves to true if the plain string matches the encoded hash, otherwise false.
   */
  async verify(encoded, unencoded) {
    const { algorithm, salt } = this._parse(encoded)
    return (await this._hash(unencoded, algorithm, salt)) === encoded
  }

  async _hash(string, algorithm, salt) {
    if (algorithm === "scrypt") {
      const key = await new Promise((resolve, reject) => {
        crypto.scrypt(string, salt, 64, (err, derivedKey) => {
          if (err) reject(err)
          else resolve(derivedKey)
        })
      })
      return `scrypt:${salt}:${key.toString("base64")}`
    }
    const hash = crypto.createHash(algorithm)
    hash.update(string)
    hash.update(salt, "utf8")
    return `${algorithm}:${salt}:${hash.digest("base64")}`
  }

  _parse(encoded) {
    const parts = encoded.split(":")
    if (parts.length !== 3) {
      throw new Error(`Invalid hash string. Expected 3 parts, got ${parts.length}`)
    }
    return { algorithm: parts[0], salt: parts[1], digest: parts[2] }
  }
}

const hash = new Hasher()
export default hash
