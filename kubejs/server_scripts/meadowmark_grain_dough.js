// Meadowmark: barley and oats make dough just as wheat does (the author, 2026-12-31: "а то они пока что довольно
// бесполезные в готовке"). The same amounts as the mods' own wheat recipes, in each of the three ways to dough:
// Farm & Charm (mincer: flour), Farmer's Delight (crafting grid: dough) and Create (millstone: wheat flour).
// Barley and oats cost the same as wheat on the exchange, so this opens no new way to money.
ServerEvents.recipes(event => {
  var grains = ['barley', 'oat']

  grains.forEach(grain => {
    event.custom({
      type: 'farm_and_charm:mincer',
      ingredient: { tag: 'farm_and_charm:' + grain },
      recipe_type: 'STONE',
      result: { id: 'farm_and_charm:flour', count: 4 },
      experience: 0.2
    }).id('meadowmark:flour_from_' + grain)

    event.custom({
      type: 'create:milling',
      ingredients: [{ item: 'farm_and_charm:' + grain }],
      processing_time: 150,
      results: [
        { id: 'create:wheat_flour' },
        { chance: 0.25, count: 2, id: 'create:wheat_flour' },
        { chance: 0.25, id: 'farm_and_charm:' + grain + '_seeds' }
      ]
    }).id('meadowmark:create_flour_from_' + grain)
  })

  // barley and oats may be mixed; as with wheat, the bucket keeps its water
  var any = ['farm_and_charm:barley', 'farm_and_charm:oat']
  event.shapeless('3x farmersdelight:wheat_dough', [any, any, any, '#c:eggs']).id('meadowmark:dough_from_grain_and_egg')
  event.shapeless('farmersdelight:wheat_dough', [any, 'minecraft:water_bucket'])
    .keepIngredient('minecraft:water_bucket').id('meadowmark:dough_from_grain_and_water')
})
