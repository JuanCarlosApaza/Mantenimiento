import React from "react";

interface InputFieldProps {
  type?: "text" | "number" | "email" | "password" | "file";
  name: string;
  label: string;
  value: string | number;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  required?: boolean;
  isNumeric?: boolean; // restringir a número con máximo 2 decimales
  bgColor?: string; // color de fondo
  textColor?: string; // color del texto
  labelColor?: string; // color del label
}

const InputField: React.FC<InputFieldProps> = ({
  type = "text",
  name,
  label,
  value,
  onChange,
  placeholder,
  required = false,
  isNumeric = false,
  bgColor = "#fff",
  textColor = "#1f2937", // text-gray-800
  labelColor = "#1e3a8a", // text-blue-900
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isNumeric) {
      const regex = /^(\d+(\.\d{0,2})?)?$/; // hasta 2 decimales
      if (e.target.value === "" || regex.test(e.target.value)) {
        onChange(e);
      }
    } else {
      onChange(e);
    }
  };

  return (
    <div className="mb-6 w-full">
      <label
        htmlFor={name}
        className="block text-sm font-semibold mb-2"
        style={{ color: labelColor }}
      >
        {label}
      </label>
      <input
        id={name}
        type={type === "number" ? "text" : type} // evita el teclado nativo que permite "e"
        name={name}
        value={value}
        onChange={handleChange}
        required={required}
        placeholder={placeholder}
        className="w-full p-3 rounded-lg border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-blue-900 transition duration-200"
        style={{
          backgroundColor: bgColor,
          color: textColor,
        }}
        inputMode={type === "number" || isNumeric ? "decimal" : undefined}
      />
    </div>
  );
};

export default InputField;
