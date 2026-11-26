// The open maths behind Electrician Calc (https://zhukovskyi.space/apps/electrician-calc/).
// Plain functions, no dependencies. Inside the library lengths are metres (one way)
// and areas are mm²; use feet() and areaOf() to come from feet and AWG.
//
// Voltage drop follows IEC 60364-5-52 Annex G:
//   ΔU = b · (ρ1 · L / S · cos φ + λ · L · sin φ) · Ib
// b = 2 for DC and single phase, √3 for three phase (line voltage); λ = 0.08 mΩ/m.
// ρ1 is the resistivity in normal service: the fixed Annex G values for IEC,
// 1.25 × ρ20 for NEC work (the usual K = 12.9 Ω·cmil/ft for copper gives the
// same result within 0.5 %).

/** Resistivity, Ω·mm²/m: at 20 °C, and the IEC 60364-5-52 Annex G service value. */
export const RESISTIVITY = Object.freeze({
  copper: Object.freeze({ rho20: 0.017241, iec: 0.0225 }),
  aluminium: Object.freeze({ rho20: 0.028264, iec: 0.036 }),
});

/** Reactance of a conductor, Ω per metre (0.08 mΩ/m). */
export const REACTANCE_PER_METRE = 0.00008;

/** Standard metric cross-sections, mm² (the IEC 60228 series used on site). */
export const METRIC_SIZES = Object.freeze([
  0.5, 0.75, 1, 1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240, 300,
]);

/** AWG gauges stocked as building and equipment wire, thinnest first. 1/0…4/0 are 0…-3. */
export const COMMON_AWG = Object.freeze([24, 22, 20, 18, 16, 14, 12, 10, 8, 6, 4, 3, 2, 1, 0, -1, -2, -3]);

const SQRT3 = Math.sqrt(3);
const MM2_PER_CMIL = 0.000506707479;

/** Feet to metres. */
export const feet = (ft) => ft * 0.3048;

/** Metres to feet. */
export const toFeet = (m) => m / 0.3048;

function need(value, name) {
  if (typeof value !== 'number' || !Number.isFinite(value) || value <= 0) {
    throw new RangeError(`${name} must be a number above zero, got ${value}`);
  }
  return value;
}

function rho(conductor, standard) {
  const r = RESISTIVITY[conductor === 'aluminum' ? 'aluminium' : conductor];
  if (!r) throw new RangeError(`conductor must be "copper" or "aluminium", got ${conductor}`);
  if (standard === 'iec') return r.iec;
  if (standard === 'nec') return r.rho20 * 1.25;
  throw new RangeError(`standard must be "iec" or "nec", got ${standard}`);
}

function dropFactor(supply) {
  if (supply === 'three') return SQRT3;
  if (supply === 'single' || supply === 'dc') return 2;
  throw new RangeError(`supply must be "dc", "single" or "three", got ${supply}`);
}

/** sin φ for a power factor cos φ. */
export const sinPhi = (pf) => Math.sqrt(Math.max(0, 1 - pf * pf));

/** Impedance of one conductor per metre, projected on the load power factor, Ω/m. */
export function ohmsPerMetre({ standard = 'iec', supply = 'single', conductor = 'copper', area, pf = 1 }) {
  const ac = supply !== 'dc';
  return (rho(conductor, standard) / need(area, 'area')) * (ac ? pf : 1) + (ac ? REACTANCE_PER_METRE * sinPhi(pf) : 0);
}

/**
 * Voltage drop of a run.
 * @param {object} o
 * @param {'iec'|'nec'} [o.standard] which resistivity convention to use
 * @param {'dc'|'single'|'three'} [o.supply]
 * @param {'copper'|'aluminium'} [o.conductor]
 * @param {number} o.area cross-section of one conductor, mm² (see areaOf for AWG)
 * @param {number} o.length one-way length, metres (see feet)
 * @param {number} o.amps load current
 * @param {number} o.volts supply voltage (line voltage for three phase)
 * @param {number} [o.pf] power factor, ignored for DC
 * @param {number} [o.parallel] conductors per phase
 * @returns {{volts:number, percent:number, endVoltage:number}}
 */
export function voltageDrop({ standard = 'iec', supply = 'single', conductor = 'copper', area, length, amps, volts, pf = 1, parallel = 1 }) {
  const z = ohmsPerMetre({ standard, supply, conductor, area: need(area, 'area') * need(parallel, 'parallel'), pf });
  const dv = dropFactor(supply) * need(amps, 'amps') * need(length, 'length') * z;
  return { volts: dv, percent: (dv / need(volts, 'volts')) * 100, endVoltage: volts - dv };
}

/** Longest one-way run, metres, that keeps the drop within maxPercent. */
export function maxLength({ standard = 'iec', supply = 'single', conductor = 'copper', area, amps, volts, maxPercent, pf = 1 }) {
  const z = ohmsPerMetre({ standard, supply, conductor, area, pf });
  return (need(volts, 'volts') * need(maxPercent, 'maxPercent')) / 100 / (dropFactor(supply) * need(amps, 'amps') * z);
}

/** Power turned into heat in the conductors, W: I²R in both wires, or in all three lines. */
export function cableLoss({ standard = 'iec', supply = 'single', conductor = 'copper', area, length, amps, parallel = 1 }) {
  const conductors = supply === 'three' ? 3 : 2;
  return (conductors * amps * amps * rho(conductor, standard) * need(length, 'length')) / (need(area, 'area') * parallel);
}

