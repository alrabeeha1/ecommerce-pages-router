interface ServerCurrencyProps {
  currency: string;
}

export default function ServerCurrency({ currency }: ServerCurrencyProps) {
  return (
    <div className="alert alert-info mt-3">
      <h5>Server-side Cookie Reading</h5>
      <p className="mb-0">
        Your selected currency is: <strong>{currency}</strong>
      </p>
    </div>
  );
}
