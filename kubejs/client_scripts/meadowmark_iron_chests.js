// Meadowmark: hide Sophisticated Storage from JEI (its recipes are removed; Iron Chests replaces it).
RecipeViewerEvents.removeEntries('item', event => {
  event.remove('@sophisticatedstorage')
})
