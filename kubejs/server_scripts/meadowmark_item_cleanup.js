// Meadowmark: clear dropped items every 20 minutes (the author, 2026-12-18), with chat warnings 60, 30, 15, 10 and 5
// seconds before. Counts only server ticks with players online (an empty server is paused by Meadowmark Core anyway).
// Removes item entities on the ground in every dimension; items in chests, frames, corpses (Corpse mod) stay.
var CLEANUP_INTERVAL_TICKS = 20 * 60 * 20
var CLEANUP_WARNINGS = [60, 30, 15, 10, 5]   // seconds before the cleanup
var cleanupTicks = 0

ServerEvents.tick(event => {
  var server = event.server
  if (server.getPlayerCount() == 0) return
  cleanupTicks++
  var left = CLEANUP_INTERVAL_TICKS - cleanupTicks
  if (left > 0) {
    if (left % 20 == 0 && CLEANUP_WARNINGS.indexOf(left / 20) >= 0)
      server.tell(Text.gold('Через ' + (left / 20) + ' с предметы на земле будут убраны.'))
    return
  }
  cleanupTicks = 0
  server.runCommandSilent('kill @e[type=minecraft:item]')   // returns nothing in KubeJS, so no count in the message
  server.tell(Text.gold('Предметы на земле убраны.'))
})
