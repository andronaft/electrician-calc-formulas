// Writes the reference files in data/ from the formulas in src/. Run: npm run data
import { writeFileSync } from 'node:fs';
import * as c from '../src/index.js';

const rows = c.COMMON_AWG.map((g) => {
  const mm2 = c.awgToMm2(g);
  return {
    awg: c.awgName(g),
    diameter_mm: Number(c.awgDiameterMm(g).toFixed(3)),
    area_mm2: Number(mm2.toFixed(3)),
    area_cmil: Math.round(c.mm2ToCmil(mm2)),
    next_metric_mm2: c.metricAtLeast(mm2),
  };
});
const out = (name, text) => writeFileSync(new URL(`../data/${name}`, import.meta.url), text);

out('awg-to-mm2.json', JSON.stringify({ source: 'ASTM B258 formula: d = 0.127 mm × 92^((36 − AWG) / 39), area = π/4 × d²', note: 'next_metric_mm2 is the smallest standard metric size with at least the same copper area. It is not an ampacity equivalent.', sizes: rows }, null, 2) + '\n');
out('awg-to-mm2.csv', 'awg,diameter_mm,area_mm2,area_cmil,next_metric_mm2\n' + rows.map((r) => `${r.awg},${r.diameter_mm},${r.area_mm2},${r.area_cmil},${r.next_metric_mm2}`).join('\n') + '\n');
out('awg-to-mm2.md', '# AWG to mm² table\n\nFrom the ASTM B258 formula: d = 0.127 mm × 92^((36 − AWG) / 39), area = π/4 × d².\n"Next metric size" is the smallest standard metric size with at least the same copper area; it is not an ampacity equivalent.\n\n| AWG | Diameter, mm | Area, mm² | Area, cmil | Next metric size, mm² |\n| --- | --- | --- | --- | --- |\n' + rows.map((r) => `| ${r.awg} | ${r.diameter_mm.toFixed(3)} | ${r.area_mm2.toFixed(3)} | ${r.area_cmil} | ${r.next_metric_mm2} |`).join('\n') + '\n\nAlso as [CSV](awg-to-mm2.csv) and [JSON](awg-to-mm2.json). Try any size in the [AWG to mm² converter](https://zhukovskyi.space/calculators/electrical/awg-to-mm2.html).\n');
out('resistivity.json', JSON.stringify({
  unit: 'Ω·mm²/m',
  copper: { at_20C: 0.017241, iec_normal_service: 0.0225, nec_voltage_drop: Number((0.017241 * 1.25).toFixed(6)) },
  aluminium: { at_20C: 0.028264, iec_normal_service: 0.036, nec_voltage_drop: Number((0.028264 * 1.25).toFixed(6)) },
  reactance_ohm_per_m: c.REACTANCE_PER_METRE,
  sources: ['IEC 60364-5-52 Annex G (normal service values, reactance 0.08 mΩ/m)', '1.25 × ρ20 for NEC work, within 0.5 % of the usual K = 12.9 Ω·cmil/ft for copper'],
}, null, 2) + '\n');
out('metric-sizes.json', JSON.stringify({ unit: 'mm²', sizes: c.METRIC_SIZES }, null, 2) + '\n');
console.log('data/ written');
