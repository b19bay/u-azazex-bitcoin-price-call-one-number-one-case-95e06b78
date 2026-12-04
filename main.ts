// Bitcoin Price Call: One Number, One Case — make.fun entry
// Writes one BTC/USD price forecast to /output/entry.txt.
// Node 22 stdlib only. No network, no clock, no randomness:
// two runs produce byte-identical output.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// One number, one case: $53,600 at 21:00 WIB (14:00 UTC) on 5 December 2026.
// Grounded live 4 Dec ~10:25 WIB (CoinGecko + Dec 4 news): BTC $52,178
// (-12.1%/24h) after a 14% washout to $50,861 on the NSA quantum warning;
// fear at 13; support $51,000-$52,000, resistance $55,100; 7-day range
// $51,289-$61,701. The call is a bounce off the $51,000 zone, capped
// below resistance — not a return to the $59,000 breakdown level.
const forecast =
  "Bitcoin is $53,600 at 21:00 WIB (14:00 UTC) on 5 December. A 14% washout to $50,861 on the NSA quantum warning drove fear to 13, so dip buyers defend $51,000 and lift it toward the $55,100 resistance. Wrong if $51,000 breaks; then $46,000 opens.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), forecast + "\n", "utf8");
chmodSync(join(outputDir, "entry.txt"), 0o644);
console.log(`wrote entry.txt (${forecast.length} chars)`);
