let exchangeData = null;
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const amount = document.getElementById("amount");
const swapButton = document.getElementById("swapCurrency");

async function getExchangeData() {
  const API_KEY = "c7981dbcd5f5b4d8818f7ea0";
  const url = `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/USD`;
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    exchangeData = await response.json();
    calculate()
  } catch (error) {
    console.error(error.message);
  }
}

getExchangeData();

function calculate() {
  if (!exchangeData || !exchangeData.conversion_rates) return;

  const enteredAmount = amount.value;
  const from = fromCurrency.value;
  const to = toCurrency.value;

  const fromRate = exchangeData.conversion_rates[from];
  const toRate = exchangeData.conversion_rates[to];

  const result = (enteredAmount / fromRate) * toRate;
  document.getElementById("resultText").innerText = `Result: ${result.toFixed(
    2
  )}`;
}

fromCurrency.addEventListener("change", calculate);
toCurrency.addEventListener("change", calculate);
amount.addEventListener("input", calculate)
swapButton.addEventListener("click", swapValues)


function swapValues() {
    const temp = fromCurrency.value
    fromCurrency.value = toCurrency.value
    toCurrency.value = temp
    calculate()
}

