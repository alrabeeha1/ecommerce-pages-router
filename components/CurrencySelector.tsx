import { useSyncExternalStore } from "react";

const getCurrencyFromCookie = () => {
  const savedCurrency = document.cookie
    .split("; ")
    .find((cookie) => cookie.startsWith("currency="))
    ?.split("=")[1];

  if (["USD", "AED", "EUR"].includes(savedCurrency ?? "")) {
    return savedCurrency!;
  }

  return "USD";
};

const subscribe = (callback: () => void) => {
  window.addEventListener("currency-change", callback);

  return () => {
    window.removeEventListener("currency-change", callback);
  };
};

const getServerCurrency = () => "USD";

export default function CurrencySelector() {
  const currency = useSyncExternalStore(
    subscribe,
    getCurrencyFromCookie,
    getServerCurrency,
  );

  const handleChange = (value: string) => {
    document.cookie = `currency=${value}; path=/; max-age=2592000; SameSite=Lax`;

    window.dispatchEvent(new Event("currency-change"));
  };

  return (
    <div className="mb-3">
      <label className="form-label">Select Currency</label>

      <select
        className="form-select"
        value={currency}
        onChange={(e) => handleChange(e.target.value)}
      >
        <option value="USD">USD ($)</option>
        <option value="AED">AED (د.إ)</option>
        <option value="EUR">EUR (€)</option>
      </select>

      <p className="mt-2">Selected Currency: {currency}</p>
    </div>
  );
}
