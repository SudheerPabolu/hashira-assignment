# Approach (exam-style)

## Problem restatement
You are given `n` points encoded in a JSON file. Each entry has:
- a string key representing integer `x`
- an object with `base` and `value` fields: `value` is the representation of `y` in that base.

From these points we are to recover a secret `C`, defined as the polynomial value at `x = 0` (i.e. `C = P(0)`), where `P(x)` is a polynomial of degree `m = k - 1`. You are guaranteed at least `k` points (where `k = m + 1`).

### High-level idea
We decode each `y` into a (big) integer using the given base. Then with `k` points `(x_i, y_i)` we compute the polynomial value at 0 using **Lagrange interpolation**:

\[
P(0) = \sum_{i=0}^{k-1} y_i \cdot \prod_{j\ne i} \frac{0 - x_j}{x_i - x_j}
\]

Each term is a rational number. To keep exactness for big integers, we perform arithmetic with **BigInt** numerators/denominators and reduce fractions with GCD.

### Steps
1. Parse the JSON file and extract `k` (we will use the first `k` points encountered).
2. Decode each `value` string to a BigInt using its base (0 <= base <= 36 supported).
3. Use exact rational arithmetic (BigInt numerator/denominator) to compute `P(0)` via Lagrange interpolation.
4. Reduce the final rational; if denominator == 1, print integer result; otherwise print reduced fraction.

### Complexity
- Decoding a value of length `L`: O(L).
- Lagrange interpolation naive product over k points: O(k^2).
BigInt arithmetic cost depends on integer size; for huge digit strings cost grows with digit length.

### Edge cases
- Duplicate `x` keys (ignored after first occurrence).
- Not enough points (k required): the program reports an error.
- Bases larger than 36 are not supported; inputs stay within typical bases.

