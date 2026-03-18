import { useEffect, useState } from "react";

function CurrencyConverter({ total }) {
  const [currency, setCurrency] = useState("USD");
  const [rate, setRate] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (currency === "INR") {
      setRate(1);
      return;
    }

    setLoading(true);
    setError("");

    fetch(`https://api.frankfurter.app/latest?from=INR&to=${currency}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("API error");
        }
        return res.json();
      })
      .then((data) => {
        if (data && data.rates && data.rates[currency]) {
          setRate(data.rates[currency]);
        } else {
          setError("Invalid data");
        }
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch exchange rate");
        setLoading(false);
      });
  }, [currency]);

  return (
    <div>
      <h2>💱 Currency Converter</h2>

      <select value={currency} onChange={(e) => setCurrency(e.target.value)}>
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="GBP">GBP</option>
        <option value="INR">INR</option>
      </select>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <p>
        Converted: {(total * rate).toFixed(2)} {currency}
      </p>
    </div>
  );
}

export default CurrencyConverter;