/**
 * Smallest size from `sizes` whose drop stays within maxPercent.
 * This is the voltage drop check only: the wire must also carry the current
 * (ampacity: NEC 310.16, IEC 60364-5-52 Annex B), which this library leaves to the tables.
 * @param {object} o same as voltageDrop, plus:
 * @param {number} o.maxPercent the drop limit, %
 * @param {Array<number|string>} [o.sizes] candidate sizes; metric mm² by default, or e.g. ['14','12','10'] for AWG
 * @returns {{size:number|string, area:number, drop:{volts:number, percent:number, endVoltage:number}}|null}
 */
export function smallestSizeForDrop({ maxPercent, sizes, ...run }) {
  const list = sizes ?? (run.standard === 'nec' ? COMMON_AWG.filter((g) => g <= 14).map(awgName) : METRIC_SIZES);
  for (const size of list) {
    const area = areaOf(size);
    const drop = voltageDrop({ ...run, area });
    if (drop.percent <= need(maxPercent, 'maxPercent') + 1e-9) return { size, area, drop };
  }
  return null;
}

/** Load current, A, from active power in watts. */
export function currentFromPower({ supply = 'single', watts, volts, pf = 1 }) {
  if (supply === 'dc') return watts / volts;
  if (supply === 'single') return watts / (volts * pf);
  dropFactor(supply);
  return watts / (SQRT3 * volts * pf);
}

/** Active power, W, from load current. */
export function powerFromCurrent({ supply = 'single', amps, volts, pf = 1 }) {
  if (supply === 'dc') return amps * volts;
  if (supply === 'single') return amps * volts * pf;
  dropFactor(supply);
  return SQRT3 * amps * volts * pf;
}

/**
 * Ohm's law from any two of volts, amps, ohms, watts.
 * @returns {{volts:number, amps:number, ohms:number, watts:number}|null} null unless exactly two positive values are given
 */
export function ohmsLaw({ volts, amps, ohms, watts } = {}) {
  const ok = (v) => typeof v === 'number' && v > 0;
  if ([volts, amps, ohms, watts].filter(ok).length !== 2) return null;
  let v, i;
  if (ok(volts) && ok(amps)) [v, i] = [volts, amps];
  else if (ok(volts) && ok(ohms)) [v, i] = [volts, volts / ohms];
  else if (ok(volts) && ok(watts)) [v, i] = [volts, watts / volts];
  else if (ok(amps) && ok(ohms)) [v, i] = [amps * ohms, amps];
  else if (ok(amps) && ok(watts)) [v, i] = [watts / amps, amps];
  else {
    i = Math.sqrt(watts / ohms);
    v = i * ohms;
  }
  return { volts: v, amps: i, ohms: v / i, watts: v * i };
}

/** Diameter of a solid AWG conductor, mm (ASTM B258). 1/0, 2/0, 3/0, 4/0 are gauges 0, -1, -2, -3. */
export const awgDiameterMm = (gauge) => 0.127 * Math.pow(92, (36 - gauge) / 39);

/** Cross-section of an AWG gauge, mm². */
export function awgToMm2(gauge) {
  const d = awgDiameterMm(gauge);
  return (Math.PI / 4) * d * d;
}

/** kcmil (MCM) to mm². */
export const kcmilToMm2 = (kcmil) => kcmil * 1000 * MM2_PER_CMIL;

/** mm² to circular mils. */
export const mm2ToCmil = (mm2) => mm2 / MM2_PER_CMIL;

/** Trade name of a gauge number: 12 → "12", 0 → "1/0", -3 → "4/0". */
export const awgName = (gauge) => (gauge > 0 ? String(gauge) : `${1 - gauge}/0`);

/** Label of a gauge number: 12 → "12 AWG", -3 → "4/0 AWG". */
export const awgLabel = (gauge) => `${awgName(gauge)} AWG`;

/**
 * Area in mm² of a size written the way people write it:
 * a number is mm² (2.5); a string is AWG or kcmil ("12", "12 AWG", "1/0", "250 kcmil").
 */
export function areaOf(size) {
  if (typeof size === 'number') return need(size, 'size');
  const s = String(size).trim().toLowerCase();
  let m;
  if ((m = s.match(/^([\d.]+)\s*mm(2|²)$/))) return need(Number(m[1]), 'size');
  if ((m = s.match(/^(\d+)\s*(kcmil|mcm)$/))) return kcmilToMm2(Number(m[1]));
  if ((m = s.match(/^([1-4])\/0(\s*awg)?$/))) return awgToMm2(1 - Number(m[1]));
  if ((m = s.match(/^(0{1,4})(\s*awg)?$/))) return awgToMm2(1 - m[1].length);
  if ((m = s.match(/^(\d+)(\s*awg)?$/))) {
    const n = Number(m[1]);
    if (n >= 250) return kcmilToMm2(n);
    if (n >= 1 && n <= 40) return awgToMm2(n);
  }
  throw new RangeError(`cannot read the wire size "${size}"`);
}

/** Smallest standard metric size, mm², not smaller than the given area. Null above 300 mm². */
export function metricAtLeast(mm2) {
  return METRIC_SIZES.find((s) => s >= mm2 - 1e-6) ?? null;
}

/** Smallest common AWG gauge number whose area is at least the given mm². Null above 4/0. */
export function awgAtLeast(mm2) {
  return COMMON_AWG.find((g) => awgToMm2(g) >= mm2 - 1e-6) ?? null;
}
