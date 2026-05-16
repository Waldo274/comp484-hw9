// Part 1: Date Display

// Create a Date object for the current date.
let currentDate = new Date();

// Get the month, day, and year.
let month = currentDate.getMonth() + 1;
let day = currentDate.getDate();
let year = currentDate.getFullYear();

// Add leading zeros if needed.
if (month < 10) {
  month = "0" + month;
} else {
  month = String(month);
}

if (day < 10) {
  day = "0" + day;
} else {
  day = String(day);
}

// Format.
let formattedDate = "Today is " + month + "/" + day + "/" + year;

// Display the result.
document.getElementById("dateOutput").textContent = formattedDate;

// Part 2: Number Conversion Tests

// Create separate variables.
let valueOne = "67";
let valueTwo = "17.38";
let valueThree = "word";
let valueFour = "274";

// Convert each value using Number().
let convertedOne = Number(valueOne);
let convertedTwo = Number(valueTwo);
let convertedThree = Number(valueThree);
let convertedFour = Number(valueFour);

// Build strings for each value.
let outputOne = 'Original value: "' + valueOne + '" → Converted: ' + convertedOne + ' → isNaN: ' + Number.isNaN(convertedOne) + ' → isInteger: ' + Number.isInteger(convertedOne);

let outputTwo = 'Original value: "' + valueTwo + '" → Converted: ' + convertedTwo + ' → isNaN: ' + Number.isNaN(convertedTwo) + ' → isInteger: ' + Number.isInteger(convertedTwo);

let outputThree = 'Original value: "' + valueThree + '" → Converted: ' + convertedThree + ' → isNaN: ' + Number.isNaN(convertedThree) + ' → isInteger: ' + Number.isInteger(convertedThree);

let outputFour = 'Original value: "' + valueFour + '" → Converted: ' + convertedFour + ' → isNaN: ' + Number.isNaN(convertedFour) + ' → isInteger: ' + Number.isInteger(convertedFour);

// Conditional messages.
let nanMessage;
if (Number.isNaN(convertedThree)) {
  nanMessage = 'The value "' + valueThree + '" is not a valid number.';
} else {
  nanMessage = 'The value "' + valueThree + '" is a valid number.';
}

let integerMessage;
if (Number.isInteger(convertedTwo)) {
  integerMessage = 'The value "' + valueTwo + '" is an integer.';
} else {
  integerMessage = 'The value "' + valueTwo + '" is not an integer.';
}

// Combine all output into one string.
let conversionResults =
  "<p>" + outputOne + "</p>" +
  "<p>" + outputTwo + "</p>" +
  "<p>" + outputThree + "</p>" +
  "<p>" + outputFour + "</p>" +
  "<p>" + nanMessage + "</p>" +
  "<p>" + integerMessage + "</p>";

// Display the results.
document.getElementById("numberConversionOutput").innerHTML = conversionResults;

// Part 3: Math and Number Formatting

// Create numeric values for a price calculator.
let itemPrice = 49.99;
let taxRate = 0.0825;
let shippingCost = 6.5;

// Perform calculations.
let subtotal = itemPrice + shippingCost;
let taxAmount = subtotal * taxRate;
let totalCost = subtotal + taxAmount;

// Format results.
let formattedItemPrice = itemPrice.toFixed(2);
let formattedShippingCost = shippingCost.toFixed(2);
let formattedSubtotal = subtotal.toFixed(2);
let formattedTaxAmount = taxAmount.toFixed(2);
let formattedTotalCost = totalCost.toFixed(2);

// Another conditional message.
let totalMessage;
if (totalCost >= 60) {
  totalMessage = "The total cost is $60.00 or more.";
} else {
  totalMessage = "The total cost is less than $60.00.";
}

// Build the math output string.
let mathResults =
  "<p>Item Price: $" + formattedItemPrice + "</p>" +
  "<p>Shipping Cost: $" + formattedShippingCost + "</p>" +
  "<p>Subtotal: $" + formattedSubtotal + "</p>" +
  "<p>Tax Amount: $" + formattedTaxAmount + "</p>" +
  "<p>Total Cost: $" + formattedTotalCost + "</p>" +
  "<p>" + totalMessage + "</p>";

// Display the math results.
document.getElementById("mathOutput").innerHTML = mathResults;

// Extra Credit: typeof

// Create different values
let typeValue1 = 42;
let typeValue2 = "Hello";
let typeValue3 = true;
let typeValue4 = 19.75;
let typeValue5 = null;

// Check types
let typeResult1 = "Value: 42 → Type: " + typeof typeValue1;
let typeResult2 = 'Value: "Hello" → Type: '  + typeof typeValue2;
let typeResult3 = "Value: true → Type: " + typeof typeValue3;
let typeResult4 = "Value: 19.75 → Type: " + typeof typeValue4;
let typeResult5 = "Value: null → Type: " + typeof typeValue5;

// Combine results
let typeOutput =
  "<p>" + typeResult1 + "</p>" +
  "<p>" + typeResult2 + "</p>" +
  "<p>" + typeResult3 + "</p>" +
  "<p>" + typeResult4 + "</p>" +
  "<p>" + typeResult5 + "</p>";

// Display results
document.getElementById("typeOutput").innerHTML = typeOutput;