// Meadowmark: lettuce, cabbage and a cabbage leaf stand in for one another in cooking (the author, 2026-12-31).
// The tag c:crops/cabbage already holds all three (Farmer's Delight and Farm & Charm both fill it); lettuce was missing
// from c:foods/cabbage, that is from "leafy greens": the datapack in config/paxi adds it. This recipe asks for the
// cabbage itself. Crates, bags and seeds keep their own plant.
ServerEvents.recipes(event => {
  event.replaceInput({ id: 'farmersdelight:gleaming_salad_block' }, 'farmersdelight:cabbage', '#c:crops/cabbage')
})
