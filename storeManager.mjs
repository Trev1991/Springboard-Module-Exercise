import { addItem, removeItem, listItems } from `./inventory.mjs`;

addItem(`Socks`);
addItem(`Hat`);
addItem(`Keyboard`);

removeItem(`Hat`);
listItems();
