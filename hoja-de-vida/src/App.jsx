import { useState } from "react";

import FormularioDatos from "./components/FormularioDatos";
import FormularioAcademico from "./components/FormularioAcademico";
import FormularioExperiencia from "./components/FormularioExperiencia";

function App() {
  const [paso, setPaso] = useState(1);

  // Datos personales
  const [datos, setDatos] = useState({
    foto: null,
    nombre: "",
    edad: "",
    ciudad: "",
    correo: "",
    programa: "",
    ficha: "",
    jornada: "Mañana"
  });

  // Formaciones académicas
  const [academicas, setAcademicas] = useState([]);

  // Experiencias laborales
  const [experiencias, setExperiencias] = useState([]);

  // ==============================
  // EXPERIENCIAS
  // ==============================

  // Agregar experiencia
  const agregarExperiencia = (nuevaExperiencia) => {
    setExperiencias((prev) => [
      ...prev,
      nuevaExperiencia
    ]);
  };

  // Eliminar experiencia
  const eliminarExperiencia = (index) => {
    setExperiencias((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  // ==============================
  // FORMACIÓN ACADÉMICA
  // ==============================

  // Agregar formación académica
  const agregarAcademica = (nuevaAcademica) => {
    setAcademicas((prev) => [
      ...prev,
      nuevaAcademica
    ]);
  };

  // Eliminar formación académica
  const eliminarAcademica = (index) => {
    setAcademicas((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  return (
    <>
      {/* ============================== */}
      {/* PASO 1 - DATOS PERSONALES */}
      {/* ============================== */}

      {paso === 1 && (
        <FormularioDatos
          datos={datos}
          setDatos={setDatos}
          siguiente={() => setPaso(2)}
        />
      )}

      {/* ============================== */}
      {/* PASO 2 - FORMACIÓN ACADÉMICA */}
      {/* ============================== */}

      {paso === 2 && (
        <FormularioAcademico
          anterior={() => setPaso(1)}
          siguiente={() => setPaso(3)}
          academicas={academicas}
          agregarAcademica={agregarAcademica}
          eliminarAcademica={eliminarAcademica}
        />
      )}

      {/* ============================== */}
      {/* PASO 3 - EXPERIENCIA */}
      {/* ============================== */}

      {paso === 3 && (
        <FormularioExperiencia
          anterior={() => setPaso(2)}
          siguiente={() => setPaso(4)}
          experiencias={experiencias}
          agregarExperiencia={agregarExperiencia}
          eliminarExperiencia={eliminarExperiencia}
        />
      )}

      {/* ============================== */}
      {/* PASO 4 - VISTA PREVIA */}
      {/* ============================== */}

      {paso === 4 && (

        <div className="formulario">

          <h2>
            Vista Previa
          </h2>

          {/* ============================== */}
          {/* DATOS PERSONALES */}
          {/* ============================== */}

          <h3>
            Datos Personales
          </h3>

          <p>
            <strong>Nombre:</strong>{" "}
            {datos.nombre}
          </p>

          <p>
            <strong>Edad:</strong>{" "}
            {datos.edad}
          </p>

          <p>
            <strong>Ciudad:</strong>{" "}
            {datos.ciudad}
          </p>

          <p>
            <strong>Correo:</strong>{" "}
            {datos.correo}
          </p>

          <p>
            <strong>Programa:</strong>{" "}
            {datos.programa}
          </p>

          <p>
            <strong>Ficha:</strong>{" "}
            {datos.ficha}
          </p>

          <p>
            <strong>Jornada:</strong>{" "}
            {datos.jornada}
          </p>

          <hr />

          {/* ============================== */}
          {/* FORMACIÓN ACADÉMICA */}
          {/* ============================== */}

          <h3>
            Formación Académica
          </h3>

          {academicas.length === 0 ? (

            <p>
              No hay formación académica registrada.
            </p>

          ) : (

            academicas.map(
              (academica, index) => (

                <div key={index}>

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
                    <strong>Graduación:</strong>{" "}
                    {academica.graduacion}
                  </p>

                  {/* CURSOS */}
                  <div>

                    <strong>
                      Cursos realizados:
                    </strong>

                    {academica.cursos &&
                    academica.cursos.length > 0 ? (

                      <ul>

                        {academica.cursos.map(
                          (curso, cursoIndex) => (

                            <li key={cursoIndex}>
                              {curso}
                            </li>

                          )
                        )}

                      </ul>

                    ) : (

                      <p>
                        No hay cursos registrados.
                      </p>

                    )}

                  </div>

                </div>

              )
            )

          )}

          <hr />

          {/* ============================== */}
          {/* EXPERIENCIA LABORAL */}
          {/* ============================== */}

          <h3>
            Experiencia Laboral
          </h3>

          {experiencias.length === 0 ? (

            <p>
              No hay experiencia laboral registrada.
            </p>

          ) : (

            experiencias.map(
              (experiencia, index) => (

                <div key={index}>

                  <h4>
                    Experiencia {index + 1}
                  </h4>

                  <p>
                    <strong>Empresa:</strong>{" "}
                    {experiencia.empresa}
                  </p>

                  <p>
                    <strong>Cargo:</strong>{" "}
                    {experiencia.cargo}
                  </p>

                  <p>
                    <strong>Tiempo:</strong>{" "}
                    {experiencia.tiempo}
                  </p>

                  <p>
                    <strong>Funciones:</strong>{" "}
                    {experiencia.funciones}
                  </p>

                  <p>
                    <strong>Habilidades:</strong>{" "}
                    {experiencia.habilidades}
                  </p>

                </div>

              )
            )

          )}

        </div>

      )}

    </>
  );
}

export default App;