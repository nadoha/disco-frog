// 디스코 개구리에서 쓰는 pixelfx 이펙트 묶음 (MIT, patch-gg/pixelfx)
import { createFrame, clearFrame, createFx, composite, PAL } from "../../pixelfx/src/core/index.js";
import * as collectBurst from "../../pixelfx/src/fx/pickups/collect-burst.js";
import * as critHit from "../../pixelfx/src/fx/impacts/crit-hit.js";
import * as plasma from "../../pixelfx/src/fx/explosions/plasma-explosion.js";
import * as manaBurst from "../../pixelfx/src/fx/arcane/mana-burst.js";
import * as firework from "../../pixelfx/src/fx/explosions/firework-burst.js";
import * as combo from "../../pixelfx/src/fx/ui/combo-counter.js";
import * as sunburst from "../../pixelfx/src/fx/holy/sunburst.js";
import * as confetti from "../../pixelfx/src/fx/ui/confetti.js";
import * as poof from "../../pixelfx/src/fx/spawn/poof.js";
window.PFX = {
  createFrame, clearFrame, createFx, composite, PAL,
  fx: { collectBurst, critHit, plasma, manaBurst, firework, combo, sunburst, confetti, poof }
};
