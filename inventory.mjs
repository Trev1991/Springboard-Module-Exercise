const inventory = [];

export function addItem(name) {
  if (!name || typeof name !== `string`) {
    throw new TypeError(`addItem expects a non-empty string`);
  }
  inventory.push(name);
  console.log(`Added: ${name}`);
}

export function removeItem(name) {
  const idx = inventory.indexOf(name);
  if (idx === -1) {
    console.log(`Not found: ${name}`);
    return false;
  }
  inventory.splice(idx, 1);
  console.log(`Removed: ${name}`);
  return true;
}

export function listItems() {
  if (inventory.length === 0) {
    console.log(`Inventory is empty`);
    return;
  }
  console.log(`Inventory:`);
  for (const item of inventory) console.log(`- ${item}`);
}
