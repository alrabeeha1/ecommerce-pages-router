interface RequestInfoProps {
  host: string;
  userAgent: string;
}

export default function RequestInfo({ host, userAgent }: RequestInfoProps) {
  return (
    <div className="card p-3 mt-4">
      <h5>Request Information</h5>

      <p>
        <strong>Host:</strong> {host}
      </p>

      <p>
        <strong>Browser Information:</strong>
      </p>

      <small className="text-muted">{userAgent}</small>
    </div>
  );
}
