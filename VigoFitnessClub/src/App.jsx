import "./App.css";
import Layout from "./Layout.jsx";
import RegisterForm from "./components/RegisterForm.jsx";
import Inicio from "./mainScreen/Inicio.jsx"; // importamos Inicio

import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Inicio />} /> {/* ruta de inicio */}
          <Route path="RegisterForm" element={<RegisterForm />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;