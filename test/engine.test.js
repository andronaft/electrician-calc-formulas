// The expected numbers in app-engine-fixtures.json were printed by the calculation
// engine of the Electrician Calc app itself (26 Nov 2026), so this library and the
// app give the same answers.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as calc from '../src/index.js';

const fx = JSON.parse(readFileSync(new URL('./app-engine-fixtures.json', import.meta.url)));
const close = (a, b, msg) => assert.ok(Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b)), `${msg}: ${a} vs ${b}`);

test('voltage drop, longest run and cable loss match the app', () => {
  assert.equal(fx.voltageDrop.length, 240);
  for (const c of fx.voltageDrop) {
    const run = { standard: c.iec ? 'iec' : 'nec', supply: c.supply, conductor: c.conductor, area: c.area, amps: c.amps, volts: c.volts, pf: c.pf };
    const d = calc.voltageDrop({ ...run, length: c.length, parallel: c.parallel });
    const id = JSON.stringify(run);
    close(d.volts, c.dropVolts, `volts ${id}`);
    close(d.percent, c.percent, `percent ${id}`);
    close(d.endVoltage, c.endVoltage, `end ${id}`);
    close(calc.maxLength({ ...run, maxPercent: 3 }), c.maxLength3, `max length ${id}`);
    close(calc.cableLoss({ ...run, length: c.length, parallel: c.parallel }), c.loss, `loss ${id}`);
  }
});

test('power and current match the app', () => {
  for (const c of fx.power) {
    close(calc.currentFromPower(c), c.amps, 'amps');
    close(calc.powerFromCurrent({ ...c, amps: 16 }), c.back, 'watts');
  }
});

test("Ohm's law from any two values", () => {
  const inputs = [{ volts: 12, amps: 2 }, { volts: 230, ohms: 46 }, { volts: 120, watts: 1800 }, { amps: 5, ohms: 8 }, { amps: 10, watts: 2400 }, { ohms: 10, watts: 1000 }];
  inputs.forEach((input, i) => {
    const r = calc.ohmsLaw(input);
    [r.volts, r.amps, r.ohms, r.watts].forEach((v, j) => close(v, fx.ohm[i][j], `case ${i}`));
  });
  assert.equal(calc.ohmsLaw({ volts: 12 }), null);
  assert.equal(calc.ohmsLaw({ volts: 12, amps: 2, ohms: 6 }), null);
});

test('AWG to mm² matches the app', () => {
  for (const [g, v] of Object.entries(fx.awg)) {
    close(calc.awgToMm2(Number(g)), v.mm2, `awg ${g}`);
    close(calc.awgDiameterMm(Number(g)), v.dia, `dia ${g}`);
    assert.equal(calc.awgLabel(Number(g)).replace('1/0', '0').replace('2/0', '00').replace('3/0', '000').replace('4/0', '0000'), v.label);
    assert.equal(calc.metricAtLeast(v.mm2), v.metricAtLeast);
  }
  for (const [mm2, g] of Object.entries(fx.awgAtLeast)) assert.equal(calc.awgAtLeast(Number(mm2)), g);
  assert.deepEqual([...calc.METRIC_SIZES], fx.iecAllSizes);
});

test('sizes written as text', () => {
  close(calc.areaOf('12'), calc.awgToMm2(12), '12');
  close(calc.areaOf('12 AWG'), calc.awgToMm2(12), '12 AWG');
  close(calc.areaOf('1/0'), calc.awgToMm2(0), '1/0');
  close(calc.areaOf('0000'), calc.awgToMm2(-3), '0000');
  close(calc.areaOf('250 kcmil'), calc.kcmilToMm2(250), '250 kcmil');
  close(calc.areaOf('2.5 mm²'), 2.5, 'mm²');
  assert.equal(calc.areaOf(4), 4);
  assert.throws(() => calc.areaOf('thick'), RangeError);
  // The formula areas agree with the circular-mil areas the app uses for NEC sizes within 0.3 %.
  for (const [size, mm2] of Object.entries(fx.necMm2)) {
    assert.ok(Math.abs(calc.areaOf(size) / mm2 - 1) < 0.003, `${size}: ${calc.areaOf(size)} vs ${mm2}`);
  }
});

test('smallest size for a drop limit', () => {
  const nec = calc.smallestSizeForDrop({ standard: 'nec', length: calc.feet(100), amps: 16, volts: 120, maxPercent: 3 });
  assert.equal(nec.size, '8');
  const iec = calc.smallestSizeForDrop({ standard: 'iec', length: 30, amps: 16, volts: 230, maxPercent: 3 });
  assert.equal(iec.size, 4);
  assert.equal(calc.smallestSizeForDrop({ standard: 'iec', length: 5000, amps: 400, volts: 230, maxPercent: 1 }), null);
});

test('bad input is refused, not guessed', () => {
  assert.throws(() => calc.voltageDrop({ area: 0, length: 10, amps: 16, volts: 230 }), RangeError);
  assert.throws(() => calc.voltageDrop({ area: 2.5, length: 10, amps: 16, volts: 230, conductor: 'gold' }), RangeError);
  assert.throws(() => calc.voltageDrop({ area: 2.5, length: 10, amps: 16, volts: 230, supply: 'two' }), RangeError);
});
