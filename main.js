// NAME : TRẦN MAI TRƯỜNG THỊNH - 2280603024 - 22DTHA4
// Câu 1
function Product(id, name, price, quantity, category, isAvailable) {
  this.id = id;
  this.name = name;
  this.price = price;
  this.quantity = quantity;
  this.category = category;
  this.isAvailable = isAvailable;
}


// Câu 2
const products = [
  new Product(1, "san pham 1", 25.0, 10, "Accessories", true),
  new Product(2, "san pham 2", 75.5, 5, "Accessories", true),
  new Product(3, "san pham 3", 199.99, 2, "Electronics", true),
  new Product(4, "san pham 4", 29.9, 0, "Accessories", false),
  new Product(5, "san pham 5", 45.0, 3, "Office", true),
  new Product(6, "san pham 6", 35.0, 0, "Electronics", false)
];

// In ra để kiểm tra
console.log("=== Danh sach products ===");
console.log(products);
console.log("\n");

// Câu 3

const namePriceArray = products.map(p => ({ name: p.name, price: p.price }));
console.log("Câu 3 - Mang chi chua name va price:");
console.log(namePriceArray);
console.log("\n");

// Câu 4

const inStock = products.filter(p => p.quantity > 0);
console.log("Câu 4 - San pham con hang (quantity > 0):");
console.log(inStock);
console.log("\n");

// Câu 5

const hasPriceOver30 = products.some(p => p.price > 30);
console.log("Câu 5 - Co it nhat mot san pham co gia tren 30 khong?");
console.log(hasPriceOver30);
console.log("\n");

// Câu 6
const accessories = products.filter(p => p.category === "Accessories");
if (accessories.length === 0) {
  console.log('Câu 6 - Khong co san pham thuoc danh muc "Accessories".');
} else {
  const allAccessoriesAvailable = accessories.every(p => p.isAvailable === true);
  console.log('Tat ca san pham thuoc "Accessories" dang duoc ban?');
  console.log(allAccessoriesAvailable); 
  console.log("Chi tiet san pham Accessories:", accessories);
}
console.log("\n");

// Câu 7

const totalInventoryValue = products.reduce((sum, p) => {
  // chắc chắn p.price và p.quantity là số
  const value = Number(p.price) * Number(p.quantity);
  return sum + value;
}, 0);
console.log("Câu 7 - Tong gia tri kho hang (price * quantity):");
console.log(totalInventoryValue);
console.log("\n");

// Câu 8

console.log("Câu 8 - Dung for...of in: Ten sp - Danh muc - Trang thai");
for (const p of products) {
  const status = p.isAvailable ? "dang ban" : "ko bán";
  console.log(`${p.name} - ${p.category} - ${status}`);
}
console.log("\n");

// Câu 9
console.log("Câu 9 - Dung for...in de in ten thuoc tinh va gia tri tuong ung cho tung product:");
products.forEach((p, idx) => {
  console.log(`San pham #${idx + 1}:`);
  for (const key in p) {
    if (Object.prototype.hasOwnProperty.call(p, key)) {
      console.log(`  ${key}: ${p[key]}`);
    }
  }
});
console.log("\n");


// Câu 10

const availableAndInStockNames = products
  .filter(p => p.isAvailable === true && p.quantity > 0)
  .map(p => p.name);

console.log("Câu 10 - Danh sach ten san pham dang ban va con hang:");
console.log(availableAndInStockNames);
console.log("\n");

