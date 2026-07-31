import { useState } from "react";

function FormularioAcademico({ anterior, siguiente }) {
  // Estados
  const [nivel, setNivel] = useState("");
  const [institucion, setInstitucion] = useState("");
  const [titulo, setTitulo] = useState("");
  const [graduacion, setGraduacion] = useState("");
  const [cursos, setCursos] = useState("");

  // Función del botón Continuar
  const continuar = (e) => {
    e.preventDefault();

    alert("Información académica guardada correctamente.");

    if (siguiente) {
      siguiente();
    }
  };

  return (
    <div className="formulario">
      <h2>Información Académica</h2>

      <form onSubmit={continuar}>
        <div className="grupo">
          <label>Nivel de Formación</label>
          <select
            value={nivel}
            onChange={(e) => setNivel(e.target.value)}
            required
          >
            <option value="">Seleccione...</option>
            <option value="Técnico">Técnico</option>
            <option value="Tecnólogo">Tecnólogo</option>
            <option value="Profesional">Profesional</option>
            <option value="Especialización">Especialización</option>
            <option value="Maestría">Maestría</option>
          </select>
        </div>

        <div className="grupo">
          <label>Institución Educativa</label>
          <input
            type="text"
            placeholder="Ingrese la institución"
            value={institucion}
            onChange={(e) => setInstitucion(e.target.value)}
            required
          />
        </div>

        <div className="grupo">
          <label>Título Obtenido</label>
          <input
            type="text"
            placeholder="Ingrese el título"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            required
          />
        </div>

        <div className="grupo">
          <label>Año de Graduación</label>
          <input
            type="number"
            placeholder="Ejemplo: 2025"
            value={graduacion}
            onChange={(e) => setGraduacion(e.target.value)}
            required
          />
        </div>

        <div className="grupo grupo-completo">
          <label>Cursos Realizados</label>
          <textarea
            placeholder="Escriba los cursos realizados"
            value={cursos}
            onChange={(e) => setCursos(e.target.value)}
            required
          ></textarea>
        </div>

        <div className="botones">
          <button
            type="button"
            onClick={anterior}
          >
            ← Anterior
          </button>

          <button type="submit">
            Continuar →
          </button>
        </div>
      </form>
    </div>
  );
}

export default FormularioAcademico;