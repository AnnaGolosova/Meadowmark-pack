// Meadowmark: Iron Chests instead of Sophisticated Storage (the author's choice, 2026-12-19).
// Old Sophisticated Storage chests and barrels are turned into Iron Chests by Meadowmark Core (ChestMigration)
// when their chunk loads; nothing of Sophisticated Storage can be crafted any more, so no new ones appear.
// The mod itself stays one more release, until no old chest is left in the world.
ServerEvents.recipes(event => {
  event.remove({ mod: 'sophisticatedstorage' })
  event.remove({ output: /^sophisticatedstorage:/ })
})
