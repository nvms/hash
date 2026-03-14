# @prsm/hash

Simple salted string hashing on top of `node:crypto`. Zero dependencies.

## Installation

```bash
npm install @prsm/hash
```

## Usage

```js
import hash from "@prsm/hash"

const encoded = hash.encode("my password")
// sha256:UfH7lmEc5d...:6qG75Cp5hys...

hash.verify(encoded, "my password")  // true
hash.verify(encoded, "wrong")        // false
```

Each call to `encode()` generates a random salt, so the same input produces different hashes. `verify()` extracts the salt from the hash string to compare.

## Custom Hasher

```js
import { Hasher } from "@prsm/hash"

const h = new Hasher("sha512", 128)
h.encode("test")   // sha512:...
h.verify(encoded, "test")
```

## API

| Function | Description |
|---|---|
| `encode(string)` | Hash a string with a random salt |
| `verify(encoded, unencoded)` | Check if a string matches a hash |

## Hash Format

```
algorithm:salt:digest
```

Hashes are self-describing - `verify()` reads the algorithm from the hash string, so a sha512 hash can be verified by any Hasher instance.

## License

Apache-2.0
