import { useRef } from "react";

function App() {

  const nombreRef = useRef(null);
  const cedulaRef = useRef(null);

  const manejarSubmit = (e) => {
    e.preventDefault();

    const nombre = nombreRef.current.value;
    const cedula = cedulaRef.current.value;

    alert(`
Nombre: ${nombre}
Cédula: ${cedula}
    `);

    // Limpiar campos
    nombreRef.current.value = "";
    cedulaRef.current.value = "";

    // Enfocar el input nombre
    nombreRef.current.focus();
  };

  return (
    <div className="container">
      <h1>Formulario con useRef</h1>

      <form onSubmit={manejarSubmit} className="formulario">

        <input
          type="text"
          placeholder="Nombre"
          ref={nombreRef}
          required
        />

        <input
          type="text"
          placeholder="Cédula"
          ref={cedulaRef}
          required
        />

        <button type="submit">Enviar</button>

      </form>
    </div>
  );
}

export default App;
