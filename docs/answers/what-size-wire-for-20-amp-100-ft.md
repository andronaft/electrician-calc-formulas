# What size wire for a 20 amp circuit 100 feet long?

**Short answer:** 12 AWG copper is the smallest wire allowed on a 20 A breaker, but at 100 ft and 120 V it drops too much voltage. Use **10 AWG** for about 3.3 % drop, or **8 AWG** to stay under 3 %, with a 16 A load.

## The numbers

120 V, single phase, copper, 100 ft one way.

| Wire | Drop at 16 A | Drop at 20 A | Volts at the load (16 A) |
| --- | --- | --- | --- |
| 12 AWG | 6.35 V, **5.29 %** | 7.94 V, 6.62 % | 113.6 V |
| 10 AWG | 4.00 V, **3.33 %** | 4.99 V, 4.16 % | 116.0 V |
| 8 AWG | 2.51 V, **2.09 %** | 3.14 V, 2.62 % | 117.5 V |

16 A is 80 % of 20 A: the most a 20 A breaker should carry as a continuous load.

## Why two checks

1. **The wire must carry the current.** NEC 240.4(D) limits 12 AWG copper to a 20 A breaker and 14 AWG to 15 A. So 12 AWG is the floor.
2. **The voltage must arrive.** An informational note to NEC 210.19 recommends no more than 3 % drop on a branch circuit and 5 % for feeder and branch together. It is a recommendation, not a rule, but motors and electronics notice.

## How far each size goes

With a 16 A load at 120 V and a 3 % limit: 12 AWG reaches about **57 ft**, 10 AWG about **90 ft**. Past that, go up a size.

At 240 V the same wire and current drop half the percentage, so 12 AWG at 16 A and 100 ft is about 2.6 %.

## Check it yourself

```js
import { voltageDrop, areaOf, feet } from './src/index.js'; // from the repository root

voltageDrop({ standard: 'nec', area: areaOf('10 AWG'), length: feet(100), amps: 16, volts: 120 });
// { volts: 4.00, percent: 3.33, endVoltage: 116.0 }
```

**Electrician Calc** does this with the full ampacity tables, a PASS / FAIL verdict and a PDF for the job: [Google Play](https://play.google.com/store/apps/details?id=com.andrii.electriccalc) · [App Store](https://apps.apple.com/app/id6830185126) · [free web calculators](https://zhukovskyi.space/calculators/electrical/). Wire size and voltage drop are free in the app, with no ads and no account.

*A design aid, not a substitute for the code that applies where you work. Checked 26 Nov 2026 against NFPA 70 (NEC) 2023 and IEC 60364-5-52:2009 as cited in the app.*
