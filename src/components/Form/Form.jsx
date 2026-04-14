import { React, useState } from 'react'

function Form({ inputCallback }) {
    const [datos, setDatos] = useState({
        nombre: '',
        email: '',
        telefono: ''
    })

    const handleInputChange = (e) => {
        setDatos({
            ...datos,
            [e.target.name]: e.target.value
        })
        inputCallback(datos)
    }

    const sendData = (e) => {
        e.preventDefault()
    }

    return (
        <div style={{ margin: '2%' }}>
            <h3>Formulario de contacto:</h3>
            <form className='row' onSubmit={sendData}>
                <div>
                    <input
                        placeholder='Ingrese nombre'
                        className='form-control tb-form-input'
                        type='text'
                        name='nombre'
                        onChange={handleInputChange}
                    />

                    <input
                        placeholder='Ingrese email'
                        className='form-control tb-form-input'
                        type='email'
                        name='email'
                        onChange={handleInputChange}
                    />

                    <input
                        placeholder='Ingrese numero telefonico'
                        className='form-control tb-form-input'
                        type='number'
                        name='telefono'
                        onChange={handleInputChange}
                    />
                </div>
            </form>
        </div>
    )
}

export default Form
