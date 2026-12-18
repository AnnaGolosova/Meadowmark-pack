// Meadowmark: one kind of feeding trough.
// Animal Husbandry counts only its own trough (animalhusbandry:feeding_trough) for DaysSinceFed: cows that ate
// from the Farm & Charm feeding trough still got sick (checked 2026-12-18). The Animal Husbandry trough also
// holds the pen's water, so the Farm & Charm water trough goes too: one system for food and water.
ServerEvents.recipes(event => {
  event.remove({ output: 'farm_and_charm:feeding_trough' })
  event.remove({ output: 'farm_and_charm:water_trough' })
})
