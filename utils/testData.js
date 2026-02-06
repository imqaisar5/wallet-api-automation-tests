module.exports = {
  validCreditTransaction: {
    amount: 100,
    currency: "USD",
    type: "CREDIT"
  },

  validDebitTransaction: {
    amount: 50,
    currency: "USD",
    type: "DEBIT"
  },

  negativeAmountTransaction: {
    amount: -10,
    currency: "USD",
    type: "DEBIT"
  },

  invalidCurrencyTransaction: {
    amount: 20,
    currency: "XXX",
    type: "CREDIT"
  }
};
