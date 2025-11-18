const price=[150, 300, 450, 600,]

const discountede = price.map(price => price * 0.8);
const affordable = discountede.filter(price => price >= 400);
const total = discountede.reduce((sum, price) => sum + price, 0);

console.log("Total:", total);