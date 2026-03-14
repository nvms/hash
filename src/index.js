import crypto from "node:crypto"

export class Hasher {
  /**
   * @param {'sha256' | 'sha512'} [algorithm]
   * @param {number} [saltLength]
   */
  constructor(algorithm = "sha256", saltLength = 64) {
    this.algorithm = algorithm
    this.saltLength = saltLength
  }

  /**
   * @param {string} string
   * @returns {string} encoded hash in format "algorithm:salt:digest"
   */
  encode(string) {
    const salt = crypto.randomBytes(this.saltLength).toString("base64")
    return this._hash(string, this.algorithm, salt)
  }

  /**
   * @param {string} encoded - hash string to verify against
   * @param {string} unencoded - plain string to check
   * @returns {boolean}
   */
  verify(encoded, unencoded) {
    const { algorithm, salt } = this._parse(encoded)
    return this._hash(unencoded, algorithm, salt) === encoded
  }

  _hash(string, algorithm, salt) {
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
