// Prints the numbers used in docs/answers. Run: npm run examples
import * as c from '../src/index.js';
const f = (n, d = 2) => n.toFixed(d);
const line = (label, d) => console.log(`${label}: ${f(d.volts)} V, ${f(d.percent)} %, ${f(d.endVoltage, 1)} V at the load`);

console.log('# 20 A circuit, 100 ft, 120 V, copper (load 16 A = 80 % of 20 A)');
for (const s of ['12', '10', '8']) line(`${s} AWG at 16 A`, c.voltageDrop({ standard: 'nec', area: c.areaOf(s), length: c.feet(100), amps: 16, volts: 120 }));
for (const s of ['12', '10', '8']) line(`${s} AWG at 20 A`, c.voltageDrop({ standard: 'nec', area: c.areaOf(s), length: c.feet(100), amps: 20, volts: 120 }));
for (const s of ['12', '10']) console.log(`${s} AWG, 16 A, 3 %: up to ${f(c.toFeet(c.maxLength({ standard: 'nec', area: c.areaOf(s), amps: 16, volts: 120, maxPercent: 3 })), 0)} ft`);

console.log('\n# 2.5 mm², 16 A, 230 V, copper');
for (const L of [20, 30, 50]) line(`${L} m`, c.voltageDrop({ area: 2.5, length: L, amps: 16, volts: 230 }));
for (const a of [1.5, 2.5, 4, 6]) console.log(`${a} mm², 16 A, 3 %: up to ${f(c.maxLength({ area: a, amps: 16, volts: 230, maxPercent: 3 }), 1)} m; 5 %: ${f(c.maxLength({ area: a, amps: 16, volts: 230, maxPercent: 5 }), 1)} m`);
console.log('loss at 30 m:', f(c.cableLoss({ area: 2.5, length: 30, amps: 16 }), 1), 'W');

console.log('\n# Same job two ways: 16 A, 30 m (98.4 ft), copper');
line('IEC 2.5 mm² at 230 V', c.voltageDrop({ area: 2.5, length: 30, amps: 16, volts: 230 }));
line('NEC 12 AWG at 120 V', c.voltageDrop({ standard: 'nec', area: c.areaOf('12'), length: 30, amps: 16, volts: 120 }));
line('NEC 12 AWG at 240 V', c.voltageDrop({ standard: 'nec', area: c.areaOf('12'), length: 30, amps: 16, volts: 240 }));
line('2.5 mm² with NEC resistivity at 230 V', c.voltageDrop({ standard: 'nec', area: 2.5, length: 30, amps: 16, volts: 230 }));

console.log('\n# 12 V DC, 10 A, 5 m one way');
for (const a of [1.5, 2.5, 4, 6]) line(`${a} mm²`, c.voltageDrop({ supply: 'dc', area: a, length: 5, amps: 10, volts: 12 }));
console.log('smallest for 3 %:', c.smallestSizeForDrop({ supply: 'dc', length: 5, amps: 10, volts: 12, maxPercent: 3 }).size, 'mm²');

console.log('\n# Three phase: 32 A, 400 V, 60 m, cos φ 0.85, copper');
for (const a of [6, 10]) line(`${a} mm²`, c.voltageDrop({ supply: 'three', area: a, length: 60, amps: 32, volts: 400, pf: 0.85 }));


console.log('\n# Power and current');
console.log('3500 W at 230 V:', f(c.currentFromPower({ watts: 3500, volts: 230 })), 'A');
console.log('1800 W at 120 V:', f(c.currentFromPower({ watts: 1800, volts: 120 })), 'A');
console.log('9600 W at 240 V:', f(c.currentFromPower({ watts: 9600, volts: 240 })), 'A');
console.log('11 kW 3-phase 400 V pf 1:', f(c.currentFromPower({ supply: 'three', watts: 11000, volts: 400 })), 'A');
console.log('7.5 kW 3-phase 400 V pf 0.85:', f(c.currentFromPower({ supply: 'three', watts: 7500, volts: 400, pf: 0.85 })), 'A');
console.log('20 A at 120 V:', f(c.powerFromCurrent({ amps: 20, volts: 120 }), 0), 'W; 80 %:', f(c.powerFromCurrent({ amps: 16, volts: 120 }), 0), 'W');
console.log('16 A at 230 V:', f(c.powerFromCurrent({ amps: 16, volts: 230 }), 0), 'W');
console.log('ohm 230 V 46 Ω:', c.ohmsLaw({ volts: 230, ohms: 46 }));

console.log('\n# AWG and mm²');
for (const g of c.COMMON_AWG) console.log(`${c.awgLabel(g)}: ${f(c.awgToMm2(g), 3)} mm², Ø ${f(c.awgDiameterMm(g), 3)} mm, next metric ${c.metricAtLeast(c.awgToMm2(g))}`);
for (const m of [1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95]) console.log(`${m} mm² → at least ${c.awgLabel(c.awgAtLeast(m))}`);
