// Sample size formulas for the public calculator (/tools/sample-size).
// t-tests use the exact noncentral t distribution (same method as G*Power);
// the other designs use the standard closed-form formulas named below.

// ---------- special functions ----------

const LANCZOS = [
  676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059,
  12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7,
];

export function lnGamma(x: number): number {
  if (x < 0.5) return Math.log(Math.PI / Math.abs(Math.sin(Math.PI * x))) - lnGamma(1 - x);
  x -= 1;
  let a = 0.99999999999980993;
  const t = x + 7.5;
  for (let i = 0; i < 8; i++) a += LANCZOS[i] / (x + i + 1);
  return 0.5 * Math.log(2 * Math.PI) + (x + 0.5) * Math.log(t) - t + Math.log(a);
}

/** Continued fraction for the incomplete beta (Numerical Recipes betacf). */
function betacf(a: number, b: number, x: number): number {
  const FPMIN = 1e-300;
  const qab = a + b;
  const qap = a + 1;
  const qam = a - 1;
  let c = 1;
  let d = 1 - (qab * x) / qap;
  if (Math.abs(d) < FPMIN) d = FPMIN;
  d = 1 / d;
  let h = d;
  for (let m = 1; m <= 300; m++) {
    const m2 = 2 * m;
    let aa = (m * (b - m) * x) / ((qam + m2) * (a + m2));
    d = 1 + aa * d;
    if (Math.abs(d) < FPMIN) d = FPMIN;
    c = 1 + aa / c;
    if (Math.abs(c) < FPMIN) c = FPMIN;
    d = 1 / d;
    h *= d * c;
    aa = (-(a + m) * (qab + m) * x) / ((a + m2) * (qap + m2));
    d = 1 + aa * d;
    if (Math.abs(d) < FPMIN) d = FPMIN;
    c = 1 + aa / c;
    if (Math.abs(c) < FPMIN) c = FPMIN;
    d = 1 / d;
    const del = d * c;
    h *= del;
    if (Math.abs(del - 1) < 1e-15) break;
  }
  return h;
}

/** Regularized incomplete beta I_x(a, b). */
export function betaInc(x: number, a: number, b: number): number {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const lbt = lnGamma(a + b) - lnGamma(a) - lnGamma(b) + a * Math.log(x) + b * Math.log(1 - x);
  const bt = Math.exp(lbt);
  if (x < (a + 1) / (a + b + 2)) return (bt * betacf(a, b, x)) / a;
  return 1 - (bt * betacf(b, a, 1 - x)) / b;
}

/** Standard normal CDF (erfc via Chebyshev fit, |error| < 1.2e-7 relative). */
export function normCdf(z: number): number {
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.5 * x);
  const y =
    t *
    Math.exp(
      -x * x -
        1.26551223 +
        t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 +
        t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))))
    );
  return z >= 0 ? 1 - y / 2 : y / 2;
}

