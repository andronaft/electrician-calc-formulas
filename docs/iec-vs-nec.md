# IEC vs NEC: the same circuit, two rulebooks

**Short answer:** The physics is the same. What changes is the units (mm² and metres against AWG and feet), the supply voltage (230 V against 120 V), the tables that say how many amps a wire may carry, and where the voltage drop limit is written.

## Side by side

| | IEC 60364 | NEC (NFPA 70) |
| --- | --- | --- |
| Wire sizes | mm²: 1.5, 2.5, 4, 6, 10… | AWG and kcmil: 14, 12, 10, 8, 6… |
| Length | metres | feet |
| Usual voltages | 230 V single phase, 400 V three phase | 120 / 240 V single phase, 208 or 480 V three phase |
| How many amps a wire carries | IEC 60364-5-52 Annex B, by installation method, with temperature and grouping factors | NEC 310.16, by insulation temperature, with 75 °C terminations |
| Breaker against wire | Ib ≤ In ≤ Iz | NEC 240.4, with small-conductor limits in 240.4(D) |
| Continuous loads | covered by the design current | sized at 125 % (the "80 % rule") |
| Voltage drop limit | Table G.52.1: 3 % lighting, 5 % other uses | informational note to 210.19: 3 % branch, 5 % total; a recommendation |
| Grounding conductor | Table 54.2 or the adiabatic equation | Table 250.122 |

## One job, both ways

A 16 A load 30 m (98 ft) from the panel, copper.

| | Wire | Supply | Drop |
| --- | --- | --- | --- |
| IEC | 2.5 mm² | 230 V | 8.64 V, **3.76 %** |
| NEC | 12 AWG (3.31 mm²) | 120 V | 6.25 V, **5.21 %** |
| NEC | 12 AWG (3.31 mm²) | 240 V | 6.25 V, **2.61 %** |

The 12 AWG wire is thicker and loses fewer volts, yet at 120 V its percent drop is the worst of the three. Low supply voltage is why long 120 V runs in the US need upsizing so often.

## The small print that differs

- **Resistivity.** IEC Annex G fixes copper at 0.0225 Ω·mm²/m for the drop calculation. US practice uses K = 12.9 Ω·cmil/ft, about 0.0215. The same wire comes out about 4 % better on paper under the US convention.
- **Sizes do not line up.** 2.5 mm² sits between 14 and 12 AWG. See [AWG to mm²](answers/awg-to-mm2.md).
- **Which edition applies** depends on the country, and in the US on the state.

## In the app

Electrician Calc picks the standard from the country of the phone and switches with one tap. Every result names the table or section it used, so the inspector can follow it.

**Electrician Calc** does this with the full ampacity tables, a PASS / FAIL verdict and a PDF for the job: [Google Play](https://play.google.com/store/apps/details?id=com.andrii.electriccalc) · [App Store](https://apps.apple.com/app/id6830185126) · [free web calculators](https://zhukovskyi.space/calculators/electrical/). Wire size and voltage drop are free in the app, with no ads and no account.

*A design aid, not a substitute for the code that applies where you work. Checked 26 Nov 2026 against NFPA 70 (NEC) 2023 and IEC 60364-5-52:2009 as cited in the app.*
