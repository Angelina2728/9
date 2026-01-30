function BreedSelect({ breeds, selectedBreed, onChange }) {
  return (
    <div>
      <select
        className="select"
        value={selectedBreed}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">Выберите породу</option>

        {breeds.map((b) => (
          <option key={b.id} value={b.id}>
            {b.name}
          </option>
        ))}
      </select>
    </div>
  );
}

export default BreedSelect;