/** Standard normal quantile (Acklam, refined by one Halley step). */
export function normQuantile(p: number): number {
  if (p <= 0) return -Infinity;
  if (p >= 1) return Infinity;
  const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239];
  const b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572];
  const c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
  const d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
  const pl = 0.02425;
  let x: number;
  if (p < pl) {
    const q = Math.sqrt(-2 * Math.log(p));
    x = (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  } else if (p <= 1 - pl) {
    const q = p - 0.5;
    const r = q * q;
    x = ((((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q) / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
  } else {
    const q = Math.sqrt(-2 * Math.log(1 - p));
    x = -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  }
  const e = normCdf(x) - p;
  const u = e * Math.sqrt(2 * Math.PI) * Math.exp((x * x) / 2);
  return x - u / (1 + (x * u) / 2);
}

/** Student t CDF. */
export function tCdf(t: number, df: number): number {
  const x = df / (df + t * t);
  const tail = 0.5 * betaInc(x, df / 2, 0.5);
  return t >= 0 ? 1 - tail : tail;
}

/** Student t quantile by bisection on the CDF. */
export function tQuantile(p: number, df: number): number {
  let lo = -1e3;
  let hi = 1e3;
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2;
    if (tCdf(mid, df) < p) lo = mid;
    else hi = mid;
    if (hi - lo < 1e-12) break;
  }
  return (lo + hi) / 2;
}

/** Noncentral t CDF, Lenth (1989) algorithm AS 243. */
export function nctCdf(t: number, df: number, delta: number): number {
  if (t < 0) return 1 - nctCdf(-t, df, -delta);
  const x = (t * t) / (t * t + df);
  let tnc = 0;
  if (x > 0) {
    const lambda = delta * delta;
    let p = 0.5 * Math.exp(-0.5 * lambda);
    let q = Math.sqrt(2 / Math.PI) * p * delta;
    let s = 0.5 - p;
    if (s < 1e-7) s = -0.5 * Math.expm1(-0.5 * lambda);
    let a = 0.5;
    const b = 0.5 * df;
    const rxb = Math.pow(1 - x, b);
    const albeta = 0.5 * Math.log(Math.PI) + lnGamma(b) - lnGamma(0.5 + b);
    let xodd = betaInc(x, a, b);
    let godd = 2 * rxb * Math.exp(a * Math.log(x) - albeta);
    let xeven = 1 - rxb;
    let geven = b * x * rxb;
    tnc = p * xodd + q * xeven;
    for (let en = 1; en <= 2000; en++) {
      a += 1;
      xodd -= godd;
      xeven -= geven;
      godd *= (x * (a + b - 1)) / a;
      geven *= (x * (a + b - 0.5)) / (a + 0.5);
      p *= lambda / (2 * en);
      q *= lambda / (2 * en + 1);
      s -= p;
      tnc += p * xodd + q * xeven;
      if (Math.abs(2 * s * (xodd - godd)) < 1e-12) break;
    }
  }
  tnc += normCdf(-delta);
  return Math.min(1, Math.max(0, tnc));
}

// ---------- designs ----------

const ceil = (v: number) => Math.ceil(v - 1e-9);

/** Power of a t-test given df and noncentrality parameter. */
function tPower(df: number, ncp: number, alpha: number, tails: 1 | 2): number {
  if (tails === 2) {
    const tc = tQuantile(1 - alpha / 2, df);
    return 1 - nctCdf(tc, df, ncp) + nctCdf(-tc, df, ncp);
  }
  const tc = tQuantile(1 - alpha, df);
  return 1 - nctCdf(tc, df, ncp);
}

export type MeansResult = { n1: number; n2: number; total: number; power: number };

/**
 * Two independent groups, t-test. n2 = ratio * n1. Returns the smallest n1
 * (and n2 = ceil(ratio * n1)) reaching the target power, as G*Power does.
 */
export function twoMeans(d: number, alpha: number, power: number, tails: 1 | 2, ratio = 1): MeansResult | null {
  if (!(d > 0) || !(alpha > 0 && alpha < 1) || !(power > 0 && power < 1) || !(ratio > 0)) return null;
  const z = normQuantile(1 - (tails === 2 ? alpha / 2 : alpha)) + normQuantile(power);
  let n1 = Math.max(2, Math.floor(((1 + 1 / ratio) * z * z) / (d * d)) - 2);
  for (let i = 0; i < 100000; i++, n1++) {
    const n2 = ceil(ratio * n1);
    if (n2 < 2) continue;
    const ncp = d * Math.sqrt((n1 * n2) / (n1 + n2));
    const pw = tPower(n1 + n2 - 2, ncp, alpha, tails);
    if (pw >= power) return { n1, n2, total: n1 + n2, power: pw };
  }
  return null;
}

/** Paired t-test (before/after), dz = mean difference / SD of differences. Returns number of pairs. */
export function pairedMeans(dz: number, alpha: number, power: number, tails: 1 | 2): { n: number; power: number } | null {
  if (!(dz > 0) || !(alpha > 0 && alpha < 1) || !(power > 0 && power < 1)) return null;
  const z = normQuantile(1 - (tails === 2 ? alpha / 2 : alpha)) + normQuantile(power);
  let n = Math.max(2, Math.floor((z * z) / (dz * dz)) - 2);
  for (let i = 0; i < 100000; i++, n++) {
    const pw = tPower(n - 1, dz * Math.sqrt(n), alpha, tails);
    if (pw >= power) return { n, power: pw };
  }
  return null;
}

/**
 * Two independent proportions, normal approximation with pooled variance
 * under H0 (Fleiss, Levin & Paik 2003), optional Fleiss continuity correction.
 * Returns n per group (equal groups).
 */
export function twoProportions(p1: number, p2: number, alpha: number, power: number, tails: 1 | 2, continuity = false): number | null {
  if (!(p1 > 0 && p1 < 1 && p2 > 0 && p2 < 1) || p1 === p2) return null;
  const za = normQuantile(1 - (tails === 2 ? alpha / 2 : alpha));
  const zb = normQuantile(power);
  const pbar = (p1 + p2) / 2;
  const diff = Math.abs(p1 - p2);
  const n = (za * Math.sqrt(2 * pbar * (1 - pbar)) + zb * Math.sqrt(p1 * (1 - p1) + p2 * (1 - p2))) ** 2 / diff ** 2;
  if (!continuity) return ceil(n);
  return ceil((n / 4) * (1 + Math.sqrt(1 + 4 / (n * diff))) ** 2);
}

/**
 * Estimating a proportion (survey): Cochran's formula with the finite
 * population correction when the population size N is given.
 */
export function surveyProportion(marginOfError: number, confidence: number, p = 0.5, population?: number): { n: number; n0: number } | null {
  if (!(marginOfError > 0 && marginOfError < 1) || !(confidence > 0 && confidence < 1) || !(p > 0 && p < 1)) return null;
  const z = normQuantile(1 - (1 - confidence) / 2);
  const n0 = (z * z * p * (1 - p)) / (marginOfError * marginOfError);
  if (population && population > 0) {
    return { n: Math.min(ceil(population), ceil(n0 / (1 + (n0 - 1) / population))), n0 };
  }
  return { n: ceil(n0), n0 };
}

/** Pearson correlation different from 0, Fisher z approximation. */
export function correlation(r: number, alpha: number, power: number, tails: 1 | 2): number | null {
  if (!(Math.abs(r) > 0 && Math.abs(r) < 1)) return null;
  const za = normQuantile(1 - (tails === 2 ? alpha / 2 : alpha));
  const zb = normQuantile(power);
  const c = 0.5 * Math.log((1 + Math.abs(r)) / (1 - Math.abs(r)));
  return ceil(((za + zb) / c) ** 2 + 3);
}

/** Inflates n for expected dropout (fraction, e.g. 0.15). */
export function withDropout(n: number, dropout: number): number {
  if (!(dropout > 0 && dropout < 1)) return n;
  return ceil(n / (1 - dropout));
}
