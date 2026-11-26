# How we check the numbers

**Short answer:** Every expected value in this library's tests was printed by the calculation engine of the Electrician Calc app itself. If the library and the app ever disagree, the tests fail.

## The chain

1. **The code book.** Each formula and constant in the app names the section or table it comes from, for example IEC 60364-5-52 Annex G for voltage drop.
2. **The app engine.** The maths is separate from the screens, so it is unit-tested directly. Table values are spot-checked against the book in the app's tests.
3. **This library.** [`test/app-engine-fixtures.json`](../test/app-engine-fixtures.json) holds 240 voltage drop cases (IEC and NEC, DC, single and three phase, copper and aluminium, with and without power factor, single and parallel runs) plus power, Ohm's law and AWG cases, all computed by the app engine on 26 Nov 2026. `npm test` compares every one.
4. **The worked answers.** Every number in [docs/answers](answers) is printed by `npm run examples`. Nothing is typed by hand from memory.

## What is not here, and why

The ampacity tables (NEC 310.16, IEC 60364-5-52 Annex B) and conduit tables are not in this repository. They belong to the standards bodies, and a wire size taken from a copied table without its conditions is how mistakes happen. The app applies them with their correction factors; here we link to the section instead.

## Known limits

- Reactance is a fixed 0.08 mΩ/m, as in IEC Annex G. Large single-core cables laid apart have more.
- Resistivity is a fixed service value, not a function of the actual conductor temperature.
- AWG areas come from the ASTM B258 formula. The circular-mil areas in NEC Chapter 9 Table 8 differ by up to 0.3 %.

Found a number that looks wrong? [Open an issue](../../../issues) with the inputs. It is the fastest way to get it fixed in the app too.
