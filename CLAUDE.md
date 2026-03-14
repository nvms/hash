# @prsm/hash

salted string hashing using node:crypto. no external dependencies. defaults to scrypt for password-safe hashing.

## structure

```
src/index.js    - Hasher class + default instance
tests/          - vitest
```

## dev

```
make test       # run tests
make types      # generate .d.ts from JSDoc
```

## key details

- zero dependencies, uses only node:crypto
- default export is a pre-built Hasher instance (scrypt, 64-byte salt)
- named export `Hasher` class for custom algorithm/salt length
- algorithms: scrypt (default, password-safe, ~5ms), sha256, sha512 (fast, not for passwords)
- encode() and verify() are async (scrypt uses async node:crypto.scrypt)
- hash format: "algorithm:salt:digest" (colon-delimited, self-describing)
- verify() reads algorithm from the hash string, so any instance can verify any hash
