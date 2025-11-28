export default function InputGroup({
  label,
  value,
  inputIdentifier,
  onChangeFunction,
}) {
  return (
    <p>
      <label>{label}</label>
      <input
        type="number"
        required
        onChange={(event) => {
          onChangeFunction(inputIdentifier, event.target.value);
        }}
        value={value}
      />
    </p>
  );
}
