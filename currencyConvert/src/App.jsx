import React,{ useState } from 'react'
import useCurrencyInfo from './hooks/useCurrencyInfo';
import InputBox from './components/InputBox';

function App() {
  // state for from currency and amount
  const [fromCurrency, setFromCurrency] = useState("usd");
  const [toCurrency, setToCurrency] = useState("inr");
  const [amount, setAmount] = useState(0);

  // custom hook fetches exchange rates based on "fromCurrency"
  const currencyData = useCurrencyInfo(fromCurrency);

  // all available currencies (keys of the JSON object)
  const currencyOptions = Object.keys(currencyData);

  // calculate converted amount
  const convertedAmount = amount * (currencyData[toCurrency] || 0);

  // swap button handler
  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-green-200 to-blue-200">
      <div className="w-full max-w-md mx-auto border border-gray-300 rounded-lg p-6 bg-white shadow-lg">
        <h1 className="text-2xl font-bold text-center mb-6">Currency Converter</h1>

        {/* From Input */}
        <InputBox
          label="From"
          amount={amount}
          currencyOptions={currencyOptions}
          onAmountChange={(val) => setAmount(val)}
          onCurrencyChange={(currency) => setFromCurrency(currency)}
          selectCurrency={fromCurrency}
        />

        {/* Swap Button */}
        <div className="flex justify-center my-4">
          <button
            onClick={handleSwap}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 transition"
          >
            Swap
          </button>
        </div>

        {/* To Input */}
        <InputBox
          label="To"
          amount={convertedAmount}
          currencyOptions={currencyOptions}
          onCurrencyChange={(currency) => setToCurrency(currency)}
          selectCurrency={toCurrency}
          amountDisable
        />
      </div>
    </div>
  );
}

export default App;

