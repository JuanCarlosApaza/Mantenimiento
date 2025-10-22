interface Combroprops {
  onSelect: (estado: boolean) => void;
  estado: boolean;
}

const CambiarEstado: React.FC<Combroprops> = ({ onSelect, estado }) => {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nuevoEstado = e.target.value === "true";
    onSelect(nuevoEstado); 
  };

  return (
    <div>
      <label className="block text-black font-medium mb-1">
        Estado
      </label>
      <select
        name="estado"
        value={estado ? "true" : "false"}
        onChange={handleChange}
        className="w-full p-2 border rounded-md bg-white text-black"
      >
        <option value="true">Activo</option>
        <option value="false">Inactivo</option>
      </select>
    </div>
  );
};

export default CambiarEstado;
