# How long can a 2.5 mm² cable be at 16 A?

**Short answer:** About **24 m** for a 3 % voltage drop and about **40 m** for 5 %, at 230 V single phase with copper. At 30 m a 2.5 mm² cable drops 3.76 %.

## The numbers

230 V, single phase, copper, 16 A.

| Length (one way) | Drop | Volts at the load |
| --- | --- | --- |
| 20 m | 5.76 V, **2.50 %** | 224.2 V |
| 30 m | 8.64 V, **3.76 %** | 221.4 V |
| 50 m | 14.40 V, **6.26 %** | 215.6 V |

## Longest run by size, 16 A at 230 V

| Cable | 3 % limit | 5 % limit |
| --- | --- | --- |
| 1.5 mm² | 14.4 m | 24.0 m |
| 2.5 mm² | 24.0 m | 39.9 m |
| 4 mm² | 38.3 m | 63.9 m |
| 6 mm² | 57.5 m | 95.8 m |

## Which limit applies

IEC 60364-5-52 Table G.52.1 gives 3 % for lighting and 5 % for other uses on a public supply. National rules can be stricter, so check yours.

## What the lost volts cost

At 30 m and 16 A the 2.5 mm² cable turns about 138 W into heat. A 4 mm² cable would lose about 86 W.

## Check it yourself

```js
import { voltageDrop, maxLength } from './src/index.js'; // from the repository root

voltageDrop({ area: 2.5, length: 30, amps: 16, volts: 230 }); // 8.64 V, 3.76 %
maxLength({ area: 2.5, amps: 16, volts: 230, maxPercent: 3 }); // 24.0 m
```

The cable must also carry 16 A for its installation method and grouping (IEC 60364-5-52 Annex B). That check is in the app.

**Electrician Calc** does this with the full ampacity tables, a PASS / FAIL verdict and a PDF for the job: [Google Play](https://play.google.com/store/apps/details?id=com.andrii.electriccalc) · [App Store](https://apps.apple.com/app/id6830185126) · [free web calculators](https://zhukovskyi.space/calculators/electrical/). Wire size and voltage drop are free in the app, with no ads and no account.

*A design aid, not a substitute for the code that applies where you work. Checked 26 Nov 2026 against NFPA 70 (NEC) 2023 and IEC 60364-5-52:2009 as cited in the app.*
