import { React, useState } from 'react';

function Form({ inputCallback }) {
  const [datos, setDatos] = useState({
    nombre: '',
    email: '',
    telefono: '',
  });

  const handleInputChange = (e) => {
    const updated = {
      ...datos,
      [e.target.name]: e.target.value,
    };

    setDatos(updated);
    inputCallback(updated);
  };

  const sendData = (e) => {
    e.preventDefault();
  };

  return (
    <div>
      <h4 className='tb-form-title'>Datos de contacto</h4>
      <form className='row g-2' onSubmit={sendData}>
        <div className='col-12 col-md-4'>
          <input
            placeholder='Nombre y apellido'
            className='form-control'
            type='text'
            name='nombre'
            onChange={handleInputChange}
          />
        </div>

        <div className='col-12 col-md-4'>
          <input
            placeholder='Correo electrónico'
            className='form-control'
            type='email'
            name='email'
            onChange={handleInputChange}
          />
        </div>

        <div className='col-12 col-md-4'>
          <input
            placeholder='Teléfono'
            className='form-control'
            type='number'
            name='telefono'
            onChange={handleInputChange}
          />
        </div>
      </form>
    </div>
  );
}

export default Form;
