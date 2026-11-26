# What is the voltage drop formula?

**Short answer:** ΔU = b × I × L × (ρ / S × cos φ + λ × sin φ), where b is 2 for DC and single phase or √3 for three phase, L is the one-way length, S is the wire area and ρ is the resistivity of the hot wire. For a purely resistive load it shortens to ΔU = 2 × I × L × ρ / S.

## Every letter

| Symbol | Meaning | Value |
| --- | --- | --- |
| b | circuit factor | 2 for DC and single phase (out and back), √3 for three phase |
| I | load current, A | |
| L | one-way length, m | |
| S | cross-section of one conductor, mm² | |
| ρ | resistivity in normal service, Ω·mm²/m | copper 0.0225, aluminium 0.036 (IEC 60364-5-52 Annex G) |
| cos φ | power factor | 1 for heaters, about 0.8 to 0.9 for motors |
| λ | reactance per metre | 0.00008 Ω/m (0.08 mΩ/m) |

Percent drop = ΔU / supply voltage × 100.

## Worked example

16 A, 30 m, 2.5 mm² copper, 230 V, resistive load:

ΔU = 2 × 16 × 30 × 0.0225 / 2.5 = **8.64 V**, which is 8.64 / 230 = **3.76 %**.

## The American version

In the US the same idea is usually written with K and circular mils:

VD = 2 × K × I × L / cmil, with K = 12.9 for copper and 21.2 for aluminium, L in feet.

This library uses 1.25 × the 20 °C resistivity for NEC work (copper 0.02155 Ω·mm²/m). That gives the same result as K = 12.9 within 0.5 %.

## Why the resistivity is not the textbook 0.0172

0.0172 Ω·mm²/m is copper at 20 °C. A loaded wire runs hot, and hot copper resists more. Using the cold value makes the drop look about 20 to 25 % smaller than it will be.

## Three phase example

32 A, 60 m, 400 V, cos φ 0.85, copper: 6 mm² drops 10.74 V (2.69 %), 10 mm² drops 6.50 V (1.63 %).

## Check it yourself

```js
import { voltageDrop } from './src/index.js'; // from the repository root

voltageDrop({ supply: 'three', area: 6, length: 60, amps: 32, volts: 400, pf: 0.85 });
// { volts: 10.74, percent: 2.69, endVoltage: 389.3 }
```

**Electrician Calc** does this with the full ampacity tables, a PASS / FAIL verdict and a PDF for the job: [Google Play](https://play.google.com/store/apps/details?id=com.andrii.electriccalc) · [App Store](https://apps.apple.com/app/id6830185126) · [free web calculators](https://zhukovskyi.space/calculators/electrical/). Wire size and voltage drop are free in the app, with no ads and no account.

*A design aid, not a substitute for the code that applies where you work. Checked 26 Nov 2026 against NFPA 70 (NEC) 2023 and IEC 60364-5-52:2009 as cited in the app.*
