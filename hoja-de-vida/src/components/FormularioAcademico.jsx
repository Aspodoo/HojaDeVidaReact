import { useState } from "react";

function FormularioAcademico({
  anterior,
  siguiente,
  academicas,
  agregarAcademica,
  eliminarAcademica
}) {
  // Estados de la formación académica
  const [nivel, setNivel] = useState("");
  const [institucion, setInstitucion] = useState("");
  const [titulo, setTitulo] = useState("");
  const [graduacion, setGraduacion] = useState("");

  // Estado para los cursos
  const [curso, setCurso] = useState("");
  const [cursos, setCursos] = useState([]);

  // Agregar un curso
  const agregarCurso = () => {
    const cursoLimpio = curso.trim();

    if (cursoLimpio === "") {
      alert("Ingrese el nombre del curso.");
      return;
    }

    if (cursoLimpio.length < 3) {
      alert("El nombre del curso debe tener al menos 3 caracteres.");
      return;
    }

    // Evitar cursos repetidos
    if (
      cursos.some(
        (cursoExistente) =>
          cursoExistente.toLowerCase() === cursoLimpio.toLowerCase()
      )
    ) {
      alert("Ese curso ya fue agregado.");
      return;
    }

    setCursos((prev) => [...prev, cursoLimpio]);

    // Limpiar campo
    setCurso("");
  };

  // Eliminar un curso
  const eliminarCurso = (index) => {
    setCursos((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  // Agregar formación académica
  const agregarFormacion = (e) => {
    e.preventDefault();

    // Validar que exista al menos un curso
    if (cursos.length === 0) {
      alert("Debe agregar al menos un curso.");
      return;
    }

    const nuevaAcademica = {
      nivel,
      institucion,
      titulo,
      graduacion,
      cursos
    };

    // Guardar formación en App.jsx
    agregarAcademica(nuevaAcademica);

    // Limpiar formulario
    setNivel("");
    setInstitucion("");
    setTitulo("");
    setGraduacion("");
    setCurso("");
    setCursos([]);

    alert("Formación académica añadida correctamente.");
  };

  // Continuar a experiencia
  const continuar = () => {
    if (academicas.length === 0) {
      alert("Debe añadir al menos una formación académica.");
      return;
    }

    if (siguiente) {
      siguiente();
    }
  };

  return (
    <div className="formulario">

      <h2>Información Académica</h2>

      {/* ============================= */}
      {/* FORMACIONES GUARDADAS */}
      {/* ============================= */}

      {academicas.length > 0 && (
        <div className="academicas-guardadas">

          <h3>Formaciones añadidas</h3>

          {academicas.map((academica, index) => (

            <div
              className="academica-card"
              key={index}
            >

              <h4>
                Formación {index + 1}
              </h4>

              <p>
                <strong>Nivel:</strong>{" "}
                {academica.nivel}
              </p>

              <p>
                <strong>Institución:</strong>{" "}
                {academica.institucion}
              </p>

              <p>
                <strong>Título:</strong>{" "}
                {academica.titulo}
              </p>

              <p>
                <strong>Año de graduación:</strong>{" "}
                {academica.graduacion}
              </p>

              <div>
                <strong>Cursos realizados:</strong>

                {academica.cursos &&
                academica.cursos.length > 0 ? (

                  <ul>
                    {academica.cursos.map(
                      (cursoGuardado, cursoIndex) => (
                        <li key={cursoIndex}>
                          {cursoGuardado}
                        </li>
                      )
                    )}
                  </ul>

                ) : (
                  <p>No hay cursos registrados.</p>
                )}
              </div>

              <button
                type="button"
                onClick={() => eliminarAcademica(index)}
              >
                🗑 Eliminar formación
              </button>

            </div>

          ))}

        </div>
      )}

      {/* ============================= */}
      {/* FORMULARIO NUEVA FORMACIÓN */}
      {/* ============================= */}

      <form onSubmit={agregarFormacion}>

        {/* NIVEL DE FORMACIÓN */}
        <div className="grupo">

          <label>Nivel de Formación</label>

          <select
            value={nivel}
            onChange={(e) => setNivel(e.target.value)}
            required
          >

            <option value="">
              Seleccione...
            </option>

            <option value="Técnico">
              Técnico
            </option>

            <option value="Tecnólogo">
              Tecnólogo
            </option>

            <option value="Profesional">
              Profesional
            </option>

            <option value="Especialización">
              Especialización
            </option>

            <option value="Maestría">
              Maestría
            </option>

          </select>

        </div>

        {/* INSTITUCIÓN */}
        <div className="grupo">

          <label>
            Institución Educativa
          </label>

          <input
            type="text"
            placeholder="Ingrese la institución"
            value={institucion}
            onChange={(e) => setInstitucion(e.target.value)}
            required
            minLength="3"
            pattern="[A-Za-zÁÉÍÓÚáéíóúÑñÜü0-9 .,&'-]+"
            title="Ingrese un nombre de institución válido."
          />

        </div>

        {/* TÍTULO */}
        <div className="grupo">

          <label>
            Título Obtenido
          </label>

          <input
            type="text"
            placeholder="Ingrese el título"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            required
            minLength="3"
            pattern="[A-Za-zÁÉÍÓÚáéíóúÑñÜü0-9 .,&'-]+"
            title="Ingrese un título válido."
          />

        </div>

        {/* AÑO DE GRADUACIÓN */}
        <div className="grupo">

          <label>
            Año de Graduación
          </label>

          <input
            type="number"
            placeholder="Ejemplo: 2025"
            value={graduacion}
            onChange={(e) => setGraduacion(e.target.value)}
            required
            min="1900"
            max="2026"
            title="Ingrese un año entre 1900 y 2026."
          />

        </div>

        {/* ============================= */}
        {/* CURSOS */}
        {/* ============================= */}

        <div className="grupo grupo-completo">

          <label>
            Cursos Realizados
          </label>

          <div className="agregar-curso">

            <input
              type="text"
              placeholder="Ingrese el nombre del curso"
              value={curso}
              onChange={(e) => setCurso(e.target.value)}
              minLength="3"
            />

            <button
              type="button"
              onClick={agregarCurso}
            >
              + Agregar curso
            </button>

          </div>

          {/* LISTA DE CURSOS */}
          {cursos.length > 0 && (

            <div className="cursos-agregados">

              <h4>
                Cursos agregados
              </h4>

              <ul>

                {cursos.map(
                  (cursoActual, index) => (

                    <li key={index}>

                      <span>
                        {cursoActual}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          eliminarCurso(index)
                        }
                      >
                        🗑
                      </button>

                    </li>

                  )
                )}

              </ul>

            </div>

          )}

        </div>

        {/* ============================= */}
        {/* BOTONES */}
        {/* ============================= */}

        <div className="botones">

          <button
            type="button"
            onClick={anterior}
          >
            ← Anterior
          </button>

          <button
            type="submit"
          >
            + Añadir formación
          </button>

          <button
            type="button"
            onClick={continuar}
          >
            Continuar →
          </button>

        </div>

      </form>

    </div>
  );
}

export default FormularioAcademico;