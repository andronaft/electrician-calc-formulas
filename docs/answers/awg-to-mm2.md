# How do I convert AWG to mm²?

**Short answer:** 14 AWG is 2.08 mm², 12 AWG is 3.31 mm², 10 AWG is 5.26 mm². The formula is diameter = 0.127 mm × 92^((36 − AWG) / 39), then area = π/4 × diameter².

## Common sizes

| AWG | Area, mm² | Smallest metric size with at least this much copper |
| --- | --- | --- |
| 18 | 0.823 | 1 mm² |
| 16 | 1.309 | 1.5 mm² |
| 14 | 2.081 | 2.5 mm² |
| 12 | 3.309 | 4 mm² |
| 10 | 5.261 | 6 mm² |
| 8 | 8.366 | 10 mm² |
| 6 | 13.302 | 16 mm² |
| 4 | 21.151 | 25 mm² |
| 2 | 33.631 | 35 mm² |
| 1/0 | 53.475 | 70 mm² |
| 4/0 | 107.219 | 120 mm² |

The full table from 24 AWG to 4/0 is in [data/awg-to-mm2.md](../../data/awg-to-mm2.md), also as [CSV](../../data/awg-to-mm2.csv) and [JSON](../../data/awg-to-mm2.json).

## And mm² to AWG

| Metric | Smallest AWG with at least this much copper |
| --- | --- |
| 1.5 mm² | 14 AWG |
| 2.5 mm² | 12 AWG |
| 4 mm² | 10 AWG |
| 6 mm² | 8 AWG |
| 10 mm² | 6 AWG |
| 16 mm² | 4 AWG |
| 25 mm² | 3 AWG |
| 35 mm² | 1 AWG |

## Two things people get wrong

- **The sizes never match exactly.** 2.5 mm² sits between 14 AWG (2.08) and 12 AWG (3.31). Going the safe way means rounding up.
- **Equal area is not equal rating.** How many amps a wire may carry comes from the code tables of the country you work in (NEC 310.16 or IEC 60364-5-52), not from the area alone.

Above 4/0 the sizes are in kcmil: 1 kcmil = 0.5067 mm², so 250 kcmil is 126.7 mm².

## Check it yourself

```js
import { awgToMm2, areaOf, awgAtLeast, awgLabel, metricAtLeast } from './src/index.js'; // from the repository root

awgToMm2(12);                 // 3.309
areaOf('1/0');                // 53.475
areaOf('250 kcmil');          // 126.68
awgLabel(awgAtLeast(2.5));    // '12 AWG'
metricAtLeast(awgToMm2(12));  // 4
```

Try any size in the [AWG to mm² converter](https://zhukovskyi.space/calculators/electrical/awg-to-mm2.html).

**Electrician Calc** does this with the full ampacity tables, a PASS / FAIL verdict and a PDF for the job: [Google Play](https://play.google.com/store/apps/details?id=com.andrii.electriccalc) · [App Store](https://apps.apple.com/app/id6830185126) · [free web calculators](https://zhukovskyi.space/calculators/electrical/). Wire size and voltage drop are free in the app, with no ads and no account.

*A design aid, not a substitute for the code that applies where you work. Checked 26 Nov 2026 against NFPA 70 (NEC) 2023 and IEC 60364-5-52:2009 as cited in the app.*
