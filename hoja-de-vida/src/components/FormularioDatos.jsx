import { useState } from "react";

function FormularioDatos({ datos, setDatos, siguiente }) {
  // Estados del formulario
  const [foto, setFoto] = useState(null);
  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [correo, setCorreo] = useState("");
  const [programa, setPrograma] = useState("");
  const [ficha, setFicha] = useState("");
  const [jornada, setJornada] = useState("Mañana");

  // Función para continuar
  const continuar = (e) => {
    e.preventDefault();

    // Si el navegador ya validó todos los campos,
    // mostramos el mensaje de éxito
    alert("Los datos fueron capturados correctamente.");

    // Guardamos todos los datos
    if (setDatos) {
      setDatos({
        foto,
        nombre,
        edad,
        ciudad,
        correo,
        programa,
        ficha,
        jornada
      });
    }

    // Pasar al siguiente formulario
    if (siguiente) {
      siguiente();
    }
  };

  return (
    <div className="formulario">
      <h2>Registro de Aprendices</h2>

      <form onSubmit={continuar}>

        {/* FOTOGRAFÍA */}
        <div className="grupo">
          <label>Fotografía</label>

          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFoto(e.target.files[0])}
          />
        </div>

        {/* NOMBRE */}
        <div className="grupo">
          <label>Nombre Completo</label>

          <input
            type="text"
            placeholder="Ingrese su nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
            minLength="3"
            pattern="[A-Za-zÁÉÍÓÚáéíóúÑñÜü ]+"
            title="El nombre solo puede contener letras y espacios."
          />
        </div>

        {/* EDAD */}
        <div className="grupo">
          <label>Edad</label>

          <input
            type="number"
            placeholder="Ingrese su edad"
            value={edad}
            onChange={(e) => setEdad(e.target.value)}
            required
            min="1"
            max="100"
            title="La edad debe estar entre 1 y 100 años."
          />
        </div>

        {/* CIUDAD */}
        <div className="grupo">
          <label>Ciudad</label>

          <input
            type="text"
            placeholder="Ingrese su ciudad"
            value={ciudad}
            onChange={(e) => setCiudad(e.target.value)}
            required
            minLength="2"
            pattern="[A-Za-zÁÉÍÓÚáéíóúÑñÜü ]+"
            title="La ciudad solo puede contener letras y espacios."
          />
        </div>

        {/* PROGRAMA */}
        <div className="grupo">
          <label>Programa de Formación</label>

          <input
            type="text"
            placeholder="Ejemplo: ADSO"
            value={programa}
            onChange={(e) => setPrograma(e.target.value)}
            required
            minLength="2"
          />
        </div>

        {/* CORREO */}
        <div className="grupo">
          <label>Correo Electrónico</label>

          <input
            type="email"
            placeholder="correo@misena.edu.co"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            required
            pattern="[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}"
            title="Ingrese un correo válido. Ejemplo: correo@misena.edu.co"
          />
        </div>

        {/* FICHA */}
        <div className="grupo">
          <label>Número de Ficha</label>

          <input
            type="text"
            placeholder="Ingrese la ficha"
            value={ficha}
            onChange={(e) => setFicha(e.target.value)}
            required
            pattern="[0-9]{5,10}"
            title="La ficha debe contener solamente números y tener entre 5 y 10 dígitos."
          />
        </div>

        {/* JORNADA */}
        <div className="grupo">
          <label>Jornada</label>

          <select
            value={jornada}
            onChange={(e) => setJornada(e.target.value)}
            required
          >
            <option value="Mañana">Mañana</option>
            <option value="Tarde">Tarde</option>
            <option value="Noche">Noche</option>
            <option value="Mixta">Mixta</option>
          </select>
        </div>

        {/* BOTÓN */}
        <button type="submit">
          Continuar registro
        </button>

      </form>
    </div>
  );
}

export default FormularioDatos;