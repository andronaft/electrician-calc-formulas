# AWG to mm² table

From the ASTM B258 formula: d = 0.127 mm × 92^((36 − AWG) / 39), area = π/4 × d².
"Next metric size" is the smallest standard metric size with at least the same copper area; it is not an ampacity equivalent.

| AWG | Diameter, mm | Area, mm² | Area, cmil | Next metric size, mm² |
| --- | --- | --- | --- | --- |
| 24 | 0.511 | 0.205 | 404 | 0.5 |
| 22 | 0.644 | 0.326 | 642 | 0.5 |
| 20 | 0.812 | 0.518 | 1022 | 0.75 |
| 18 | 1.024 | 0.823 | 1624 | 1 |
| 16 | 1.291 | 1.309 | 2583 | 1.5 |
| 14 | 1.628 | 2.081 | 4107 | 2.5 |
| 12 | 2.053 | 3.309 | 6530 | 4 |
| 10 | 2.588 | 5.261 | 10383 | 6 |
| 8 | 3.264 | 8.366 | 16510 | 10 |
| 6 | 4.115 | 13.302 | 26251 | 16 |
| 4 | 5.189 | 21.151 | 41741 | 25 |
| 3 | 5.827 | 26.670 | 52635 | 35 |
| 2 | 6.544 | 33.631 | 66371 | 35 |
| 1 | 7.348 | 42.408 | 83693 | 50 |
| 1/0 | 8.251 | 53.475 | 105535 | 70 |
| 2/0 | 9.266 | 67.431 | 133077 | 70 |
| 3/0 | 10.405 | 85.029 | 167806 | 95 |
| 4/0 | 11.684 | 107.219 | 211600 | 120 |

Also as [CSV](awg-to-mm2.csv) and [JSON](awg-to-mm2.json). Try any size in the [AWG to mm² converter](https://zhukovskyi.space/calculators/electrical/awg-to-mm2.html).
