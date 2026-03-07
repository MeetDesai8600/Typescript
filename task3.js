// Apply discount: 10% discount is applied only on items whose price is more than 500.
// Filter: After the discount, list only items that are in the "Electronics" category.
// Total: Calculates the total bill for the remaining items.
var cart = [
    { name: "Laptop", price: 5000, category: "Electronics" },
    { name: "Shirt", price: 800, category: "Clothing" },
    { name: "Watch", price: 1200, category: "Accessories" },
    { name: "USB Cable", price: 300, category: "Electronics" },
    { name: "Shoes", price: 2000, category: "Clothing" },
    { name: "Smartphone", price: 3000, category: "Electronics" }
];
var Total = 0;
for (var _i = 0, cart_1 = cart; _i < cart_1.length; _i++) {
    var item = cart_1[_i];
    Total = Total + item.price;
}
console.log("Your total amount is Rs.", Total);
if (Total >= 500) {
    var discount = (Total * 10) / 100;
    console.log("Amount after discount is", Total - discount);
}
var TotalEItem = cart.filter(function (item) {
    return item.category === "Electronics";
});
for (var _a = 0, TotalEItem_1 = TotalEItem; _a < TotalEItem_1.length; _a++) {
    var item = TotalEItem_1[_a];
    console.log("Name: ".concat(item.name));
    console.log("Price: ".concat(item.price));
}
var TotalBill = TotalEItem.reduce(function (a, item) {
    return a + item.price;
}, 0);
console.log("Total Bill is:" + TotalBill);
