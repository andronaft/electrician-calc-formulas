# Electrician calculator formulas: voltage drop, wire size, AWG to mm²

The open maths behind the **Electrician Calc** app: voltage drop, the smallest wire for a drop limit, power and current, Ohm's law and AWG ↔ mm², as small tested JavaScript functions. IEC 60364 and NEC conventions. No dependencies.

Every number is checked against the app's own calculation engine, and every worked answer below can be reproduced with one command.

**Get the app:** [Google Play](https://play.google.com/store/apps/details?id=com.andrii.electriccalc) · [App Store](https://apps.apple.com/app/id6830185126) · [free web calculators](https://zhukovskyi.space/calculators/electrical/)
Wire size, voltage drop and conduit fill are free in the app. No ads, no account, works offline.

[Українською](README.uk.md)

## Quick answers

| Question | Answer |
| --- | --- |
| [What size wire for a 20 A circuit 100 ft long?](docs/answers/what-size-wire-for-20-amp-100-ft.md) | 10 AWG copper for about 3.3 % drop, 8 AWG to stay under 3 % |
| [Can I use 14 gauge wire on a 20 A breaker?](docs/answers/why-14-awg-on-a-20-amp-breaker-fails.md) | No: NEC 240.4(D) limits 14 AWG copper to 15 A |
| [How long can a 2.5 mm² cable be at 16 A?](docs/answers/voltage-drop-2-5-mm2-16-a.md) | About 24 m for 3 %, 40 m for 5 %, at 230 V |
| [How do I convert AWG to mm²?](docs/answers/awg-to-mm2.md) | 12 AWG = 3.31 mm²; table and formula inside |
| [What is the voltage drop formula?](docs/answers/voltage-drop-formula.md) | ΔU = b × I × L × (ρ / S × cos φ + λ × sin φ) |
| [What size wire for 12 V DC at 10 A?](docs/answers/12v-dc-wire-size.md) | 6 mm² for 3.1 % on a 5 m run, 10 mm² for under 3 % |
| [How do I convert watts to amps?](docs/answers/watts-to-amps.md) | I = P / U; three phase: I = P / (√3 × U × cos φ) |
| [What is the difference between IEC and NEC sizing?](docs/iec-vs-nec.md) | Same physics, different units, voltages and tables |

More: [questions and answers](docs/faq.md) · [what the app calculates](docs/calculators.md) · [how we check the numbers](docs/how-we-check-the-numbers.md)

## Use the code

```bash
git clone https://github.com/andronaft/electrician-calc-formulas.git
cd electrician-calc-formulas
npm test
```

```js
import { voltageDrop, smallestSizeForDrop, maxLength, areaOf, feet, toFeet } from './src/index.js';

// 16 A on 100 ft of 12 AWG copper at 120 V
voltageDrop({ standard: 'nec', area: areaOf('12 AWG'), length: feet(100), amps: 16, volts: 120 });
// → { volts: 6.35, percent: 5.29, endVoltage: 113.65 }

// The smallest AWG that keeps it within 3 %
smallestSizeForDrop({ standard: 'nec', length: feet(100), amps: 16, volts: 120, maxPercent: 3 }).size;
// → '8'

// How far can 2.5 mm² go at 16 A, 230 V, 3 %?
maxLength({ area: 2.5, amps: 16, volts: 230, maxPercent: 3 });
// → 24.0 (metres)
```

Inside the library lengths are metres one way and areas are mm². `feet()` and `areaOf()` convert from feet, AWG and kcmil.

## Functions

| Function | Returns |
| --- | --- |
| `voltageDrop({ standard, supply, conductor, area, length, amps, volts, pf, parallel })` | `{ volts, percent, endVoltage }` |
| `smallestSizeForDrop({ ...run, maxPercent, sizes })` | the first size within the limit, or `null` |
| `maxLength({ ...run, maxPercent })` | longest one-way run, m |
| `cableLoss({ ...run })` | watts lost as heat in the conductors |
| `currentFromPower({ supply, watts, volts, pf })` | amps |
| `powerFromCurrent({ supply, amps, volts, pf })` | watts |
| `ohmsLaw({ volts, amps, ohms, watts })` | all four from any two |
| `awgToMm2(gauge)`, `awgDiameterMm(gauge)`, `kcmilToMm2(kcmil)` | conversions (1/0…4/0 are gauges 0…−3) |
| `areaOf(size)` | mm² from `2.5`, `'12 AWG'`, `'1/0'`, `'250 kcmil'` |
| `metricAtLeast(mm2)`, `awgAtLeast(mm2)` | the next standard size up |

`standard` is `'iec'` (default) or `'nec'`; `supply` is `'dc'`, `'single'` (default) or `'three'`; `conductor` is `'copper'` (default) or `'aluminium'`.

## The formula

```
ΔU = b · I · L · (ρ / S · cos φ + λ · sin φ)        percent = ΔU / U · 100
```

b = 2 for DC and single phase, √3 for three phase. ρ is the resistivity in normal service: 0.0225 Ω·mm²/m for copper and 0.036 for aluminium (IEC 60364-5-52 Annex G), or 1.25 × the 20 °C value for NEC work, which matches K = 12.9 Ω·cmil/ft within 0.5 %. λ = 0.08 mΩ/m. [Explained step by step](docs/answers/voltage-drop-formula.md).

## Data

- [AWG to mm² table](data/awg-to-mm2.md) ([CSV](data/awg-to-mm2.csv), [JSON](data/awg-to-mm2.json))
- [Resistivity values](data/resistivity.json)
- [Standard metric sizes](data/metric-sizes.json)

## What is not here

Voltage drop is half of sizing a wire. The other half, how many amps the wire may carry, comes from the code tables (NEC 310.16, IEC 60364-5-52 Annex B) with their correction factors. Those are in the app and in the code books, not in this repository. [Why a drop-only check is not enough](docs/answers/why-14-awg-on-a-20-amp-breaker-fails.md).

## Found a wrong number?

[Open an issue](../../issues) with the inputs you used. Questions and ideas for calculators are welcome there too.

## Licence

Code: MIT. Texts and data: CC BY 4.0, credit "Electrician Calc by Dre Dev" with a link to this repository. See [LICENSE](LICENSE).

Calculations are a design aid. Always check the final design against the regulations that apply where you work. NEC® and NFPA 70® are registered trademarks of the National Fire Protection Association. Electrician Calc is not affiliated with or endorsed by NFPA.
