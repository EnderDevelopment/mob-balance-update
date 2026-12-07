# Mob HP Redesign

A Minecraft Bedrock add-on (behavior pack) that redefines mob health with configurable HP rules applied when mobs spawn. Each newly spawned non-player mob is matched against rules based on its type families (such as zombie, skeleton, monster, boss, animal) and receives a health multiplier plus optional flat extra HP, implemented via a persistent health boost effect so vanilla entity files remain untouched. Only mob HP is changed — no loot, models or textures are affected, so no resource pack is needed.

## Install
1. Get the packed `.mcaddon` file of this project.
2. Open the file on a device with Minecraft Bedrock Edition (double-click on Windows, or open it from Files on mobile/console). Minecraft imports the behavior pack automatically.
3. In Minecraft, edit or create a world and add the **Mob HP Redesign** behavior pack to it. Cheats and experimental toggles are not required.
4. Load the world. A chat message confirms that the custom HP rules are active.

## Use
1. Mobs that spawn after the pack is active automatically use the new HP values. Already-spawned mobs keep their old HP.
2. To customize the balance, open `MobHPRedesign_BP/scripts/main.js` and edit the `HP_RULES` object. Each family supports:
   - `multiplier` — a fixed multiplier applied to the mob's base max health.
   - `extra` — flat health added after the multiplier.
3. Rules are checked in order against the mob's type families, so more specific families (e.g. `zombie`) should be listed before general ones (e.g. `monster`); the `default` entry applies to any mob without a matching family.
4. Save the file, reimport or reload the pack, and re-enter the world to apply your changes.

## Notes
- Only mob HP is changed; no loot, models or textures are touched, so no resource pack is included.
- In-game balance values were not verified inside a live game.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/982d37f3-222a-4cae-b9bc-839098c0d69d?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=982d37f3-222a-4cae-b9bc-839098c0d69d
