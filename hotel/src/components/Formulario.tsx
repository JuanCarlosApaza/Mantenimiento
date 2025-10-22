interface Formularioprops {
  children: React.ReactNode;
  titulo: string;
  color_titulo: string;
  color_etiqueta: string;
}

const Formulario: React.FC<Formularioprops> = ({
  children,
  titulo,
  color_titulo,
  color_etiqueta,
}) => {
  return (
    <div className="m-5 p-4 w-full max-w-4xl mx-auto">
      <div className="rounded-xl shadow-2xl overflow-hidden">
        <div
          className="h-32 flex items-center justify-center relative z-0"
          style={{ background: color_etiqueta, color: color_titulo }}
        >
          <h1 className="text-xl md:text-2xl font-bold">{titulo}</h1>
        </div>
        <div className=" -mt-16  rounded-xl  p-6 shadow-lg relative z-10">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Formulario;
