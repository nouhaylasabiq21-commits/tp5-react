function TemperatureInput({ temperature, onTemperatureChange }) {
  return (
    <input
      type="number"
      placeholder="Température °C"
      value={temperature}
      onChange={(e) => onTemperatureChange(e.target.value)}
    />
  );
}

export default TemperatureInput;