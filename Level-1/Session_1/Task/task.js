/*
 * The Great Pizza Disaster of 2026 🍕
 *
 * Ahmed is starving at 2 AM, and Khaled the delivery guy
 * has lost his way because his GPS stopped working.
 * Help Khaled deliver the pizza before it turns into a frisbee!
 */

// ==========================================
// 1️⃣ Values & Variables
// ==========================================

let studentName = "Ahmed";
const pizzaFlavor = "pepperoni";

// ==========================================
// 2️⃣ Data Types
// ==========================================

let hungerLevel = 10;
let isPizzaHot = true;
let deliveryAddress = "CAIRO";

console.log(typeof hungerLevel);
console.log(typeof isPizzaHot);
console.log(typeof deliveryAddress);

// ==========================================
// 3️⃣ Type Conversion & Coercion
// ==========================================

let pizzaCost = Number("85");
let tip = 15;
let extraTip = Number(true); 
let amountWithTip = pizzaCost + tip + extraTip; 

console.log(amountWithTip); // 101
// ==========================================
// 4️⃣ Basic Operators
// ==========================================

let totalBill = pizzaCost + tip; // 100
let minutesWaiting = 45 + 15;

console.log("Total bill:", totalBill);
console.log("Minutes waiting:", minutesWaiting);
console.log(minutesWaiting % 2 === 0 ? "Even" : "Odd");

// ==========================================
// 5️⃣ Operator Precedence
// ==========================================

let precedenceResult = 2 + 3 * 4 - 1;
let groupedResult = (2 + 3) * (4 - 1);

console.log(precedenceResult); // 13
console.log(groupedResult); // 15

// ==========================================
// 6️⃣ If / Else Statements
// ==========================================


if (isPizzaHot === true && hungerLevel > 7) {
    console.log("OPEN THE DOOR AND SPRINT");
} else if (hungerLevel >= 5 && hungerLevel <= 7) {
    console.log("Walk, you have dignity");
} else {
    console.log("Order sushi next time");
}


// ==========================================
// 7️⃣ Statements & Expressions
// ==========================================

// Expression produces a value (true or false)
let hungerExpression = hungerLevel > 5;
console.log(hungerExpression);

// Statement performs an action based on a condition
if (hungerLevel > 5) {
    console.log("Ahmed is hungry!");
}

// ==========================================
// 8️⃣ Strings
// ==========================================

console.log(pizzaFlavor.toUpperCase());
console.log(pizzaFlavor.length);
console.log(pizzaFlavor.includes("pepper"));

// ==========================================
// 9️⃣ Template Literals
// ==========================================

console.log(`${studentName} ordered ${pizzaFlavor} pizza. The total bill is ${totalBill} pounds, and he has been waiting ${minutesWaiting} minutes.`);

// ==========================================
// 🔟 Intro to Arrays & Objects
// ==========================================

let toppings = ["cheese", "olives", "mushrooms"];

let order = {
    customer: studentName,
    flavor: pizzaFlavor,
    isDelivered: false
};

// After the pizza arrives:
order.isDelivered = true;
console.log(toppings);
console.log(order);

// ==========================================
// 1️⃣1️⃣ Functions & Arrow Functions
// ==========================================

// Calculate the total price including the tip
function RegulartCalculateTotal(price, tip) {
    return price + tip;
}

const calculateTotalArrow = (price, tip) => price + tip;

console.log(RegulartCalculateTotal(85, 15));
console.log(calculateTotalArrow(85, 15));
console.log(RegulartCalculateTotal(85, 15) === calculateTotalArrow(85, 15));

// ==========================================
// 1️⃣2️⃣ Loops
// ==========================================

let stops = ["Ahmed", "Sara", "Mona", "Tarek"];

for (let i = 0; i < stops.length; i++) {
    console.log(`Delivering to ${stops[i]}...`);
    if (stops[i] === "Ahmed") {
        break;
    }
}

// ==========================================
// 1️⃣3️⃣ Comments
// ==========================================




// 🍕 GOOD LUCK! HELP KHALED DELIVER AHMED'S PIZZA! 🍕
