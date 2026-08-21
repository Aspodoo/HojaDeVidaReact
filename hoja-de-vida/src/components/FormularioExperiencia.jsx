import { useState } from "react";

function FormularioExperiencia({
  anterior,
  siguiente,
  experiencias,
  agregarExperiencia,
  eliminarExperiencia
}) {
  // ==============================
  // ESTADOS DE LA EXPERIENCIA
  // ==============================

  const [empresa, setEmpresa] = useState("");
  const [cargo, setCargo] = useState("");
  const [tiempo, setTiempo] = useState("");

  // Función que se está escribiendo
  const [funcion, setFuncion] = useState("");

  // Lista de funciones
  const [funciones, setFunciones] = useState([]);

  // Habilidad que se está escribiendo
  const [habilidad, setHabilidad] = useState("");

  // Lista de habilidades
  const [habilidades, setHabilidades] = useState([]);


  // ==============================
  // AGREGAR FUNCIÓN
  // ==============================

  const agregarFuncion = () => {
    const funcionLimpia = funcion.trim();

    if (funcionLimpia === "") {
      alert("Ingrese una función desempeñada.");
      return;
    }

    if (funcionLimpia.length < 5) {
      alert(
        "La función debe tener al menos 5 caracteres."
      );
      return;
    }

    // Evitar funciones repetidas
    if (
      funciones.some(
        (funcionExistente) =>
          funcionExistente.toLowerCase() ===
          funcionLimpia.toLowerCase()
      )
    ) {
      alert("Esa función ya fue agregada.");
      return;
    }

    setFunciones((prev) => [
      ...prev,
      funcionLimpia
    ]);

    // Limpiar campo
    setFuncion("");
  };


  // ==============================
  // ELIMINAR FUNCIÓN
  // ==============================

  const eliminarFuncion = (index) => {
    setFunciones((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };


  // ==============================
  // AGREGAR HABILIDAD
  // ==============================

  const agregarHabilidad = () => {
    const habilidadLimpia = habilidad.trim();

    if (habilidadLimpia === "") {
      alert("Ingrese una habilidad técnica.");
      return;
    }

    if (habilidadLimpia.length < 2) {
      alert(
        "La habilidad debe tener al menos 2 caracteres."
      );
      return;
    }

    // Evitar habilidades repetidas
    if (
      habilidades.some(
        (habilidadExistente) =>
          habilidadExistente.toLowerCase() ===
          habilidadLimpia.toLowerCase()
      )
    ) {
      alert("Esa habilidad ya fue agregada.");
      return;
    }

    setHabilidades((prev) => [
      ...prev,
      habilidadLimpia
    ]);

    // Limpiar campo
    setHabilidad("");
  };


  // ==============================
  // ELIMINAR HABILIDAD
  // ==============================

  const eliminarHabilidad = (index) => {
    setHabilidades((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };


  // ==============================
  // AGREGAR EXPERIENCIA
  // ==============================

  const agregarNuevaExperiencia = (e) => {
    e.preventDefault();

    // Validar funciones
    if (funciones.length === 0) {
      alert(
        "Debe agregar al menos una función desempeñada."
      );
      return;
    }

    // Validar habilidades
    if (habilidades.length === 0) {
      alert(
        "Debe agregar al menos una habilidad técnica."
      );
      return;
    }

    const nuevaExperiencia = {
      empresa,
      cargo,
      tiempo,
      funciones,
      habilidades
    };

    // Guardar experiencia
    agregarExperiencia(nuevaExperiencia);

    // Limpiar formulario
    setEmpresa("");
    setCargo("");
    setTiempo("");

    setFuncion("");
    setFunciones([]);

    setHabilidad("");
    setHabilidades([]);

    alert(
      "Experiencia laboral añadida correctamente."
    );
  };


  // ==============================
  // CONTINUAR A VISTA PREVIA
  // ==============================

  const irVistaPrevia = () => {
    if (experiencias.length > 0) {
      siguiente();
    } else {
      alert(
        "Debe añadir al menos una experiencia laboral."
      );
    }
  };


  return (
    <div className="formulario">

      <h2>
        Experiencia Laboral
      </h2>


      {/* ============================== */}
      {/* EXPERIENCIAS GUARDADAS */}
      {/* ============================== */}

      {experiencias.length > 0 && (

        <div className="experiencias-guardadas">

          <h3>
            Experiencias añadidas
          </h3>

          {experiencias.map(
            (experiencia, index) => (

              <div
                className="experiencia-card"
                key={index}
              >

                <h4>
                  Experiencia {index + 1}
                </h4>

                <p>
                  <strong>
                    Empresa:
                  </strong>{" "}
                  {experiencia.empresa}
                </p>

                <p>
                  <strong>
                    Cargo:
                  </strong>{" "}
                  {experiencia.cargo}
                </p>

                <p>
                  <strong>
                    Tiempo:
                  </strong>{" "}
                  {experiencia.tiempo}
                </p>


                {/* FUNCIONES */}
                <div>

                  <strong>
                    Funciones desempeñadas:
                  </strong>

                  {experiencia.funciones &&
                  experiencia.funciones.length > 0 ? (

                    <ul>

                      {experiencia.funciones.map(
                        (funcionGuardada, funcionIndex) => (

                          <li key={funcionIndex}>
                            {funcionGuardada}
                          </li>

                        )
                      )}

                    </ul>

                  ) : (

                    <p>
                      No hay funciones registradas.
                    </p>

                  )}

                </div>


                {/* HABILIDADES */}
                <div>

                  <strong>
                    Habilidades técnicas:
                  </strong>

                  {experiencia.habilidades &&
                  experiencia.habilidades.length > 0 ? (

                    <ul>

                      {experiencia.habilidades.map(
                        (
                          habilidadGuardada,
                          habilidadIndex
                        ) => (

                          <li key={habilidadIndex}>
                            {habilidadGuardada}
                          </li>

                        )
                      )}

                    </ul>

                  ) : (

                    <p>
                      No hay habilidades registradas.
                    </p>

                  )}

                </div>


                {/* ELIMINAR EXPERIENCIA */}
                <button
                  type="button"
                  onClick={() =>
                    eliminarExperiencia(index)
                  }
                >
                  🗑 Eliminar experiencia
                </button>

              </div>

            )
          )}

        </div>

      )}


      {/* ============================== */}
      {/* FORMULARIO NUEVA EXPERIENCIA */}
      {/* ============================== */}

      <form
        onSubmit={agregarNuevaExperiencia}
      >

        {/* EMPRESA */}
        <div className="grupo">

          <label>
            Empresa
          </label>

          <input
            type="text"
            placeholder="Nombre de la empresa"
            value={empresa}
            onChange={(e) =>
              setEmpresa(e.target.value)
            }
            required
            minLength="2"
          />

        </div>


        {/* CARGO */}
        <div className="grupo">

          <label>
            Cargo
          </label>

          <input
            type="text"
            placeholder="Cargo desempeñado"
            value={cargo}
            onChange={(e) =>
              setCargo(e.target.value)
            }
            required
            minLength="2"
          />

        </div>


        {/* TIEMPO */}
        <div className="grupo">

          <label>
            Tiempo de Experiencia
          </label>

          <input
            type="text"
            placeholder="Ejemplo: 1 año"
            value={tiempo}
            onChange={(e) =>
              setTiempo(e.target.value)
            }
            required
          />

        </div>


        {/* ============================== */}
        {/* FUNCIONES DESEMPEÑADAS */}
        {/* ============================== */}

        <div className="grupo grupo-completo">

          <label>
            Funciones Desempeñadas
          </label>

          <div className="agregar-curso">

            <input
              type="text"
              placeholder="Ejemplo: Atender clientes"
              value={funcion}
              onChange={(e) =>
                setFuncion(e.target.value)
              }
              minLength="5"
            />

            <button
              type="button"
              onClick={agregarFuncion}
            >
              + Agregar función
            </button>

          </div>


          {/* LISTA DE FUNCIONES */}
          {funciones.length > 0 && (

            <div className="cursos-agregados">

              <h4>
                Funciones agregadas
              </h4>

              <ul>

                {funciones.map(
                  (funcionActual, index) => (

                    <li key={index}>

                      <span>
                        {funcionActual}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          eliminarFuncion(index)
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


        {/* ============================== */}
        {/* HABILIDADES TÉCNICAS */}
        {/* ============================== */}

        <div className="grupo grupo-completo">

          <label>
            Habilidades Técnicas
          </label>

          <div className="agregar-curso">

            <input
              type="text"
              placeholder="Ejemplo: HTML, CSS, React..."
              value={habilidad}
              onChange={(e) =>
                setHabilidad(e.target.value)
              }
              minLength="2"
            />

            <button
              type="button"
              onClick={agregarHabilidad}
            >
              + Agregar habilidad
            </button>

          </div>


          {/* LISTA DE HABILIDADES */}
          {habilidades.length > 0 && (

            <div className="cursos-agregados">

              <h4>
                Habilidades agregadas
              </h4>

              <ul>

                {habilidades.map(
                  (habilidadActual, index) => (

                    <li key={index}>

                      <span>
                        {habilidadActual}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          eliminarHabilidad(index)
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


        {/* ============================== */}
        {/* BOTONES */}
        {/* ============================== */}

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
            + Añadir experiencia
          </button>


          <button
            type="button"
            onClick={irVistaPrevia}
          >
            Vista Previa →
          </button>

        </div>

      </form>

    </div>
  );
}

export default FormularioExperiencia;