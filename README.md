<p align="center">
  <img src=".github/logo.svg" width="80" height="80" alt="hash logo">
</p>

<h1 align="center">@prsm/hash</h1>

Salted string hashing on top of `node:crypto`. Zero dependencies. Defaults to `scrypt` for password-safe hashing.

## Installation

```bash
npm install @prsm/hash
```

## Usage

```js
import hash from "@prsm/hash"

const encoded = await hash.encode("my password")
// scrypt:UfH7lmEc5d...:6qG75Cp5hys...

await hash.verify(encoded, "my password")  // true
await hash.verify(encoded, "wrong")        // false
```

Each call to `encode()` generates a random salt, so the same input produces different hashes. `verify()` extracts the algorithm and salt from the hash string to compare.

## Algorithms

Default is `scrypt` (password-safe, ~5ms per hash). For fast non-security hashing, use `sha256` or `sha512`.

```js
import { Hasher } from "@prsm/hash"

const fast = new Hasher("sha256")
await fast.encode("not a password")

const secure = new Hasher("scrypt", 128)  // custom salt length
await secure.encode("a password")
```

## API

| Function | Description |
|---|---|
| `encode(string)` | Hash a string with a random salt. Returns a promise. |
| `verify(encoded, unencoded)` | Check if a string matches a hash. Returns a promise. |

## Hash Format

```
algorithm:salt:digest
```

Hashes are self-describing - `verify()` reads the algorithm from the hash string, so a scrypt hash can be verified by a sha256-configured instance and vice versa.

## License

Apache-2.0
