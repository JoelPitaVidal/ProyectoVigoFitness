import { useState, useEffect } from 'react';
import './RegisterForm.css';

function RegisterForm() {

  const initialState = {
    nombre: "",
    email: "",
    password: "",
    confirmarPassword: "",
    moduloFavorito: "",
  };

  const [formData, setFormData] = useState(initialState);
  const [errores, setErrores] = useState({});
  const [enviado, setEnviado] = useState(false);
  const [cargando, setCargando] = useState(false);


  // ============================
  // VALIDACIÓN
  // ============================
  const validarFormulario = (data) => {

    const nuevosErrores = {};

    if (!data.nombre.trim()) {
      nuevosErrores.nombre = 'El nombre es requerido';
    } else if (data.nombre.trim().length < 3) {
      nuevosErrores.nombre = 'El nombre debe tener al menos 3 caracteres';
    }

    if (!data.email) {
      nuevosErrores.email = 'El correo es requerido';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      nuevosErrores.email = 'Formato de correo inválido';
    }

    if (!data.password) {
      nuevosErrores.password = 'La contraseña es requerida';
    } else if (data.password.length < 6) {
      nuevosErrores.password = 'Debe tener mínimo 6 caracteres';
    }

    if (!data.confirmarPassword) {
      nuevosErrores.confirmarPassword = 'Debes confirmar la contraseña';
    } else if (data.password !== data.confirmarPassword) {
      nuevosErrores.confirmarPassword = 'Las contraseñas no coinciden';
    }

    if (!data.moduloFavorito) {
      nuevosErrores.moduloFavorito = 'Debe seleccionar un módulo favorito';
    }

    return nuevosErrores;
  };


  // ============================
  // VALIDACIÓN EN TIEMPO REAL
  // ============================
  const handleChange = (e) => {
    const { name, value } = e.target;

    const updatedData = { ...formData, [name]: value };
    setFormData(updatedData);

    // Validamos campo modificado
    const nuevosErrores = validarFormulario(updatedData);
    setErrores(nuevosErrores);
  };


  // ============================
  // ENVÍO
  // ============================
  const handleSubmit = async (e) => {
    e.preventDefault();

    const nuevosErrores = validarFormulario(formData);

    if (Object.keys(nuevosErrores).length > 0) {
      setErrores(nuevosErrores);
      return;
    }

    try {
      setCargando(true);

      const response = await fetch('http://localhost:3000/api/registro', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!response.ok) throw new Error("Error en servidor");

      setEnviado(true);
      setFormData(initialState);
      setErrores({});

    } catch (error) {
      console.error(error);
      alert('Error al conectar con el servidor');
    } finally {
      setCargando(false);
    }
  };


  // ============================
  // MENSAJE TEMPORAL DE ÉXITO
  // ============================
  useEffect(() => {
    if (!enviado) return;

    const timer = setTimeout(() => {
      setEnviado(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, [enviado]);


  // ============================
  // RESET
  // ============================
  const handleReset = () => {
    setFormData(initialState);
    setErrores({});
    setEnviado(false);
  };


  // ============================
  // RENDER
  // ============================
  return (
    <div className="parte2">

      <header>
        <nav>
          <h2>Formulario Registro</h2>
        </nav>
      </header>

      <main>

        {enviado && (
          <div className="mensaje-exito">
            Registro realizado correctamente
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>

          <div className="form-group">
            <label htmlFor="nombre">Nombre:</label>
            <input
              type="text"
              id="nombre"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
            />
            {errores.nombre && <span className="error">{errores.nombre}</span>}
          </div>


          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
            {errores.email && <span className="error">{errores.email}</span>}
          </div>


          <div className="form-group">
            <label htmlFor="password">Contraseña:</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
            />
            {errores.password && <span className="error">{errores.password}</span>}
          </div>


          <div className="form-group">
            <label htmlFor="confirmarPassword">Confirmar contraseña:</label>
            <input
              type="password"
              id="confirmarPassword"
              name="confirmarPassword"
              value={formData.confirmarPassword}
              onChange={handleChange}
            />
            {errores.confirmarPassword && <span className="error">{errores.confirmarPassword}</span>}
          </div>


          <div className="form-group">
            <label htmlFor="moduloFavorito">Módulo preferido:</label>
            <select
              id="moduloFavorito"
              name="moduloFavorito"
              value={formData.moduloFavorito}
              onChange={handleChange}
            >
              <option value="">-- Selecciona una clase --</option>
              <option value="DWCS">DWCS</option>
              <option value="DWCC">DWCC</option>
              <option value="Interfaces">Interfaces</option>
              <option value="Despregamento">Despregamento</option>
              <option value="Inglés">Inglés</option>
            </select>
            {errores.moduloFavorito && <span className="error">{errores.moduloFavorito}</span>}
          </div>


          <div className="botones-container">
            <button type="submit" disabled={cargando}>
              {cargando ? "Enviando..." : "Enviar Formulario"}
            </button>

            <button type="button" onClick={handleReset}>
              Limpiar formulario
            </button>
          </div>

        </form>
      </main>
    </div>
  );
}

export default RegisterForm;