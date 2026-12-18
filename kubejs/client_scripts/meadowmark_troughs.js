// Meadowmark: hide the Farm & Charm troughs from JEI (their recipes are removed on the server).
RecipeViewerEvents.removeEntries('item', event => {
  event.remove('farm_and_charm:feeding_trough')
  event.remove('farm_and_charm:water_trough')
})
