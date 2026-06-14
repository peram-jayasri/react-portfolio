const products = [
  { id: 1, name: "Laptop", price: 50000, category: "Electronics" },
  { id: 2, name: "Shoes", price: 2000, category: "Fashion" },
  { id: 3, name: "Mobile", price: 30000, category: "Electronics" },
  { id: 4, name: "T-Shirt", price: 1000, category: "Fashion" },
  { id: 5, name: "Headphones", price: 2500, category: "Electronics" }
];

//console.log("--- TASK 3.1: ARRAY METHODS CHALLENGE OUTPUT --- \n");

const productNames = products.map((product) => {
  return product.name; 
});
console.log("Product Names:");
console.log(productNames.join(", "));
console.log("\n");


const discountedProducts = products.map((product) => {
  return {
    id: product.id,
    name: product.name,
    price: product.price * 0.9, 
    category: product.category
  };
});


const electronicsOnly = products.filter((product) => {
  if (product.category === "Electronics") {
    return true; 
  } else {
    return false; 
  }
});
console.log("Electronics Products:");
electronicsOnly.forEach((prod) => {
  console.log(prod.name);
});
console.log("\n");


const expensiveItems = products.filter((product) => {
  if (product.price > 5000) {
    return true;
  } else {
    return false;
  }
});

const totalPrice = products.reduce((sum, product) => {
  return sum + product.price; 
}, 0); 
console.log("Total Price:");
console.log(totalPrice);
console.log("\n");


const mostExpensive = products.reduce((max, product) => {
  if (product.price > max.price) {
    return product; 
  } else {
    return max; 
  }
},products[0]);
console.log("Most Expensive Product:");
console.log(mostExpensive.name + " - " + mostExpensive.price);
console.log("\n");


const electronicsNames = products
  .filter((product) => {
    return product.category === "Electronics";
  })
  .map((product) => {
    return product.name;
  });


const categoryCount = products.reduce((countMap, product) => {
  const currentCategory = product.category;
  
  if (countMap[currentCategory] === undefined) {
    countMap[currentCategory] = 1; 
  } else {
    countMap[currentCategory] = countMap[currentCategory] + 1; 
  }
  
  return countMap;
}, {});