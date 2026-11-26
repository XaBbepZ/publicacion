import { useState } from "react";




function Nuevo(){
    const[contador,setContador]=useState(0);
    const sumar = () =>
    {
        setContador(contador + 1);
    }
    const restar = () =>
    {
        setContador(contador - 1);
    }

    return(
        <div>
            <h1>Contador de Javier Rodrigo Mayta Bitre</h1>
            <h2>{contador}</h2>
            <button onClick={sumar}>
                Cick para aumentar el contador
            </button>
            <br></br>
            <button onClick={restar}>
                Cick para reducir el contador
            </button>
        </div>
    );
}
export default Nuevo;