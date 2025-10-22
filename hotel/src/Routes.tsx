import { Routes, Route, BrowserRouter } from "react-router-dom";
import Header from "./components/Header";
import Rooms from "./pages/Habitaciones";
import Payments from "./pages/Pagos";
import Reservations from "./pages/Reservas";
import Services from "./pages/Servicios";
import Users from "./pages/Usuarios";
import Inicio from "./pages/Inicio";
import Prueba from "./pages/Prueba";
import TablaComodidades from "./pages/Comodidades/TablaComodidades";
import ActualizarComodidad from "./components/Comodidades/ActualizarComodidad";
import CrearComodidad from "./pages/Comodidades/CrearComodidades";

function Rutas() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Header />} />
        <Route path="/inicio" element={<Inicio />} />

        <Route path="/habitaciones" element={<Rooms />} />

        <Route path="/pagos" element={<Payments />} />

        <Route path="/reservas" element={<Reservations />} />

        <Route path="/servicios" element={<Services />} />

        <Route path="/usuarios" element={<Users />} />
        <Route path="/pruebas" element={<Prueba />} />

        {/* ---------------------COMODIDADES-------------------- */}
        <Route path="/crearcomodidades" element={<CrearComodidad />} />

        <Route path="/tablacomodidades" element={<TablaComodidades />} />
        <Route
          path="/actualizarcomodidad/:id"
          element={<ActualizarComodidad />}
        />
        {/* -----------------------FIN---------------------------------- */}
      </Routes>
    </BrowserRouter>
  );
}

export default Rutas;
