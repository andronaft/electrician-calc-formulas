# Can I use 14 gauge wire on a 20 amp breaker?

**Short answer:** No. NEC 240.4(D) limits 14 AWG copper to a 15 A breaker. A 20 A breaker needs at least 12 AWG copper, however short the run is.

## Why a voltage drop calculator alone gets this wrong

A short run of 14 AWG has almost no voltage drop, so a drop-only calculator says "fine". Example: 14 AWG, 16 A, 20 ft, 120 V drops about 1.7 %.

But the breaker is there to protect the wire. A 20 A breaker lets 20 A flow all day through a wire that the code only protects at 15 A. That is a failed inspection and a fire risk.

## The rule of thumb for copper (NEC 240.4(D))

| Wire | Largest breaker |
| --- | --- |
| 14 AWG | 15 A |
| 12 AWG | 20 A |
| 10 AWG | 30 A |

## How Electrician Calc handles it

The app checks both things on one screen. A wire that is too small for the breaker shows **FAIL** even when its voltage drop is tiny, and the suggested smallest size always carries the current as well.

This library only does the voltage drop half. The ampacity tables (NEC 310.16, IEC 60364-5-52 Annex B) are in the app and in the code books.

**Electrician Calc** does this with the full ampacity tables, a PASS / FAIL verdict and a PDF for the job: [Google Play](https://play.google.com/store/apps/details?id=com.andrii.electriccalc) · [App Store](https://apps.apple.com/app/id6830185126) · [free web calculators](https://zhukovskyi.space/calculators/electrical/). Wire size and voltage drop are free in the app, with no ads and no account.

*A design aid, not a substitute for the code that applies where you work. Checked 26 Nov 2026 against NFPA 70 (NEC) 2023 and IEC 60364-5-52:2009 as cited in the app.*
