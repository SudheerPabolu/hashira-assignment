# Hackathon Polynomial Secret (Node.js)

Repository created as a starter solution for the hackathon problem.
Language: **Node.js (JavaScript)**

## What this repo contains
- `src/index.js` — CLI entry. Reads a JSON file containing roots, decodes values, interpolates polynomial and computes secret `C` (P(0)).
- `src/solver.js` — Core logic: base decoding, big-int fraction arithmetic, Lagrange interpolation to compute P(0).
- `samples/sample1.json`, `samples/sample2.json` — Provided testcases.
- `docs/approach.md` — Exam-style explanation you can paste into answers.
- `package.json` — Node scripts.

## How to run locally
1. Install Node.js (v14+ recommended).
2. From repo root:
```bash
node src/index.js samples/sample1.json
# or
node src/index.js samples/sample2.json
```

The program prints the decoded points and the computed secret C (as integer or reduced fraction).

## To publish on GitHub
```bash
git init
git add .
git commit -m "Initial hackathon solution"
# create repo on GitHub then:
git remote add origin https://github.com/<your-username>/<repo>.git
git branch -M main
git push -u origin main
```

