// Meadowmark: safe zone around the spawn lobby (the author, 2026-12-18: no mob spawning, no PvP, nothing dangerous).
// Open Parties and Claims protects the lobby's blocks, but its "players by mobs" protection did not stop skeletons and
// zombies from killing a player inside the server claim (checked on the test server), so this script does it:
// inside the zone hostile mobs do not spawn, explosions break no blocks, and players take no damage of the types mobs, players, projectiles and
// explosions deal (matched by damage type, see below). Not covered: lingering effects such as poison or wither, crop
// trample, explosion damage to item frames and paintings. Fire does not spread here: the core's FireGuard keeps it out of
// every Open Parties and Claims claim (the claim itself does not stop it), colonies and villages.
// The zone must match the server claim by hand: chunks (36, -33) to (73, 3) in the overworld
// (docs/04-test-pack.md, section 9 item 17, has the oclaims command).
const SAFE_ZONE = { dimension: 'minecraft:overworld', minX: 576, maxX: 1183, minZ: -528, maxZ: 63 }

function inSafeZoneXZ(x, z) {
  return x >= SAFE_ZONE.minX && x <= SAFE_ZONE.maxX && z >= SAFE_ZONE.minZ && z <= SAFE_ZONE.maxZ
}

function inSafeZone(entity) {
  if (String(entity.level.dimension).indexOf(SAFE_ZONE.dimension) < 0) return false
  return inSafeZoneXZ(Math.floor(entity.x), Math.floor(entity.z))
}

// Natural and spawner spawns.
EntityEvents.checkSpawn(event => {
  if (event.entity.monster && inSafeZone(event.entity)) event.cancel()
})

// Anything else that adds a hostile mob to the zone (spawn eggs, summons, reinforcements).
EntityEvents.spawned(event => {
  if (event.entity.monster && inSafeZone(event.entity)) event.cancel()
})

// Damage to players from mobs or players, direct or through projectiles and explosions. KubeJS's own
// EntityEvents.beforeHurt did not fire for players here, so this listens to NeoForge's damage event directly.
// KubeJS hides DamageSource.getEntity(), so the damage type is read from the source's text, "DamageSource (<type>)";
// these vanilla types all come from a mob, a player or an explosion. Falling, drowning, fire, lava and hunger still hurt.
// Rhino quirk: const inside these handlers breaks ("redeclaration of var"), hence var.
// Vanilla message ids: mob (melee, mob projectiles, llama spit), player, arrow, trident, fireball, witherSkull, thrown, indirectMagic (evoker fangs, harming potions), sting, sonic_boom, explosion(.player), thorns (PvP),
// mace_smash, lightningBolt (a trident with Channeling; natural lightning in the zone is cancelled too).
// Not onFire: that id is also plain burning, which stays dangerous.
var HOSTILE_DAMAGE = ['mob', 'player', 'arrow', 'trident', 'fireball', 'witherSkull', 'thrown', 'indirectMagic',
  'sting', 'sonic_boom', 'explosion', 'explosion.player', 'fireworks', 'thorns', 'mace_smash', 'lightningBolt']

NativeEvents.onEvent('net.neoforged.neoforge.event.entity.living.LivingIncomingDamageEvent', event => {
  var target = event.getEntity()
  if (!target.player || !inSafeZone(target)) return
  var match = /DamageSource \(([^)]*)\)/.exec(String(event.getSource()))
  if (match && HOSTILE_DAMAGE.indexOf(match[1]) >= 0) event.setCanceled(true)
})

// Explosions break no blocks inside the zone (creepers walking in, TNT). LC FTB Hook overrides OPAC protections and
// shows explosions as unprotected in this unpaid server claim; a TNT test on the test server confirmed lobby damage.
NativeEvents.onEvent('net.neoforged.neoforge.event.level.ExplosionEvent$Detonate', event => {
  if (String(event.getLevel().dimension).indexOf(SAFE_ZONE.dimension) < 0) return
  event.getAffectedBlocks().removeIf(pos => inSafeZoneXZ(pos.x, pos.z))
})
