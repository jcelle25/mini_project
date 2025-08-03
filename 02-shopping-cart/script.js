// Starter data
const cart = [
  { name: "Pen", price: 20, quantity: 3 },
  { name: "Notebook", price: 50, quantity: 2 },
  { name: "Pencil", price: 10, quantity: 5 }
];

// Start coding here...

 

const itemTotals = cart.map(item => ({
  name: item.name,
  total: item.price * item.quantity
}));

console.log("🧾 Item Totals:");
itemTotals.forEach(({ name, total }) => {
  console.log(`${name}: ₱${total}`);
});


const descriptions = cart.map(({ name, price }) => `${name} - ₱${price}`);

console.log("\n📦 Item Descriptions:");
descriptions.forEach(desc => {
  console.log(desc);
});


const totalCartValue = cart.reduce(
  (acc, { price, quantity }) => acc + price * quantity,
  0
);

console.log(`\n💰 Total Cart Value: ₱${totalCartValue}`);