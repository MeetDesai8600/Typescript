// Apply discount: 10% discount is applied only on items whose price is more than 500.
// Filter: After the discount, list only items that are in the "Electronics" category.
// Total: Calculates the total bill for the remaining items.

const cart = [
  { name: "Laptop", price: 5000, category: "Electronics" },
  { name: "Shirt", price: 800, category: "Clothing" },
  { name: "Watch", price: 1200, category: "Accessories" },
  { name: "USB Cable", price: 300, category: "Electronics" },
  { name: "Shoes", price: 2000, category: "Clothing" },
  { name: "Smartphone", price: 3000, category: "Electronics" }
];
let Total:number=0;
for(let item of cart){
  Total=Total+item.price;
}
console.log("Your total amount is Rs.",Total);

if(Total>=500){
  let discount=(Total*10)/100;
  console.log("Amount after discount is",Total-discount);
  
}

let TotalEItem=cart.filter((item)=>{
     return item.category==="Electronics";
})
for(let item of TotalEItem){
  console.log(`Name: ${item.name}`);
  console.log(`Price: ${item.price}`);
}
const TotalBill=TotalEItem.reduce((a,item)=>{
    return a+item.price;
},0);
console.log("Total Bill is:"+TotalBill);

