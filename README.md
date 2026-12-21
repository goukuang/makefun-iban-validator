# Fastest Bulk IBAN Checksum Validator in Node

Pure Node.js bulk IBAN validator (ISO 13616 mod-97). Reads one candidate IBAN per line from stdin, writes `<CC> VALID` or `<CC> INVALID` per line.

Run: `node main.mjs < input.txt`
