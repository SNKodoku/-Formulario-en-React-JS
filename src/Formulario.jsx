import { useState } from "react";

function Formulario() {

  const [formData, setFormData] = useState({
    name: "",
    lastName: "",
    email: "",
    account: "",
    avg: "",
    country: ""
  });

  const [mensaje, setMensaje] = useState("");

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  const limpiarFormulario = () => {

    setFormData({
      name: "",
      lastName: "",
      email: "",
      account: "",
      avg: "",
      country: ""
    });

    setMensaje("");
  };

  const guardarDatos = async (e) => {

    e.preventDefault();
  
    if (
      !formData.name ||
      !formData.lastName ||
      !formData.email ||
      !formData.account ||
      !formData.avg ||
      !formData.country
    ) {
  
      setMensaje("Todos los campos son obligatorios");
      return;
    }
  
    try {
  
      const datos = new FormData();
  
      datos.append("name", formData.name);
      datos.append("lastName", formData.lastName);
      datos.append("email", formData.email);
      datos.append("account", formData.account);
      datos.append("avg", formData.avg);
      datos.append("country", formData.country);
  
      const response = await fetch(
        "https://masksoft.com.mx/register",
        {
          method: "POST",
          body: datos
        }
      );
  
      const data = await response.text();
  
      console.log(data);
  
      setMensaje("Datos guardados correctamente");
  
    } catch (error) {
  
      console.log(error);
  
      setMensaje("Error al guardar datos");
    }
  };

  return (

    <div>

      <h2>Formulario de Registro</h2>

      <form onSubmit={guardarDatos}>

        <input
          type="text"
          name="name"
          placeholder="Nombre(s)"
          value={formData.name}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="text"
          name="lastName"
          placeholder="Apellidos"
          value={formData.lastName}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Correo electrónico"
          value={formData.email}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="text"
          name="account"
          placeholder="Número de cuenta"
          value={formData.account}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="number"
          step="0.1"
          name="avg"
          placeholder="Promedio"
          value={formData.avg}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="text"
          name="country"
          placeholder="País"
          value={formData.country}
          onChange={handleChange}
        />

        <br /><br />

        <button type="submit">
          Guardar
        </button>

        <button type="button" onClick={limpiarFormulario}>
          Limpiar
        </button>

      </form>

      <p>{mensaje}</p>

    </div>

  );
}

export default Formulario;