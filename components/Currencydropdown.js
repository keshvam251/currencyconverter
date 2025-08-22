import React from "react";

const Currencydropdown = ({ title, currencies, currency, setcurrency }) => {
  return (
    <div>
      <label className="block text-sm font-medium text-white mb-1">
        {title.toUpperCase()}
      </label>
      <select
        value={currency}
        onChange={(e) => setcurrency(e.target.value)}
        className="block w-full p-2.5 border border-gray-300 rounded-lg shadow-sm text-sm text-gray-900"
      >
        {currencies.map((cur) => (
          <option key={cur} value={cur}>
            {cur}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Currencydropdown;
