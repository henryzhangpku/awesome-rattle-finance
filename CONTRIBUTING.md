# Suggest a Rattle finance project

Open an issue or pull request with the public source URL, a short example, the upstream credit and the license. Describe which code uses Rattle or AnTT. For a browser lab, include a working HTTPS demo with a reproducible example that requires no payment, registration or secrets.

Distinguish native Rattle builds, portable dialect builds, and checked proofs. Link the exact theorem or verification command for proof claims. Disclose simulated data, recorded decisions and external services. Avoid performance promises, referral links and personal financial information.

For changes to the directory, update both English and Simplified Chinese descriptions in catalog.json, run `node build.cjs` and include the resulting files. Use trusted links and plain text. Test the filters, source links and demo on a small screen.

## Smoke tests

Run `npm ci` and `npm test` to check catalog source and generated files.
Run `npx playwright install chromium` followed by `npm run test:browser` to
check both local directories and the eight published WebAssembly labs. Use
`SMOKE_CHROME=1 npm run test:browser` to use an installed Chrome instead.
The published-lab checks need internet access and use only the built-in
synthetic examples. They do not test native Rattle verification.
