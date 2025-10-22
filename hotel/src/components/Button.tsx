import type React from "react";

interface Buttonprops {
  color: string;
  texto: string;
  color_fondo: string;
}
const Button: React.FC<Buttonprops> = ({ color, texto, color_fondo }) => {
  return (
    <>
      <button type="submit" className="p-4 rounded-2xl " style={{ color: color, background: color_fondo }}>
        {texto}
      </button>
    </>
  );
};
export default Button;
