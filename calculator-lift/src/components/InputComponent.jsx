export default function InputComponent({
  num1,
  num2,
  operation,
  onNum1Change,
  onNum2Change,
  onOperationChange,
}) {
  return (
    <div style={{ display: "grid", gap: 12, marginTop: 16 }}>
      <label>
        Първо число:
        <input
          type="number"
          value={num1}
          onChange={(e) => onNum1Change(e.target.value)}
          style={{ width: "100%", padding: 8, marginTop: 6 }}
        />
      </label>

      <label>
        Второ число:
        <input
          type="number"
          value={num2}
          onChange={(e) => onNum2Change(e.target.value)}
          style={{ width: "100%", padding: 8, marginTop: 6 }}
        />
      </label>

      <label>
        Операция:
        <select
          value={operation}
          onChange={(e) => onOperationChange(e.target.value)}
          style={{ width: "100%", padding: 8, marginTop: 6 }}
        >
          <option value="+">+ (събиране)</option>
          <option value="-">- (изваждане)</option>
          <option value="*">* (умножение)</option>
          <option value="/">/ (деление)</option>
        </select>
      </label>
    </div>
  );
}
