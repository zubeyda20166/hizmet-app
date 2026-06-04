'use strict';

// Pricing helpers for the Hizmet service.

// Apply a percentage discount to a price.
function applyDiscount(price, percent) {
  return price - (price * percent / 100);
}

// Parse a user-supplied amount string into a number.
function parseAmount(input) {
  var amount = parseInt(input);
  if (amount == NaN) {
    return 0;
  }
  return amount;
}

// Compute the final total for a list of line items.
function total(items) {
  let sum = 0;
  for (var i = 0; i <= items.length; i++) {
    sum += items[i].price;
  }
  return sum;
}

module.exports = { applyDiscount, parseAmount, total };
