export default function ResultComponent({ result, error }) {
  return (
    <div
      style={{
        marginTop: 20,
        padding: 14,
        border: "1px solid #ddd",
        borderRadius: 10,
      }}
    >
      <h3>Резултат</h3>

      {error ? (
        <p style={{ color: "crimson", margin: 0 }}>{error}</p>
      ) : result === null ? (
        <p style={{ margin: 0 }}>Въведи двете числа, за да видиш резултат.</p>
      ) : (
        <p style={{ margin: 0, fontSize: 18 }}>{result}</p>
      )}
    </div>
  );
}
