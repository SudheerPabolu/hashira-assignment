/*
Core solver utilities:
- decodeInBase(str, base) -> BigInt
- computeP0FromPoints(points) -> returns BigInt or fraction string if non-integer
We perform exact rational arithmetic using BigInt for numerators and denominators.
*/

function charValue(ch) {
  if (ch >= '0' && ch <= '9') return ch.charCodeAt(0) - 48;
  if (ch >= 'a' && ch <= 'z') return ch.charCodeAt(0) - 87;
  if (ch >= 'A' && ch <= 'Z') return ch.charCodeAt(0) - 55;
  return -1;
}

function decodeInBase(str, base) {
  if (typeof str !== 'string') throw new Error('value must be string');
  if (base < 2 || base > 36) throw new Error('base must be between 2 and 36');
  let acc = 0n;
  for (const ch of str) {
    const v = charValue(ch);
    if (v < 0 || v >= base) throw new Error(`digit "${ch}" invalid for base ${base}`);
    acc = acc * BigInt(base) + BigInt(v);
  }
  return acc;
}

// BigInt gcd
function bgcd(a, b) {
  a = a < 0n ? -a : a;
  b = b < 0n ? -b : b;
  while (b !== 0n) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

// reduce fraction {num, den}
function reduce(frac) {
  if (frac.den < 0n) { frac.num = -frac.num; frac.den = -frac.den; }
  if (frac.num === 0n) { frac.den = 1n; return frac; }
  const g = bgcd(frac.num, frac.den);
  frac.num /= g;
  frac.den /= g;
  return frac;
}

// fraction add: a + b
function addFrac(a, b) {
  const num = a.num * b.den + b.num * a.den;
  const den = a.den * b.den;
  return reduce({num, den});
}

// fraction mul: a * b
function mulFrac(a, b) {
  return reduce({num: a.num * b.num, den: a.den * b.den});
}

// fraction from BigInt
function fracFromBigInt(x) {
  return {num: x, den: 1n};
}

// compute P(0) using Lagrange interpolation
function computeP0FromPoints(points) {
  // points: array of {x:BigInt, y:BigInt}
  const n = points.length;
  let total = {num: 0n, den: 1n};
  for (let i = 0; i < n; ++i) {
    // compute l_i(0) = product_{j!=i} (0 - x_j) / (x_i - x_j)
    let numer = 1n;
    let denom = 1n;
    for (let j = 0; j < n; ++j) {
      if (j === i) continue;
      numer *= -points[j].x;
      denom *= (points[i].x - points[j].x);
    }
    let term = reduce({num: points[i].y * numer, den: denom});
    total = addFrac(total, term);
  }
  // reduce final
  total = reduce(total);
  // if denominator is 1, return integer
  if (total.den === 1n) return total.num;
  // return reduced fraction string "num/den"
  return `${total.num.toString()}/${total.den.toString()}`;
}

module.exports = { decodeInBase, computeP0FromPoints };
