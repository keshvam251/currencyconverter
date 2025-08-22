import React, { useEffect, useState } from "react";
import Currencydropdown from "./Currencydropdown";

const CurrencyConverter = () => {
  const [currencies, setcurrency] = useState([]);
  const [amount, setamount] = useState(1);
  const [fromcurrency, setfromcurrency] = useState("USD");
  const [tocurrency, settocurrency] = useState("INR");
  const [convertedAmt,setconvertedAmt]=useState(null);
  const [convertingAmt,setconvertingAmt]=useState(false);

  // Currencies -> https://api.frankfurter.app/currencies
  const fetchcurrency = async () => {
    try {
      const res = await fetch("https://api.frankfurter.app/currencies");
      const data = await res.json();
      setcurrency(Object.keys(data));
    } catch (error) {
      console.error("this is error ", error);
    }
  };

  useEffect(() => {
    fetchcurrency();
  }, []);
  console.log(currencies);

  const handleConvert = async() => {
    if (amount) {
      setconvertingAmt(true);
       try {
      const res = await fetch(`https://api.frankfurter.app/latest?amount=${amount}&from=${fromcurrency}&to=${tocurrency}`)
      const data = await res.json();
 
      setconvertedAmt(data.rates[tocurrency] + " " + tocurrency);
    } catch (error) {
      console.error("this is error ", error);
    }
     finally {
      setconvertingAmt(false);
    }
      
      
    }
  };

  // Conversion ->

  return (
    <div className="max-w-xl mb-5 mx-auto my-10 p-3 py-5 bg-gray-500 rounded-lg shadow-lg">
      <h2 className="mb-5 text-2xl font-semibold text-gray-700">
        CurrencyConverter
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
        <Currencydropdown
          title="from"
          currencies={currencies}
          currency={fromcurrency}
          setcurrency={setfromcurrency}
          

        />
         <Currencydropdown
          title="to"
          currencies={currencies}
          currency={tocurrency}
          setcurrency={settocurrency}

        />
        </div>
      <div>
        <label
          htmlFor="amount"
          className=" block text-lg font-medium text-gray-700 m-4"
        >
          amount:
          <input
            value={amount}
            onChange={(e) => setamount(e.target.value)}
            type="number"
            className="w-full p-2 border-gray-300 rounded-md shadow-md focus:outline-none "
          />
        </label>
        <div className="flex justify-end m-7">
          <button
            onClick={handleConvert}
             className={`px-5 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2
          `}>
             {convertingAmt ? "Converting..." : "Convert"}
          
          </button>
        </div>
        {convertedAmt && (
        <div className="mt-4 text-lg font-medium text-right text-black">
          Converted Amount: {convertedAmt}
        </div>
      )}
      </div>
    </div>
  );
};

export default CurrencyConverter;
