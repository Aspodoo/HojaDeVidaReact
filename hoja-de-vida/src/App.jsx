import { useState } from "react";
import FormularioDatos from "./components/FormularioDatos";
import FormularioAcademico from "./components/FormularioAcademico";
import FormularioExperiencia from "./components/FormularioExperiencia";

function App() {

  const [paso,setPaso]=useState(1);

  return(

    <>
      {paso===1 &&
        <FormularioDatos
          siguiente={()=>setPaso(2)}
        />
      }

      {paso===2 &&
        <FormularioAcademico
          anterior={()=>setPaso(1)}
          siguiente={()=>setPaso(3)}
        />
      }

      {paso===3 &&
        <FormularioExperiencia
          anterior={()=>setPaso(2)}
          siguiente={()=>setPaso(4)}
        />
      }

    </>

  );

}

export default App;