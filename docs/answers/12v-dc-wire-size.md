# What size wire for 12 V DC at 10 amps?

**Short answer:** For a 5 m run (one way) at 10 A, 6 mm² copper drops 3.1 % and 10 mm² keeps it under 3 %. Low voltage needs thick wire: the same lost volt is a much bigger share of 12 V than of 230 V.

## The numbers

12 V DC, 10 A, 5 m one way, copper.

| Wire | Drop | Volts at the load |
| --- | --- | --- |
| 1.5 mm² | 1.50 V, **12.5 %** | 10.5 V |
| 2.5 mm² | 0.90 V, **7.5 %** | 11.1 V |
| 4 mm² | 0.56 V, **4.7 %** | 11.4 V |
| 6 mm² | 0.38 V, **3.1 %** | 11.6 V |

## Why DC runs surprise people

- The current flows out and back, so the wire length counts twice.
- Losing 0.9 V on a 230 V circuit is 0.4 %. On 12 V it is 7.5 %, enough for LED strips to dim and for inverters to cut out.
- Doubling the voltage (24 V instead of 12 V) halves the current for the same power and cuts the percent drop to a quarter.

## Check it yourself

```js
import { voltageDrop, smallestSizeForDrop } from './src/index.js'; // from the repository root

voltageDrop({ supply: 'dc', area: 4, length: 5, amps: 10, volts: 12 }); // 0.56 V, 4.69 %
smallestSizeForDrop({ supply: 'dc', length: 5, amps: 10, volts: 12, maxPercent: 3 }).size; // 10
```

The wire must also carry the current and be protected by a fuse sized for it.

**Electrician Calc** does this with the full ampacity tables, a PASS / FAIL verdict and a PDF for the job: [Google Play](https://play.google.com/store/apps/details?id=com.andrii.electriccalc) · [App Store](https://apps.apple.com/app/id6830185126) · [free web calculators](https://zhukovskyi.space/calculators/electrical/). Wire size and voltage drop are free in the app, with no ads and no account.

*A design aid, not a substitute for the code that applies where you work. Checked 26 Nov 2026 against NFPA 70 (NEC) 2023 and IEC 60364-5-52:2009 as cited in the app.*
