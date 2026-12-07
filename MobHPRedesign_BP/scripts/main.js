import { world, system } from "@minecraft/server";

// HP redesign rules: multiplier applied to each mob family at spawn.
// multiplier = fixed HP multiplier applied to the mob's base max health.
// extra = flat health added after the multiplier.
const HP_RULES = {
  monster:   { multiplier: 2.0, extra: 0 },
  zombie:    { multiplier: 2.5, extra: 10 },
  skeleton:  { multiplier: 1.5, extra: 0 },
  spider:    { multiplier: 1.5, extra: 0 },
  creeper:   { multiplier: 2.0, extra: 0 },
  hostile:   { multiplier: 2.0, extra: 0 },
  animal:    { multiplier: 1.0, extra: 0 },
  passive:   { multiplier: 1.0, extra: 0 },
  boss:      { multiplier: 1.5, extra: 50 },
  default:   { multiplier: 1.0, extra: 0 }
};

function ruleFor(families) {
  for (const family of families) {
    if (HP_RULES[family]) return HP_RULES[family];
  }
  return HP_RULES.default;
}

world.afterEvents.entitySpawn.subscribe((event) => {
  const entity = event.entity;
  if (!entity || entity.typeId === "minecraft:player") return;
  system.run(() => {
    try {
      if (!entity.isValid()) return;
      const families = entity.getComponent("minecraft:type_family")?.getTypeFamilies?.() ?? [];
      const rule = ruleFor(families);
      const healthComp = entity.getComponent("minecraft:health");
      if (!healthComp || rule.multiplier === 1.0 && rule.extra === 0) return;
      const newMax = Math.max(1, Math.round(healthComp.effectiveMax * rule.multiplier + rule.extra));
      healthComp.resetToMaxValue();
      // effectiveMax is read-only in this API version, so apply via attribute effect:
      entity.addEffect("minecraft:health_boost", 20000000, {
        amplifier: Math.max(0, Math.ceil((newMax - healthComp.effectiveMax) / 4) - 1),
        showParticles: false
      });
      healthComp.setCurrentValue(healthComp.effectiveMax);
    } catch {
      // ignore entities that cannot be modified
    }
  });
});

world.afterEvents.worldLoad.subscribe(() => {
  world.sendMessage("Mob HP Redesign loaded: custom HP rules are active.");
});
