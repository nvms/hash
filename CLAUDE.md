# @prsm/hash

simple salted string hashing using node:crypto. no external dependencies.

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
- default export is a pre-built Hasher instance (sha256, 64-byte salt)
- named export `Hasher` class for custom algorithm/salt length
- hash format: "algorithm:salt:digest" (colon-delimited)
- each encode() call generates a random salt, so same input produces different hashes
- verify() parses the algorithm and salt from the hash string, so it works across instances
