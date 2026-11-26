# How do I convert watts to amps?

**Short answer:** Amps = watts ÷ volts for DC and for resistive single-phase loads. For three phase, amps = watts ÷ (√3 × volts × power factor).

## Formulas

| Supply | Current |
| --- | --- |
| DC | I = P / U |
| Single phase | I = P / (U × cos φ) |
| Three phase (line voltage) | I = P / (√3 × U × cos φ) |

## Examples

| Load | Current |
| --- | --- |
| 1800 W at 120 V | 15.0 A |
| 3500 W at 230 V | 15.2 A |
| 9600 W at 240 V | 40.0 A |
| 11 kW three phase at 400 V, cos φ 1 | 15.9 A |
| 7.5 kW three phase at 400 V, cos φ 0.85 | 12.7 A |

## And amps to watts

A 20 A circuit at 120 V delivers 2400 W. For a load that runs for hours, plan on 80 % of that: 16 A, or 1920 W. A 16 A circuit at 230 V delivers 3680 W.

## Ohm's law, any two values

U = I × R and P = U × I. Give any two of volts, amps, ohms and watts and the other two follow: 230 V across 46 Ω is 5 A and 1150 W.

## Check it yourself

```js
import { currentFromPower, powerFromCurrent, ohmsLaw } from './src/index.js'; // from the repository root

currentFromPower({ watts: 3500, volts: 230 });                              // 15.22
currentFromPower({ supply: 'three', watts: 7500, volts: 400, pf: 0.85 });   // 12.74
powerFromCurrent({ amps: 16, volts: 120 });                                 // 1920
ohmsLaw({ volts: 230, ohms: 46 });  // { volts: 230, amps: 5, ohms: 46, watts: 1150 }
```

**Electrician Calc** does this with the full ampacity tables, a PASS / FAIL verdict and a PDF for the job: [Google Play](https://play.google.com/store/apps/details?id=com.andrii.electriccalc) · [App Store](https://apps.apple.com/app/id6830185126) · [free web calculators](https://zhukovskyi.space/calculators/electrical/). Wire size and voltage drop are free in the app, with no ads and no account.

*A design aid, not a substitute for the code that applies where you work. Checked 26 Nov 2026 against NFPA 70 (NEC) 2023 and IEC 60364-5-52:2009 as cited in the app.*
