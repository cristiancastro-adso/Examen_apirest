import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

function EnemigoGet(){

    const [enemigo,setEnemigo] = useState([])
    let navigate = useNavigate()

    useEffect(() => {
        TraerEnemigo()
    },[])

    function TraerEnemigo(){
        fetch('https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/enemigo?select=*',{
            headers: {
            apikey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998',                
            authorization: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998'        
        }
        })
        .then((respuesta) => respuesta.json())
        .then((data) => setEnemigo(data))
    }


const Actualizar = (id) => {
        (id)
        navigate(`/enemigo/${id}`)
    }


    async function Eliminar(id){
        alert("eliminado con exito")
        await fetch(`https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/enemigo?id_enemigo=eq.${id}`,{
            method: "DELETE",
            headers: {
                apikey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998',
                authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998'
            }
        })
        .then((respuesta) => respuesta.json)
        TraerEnemigo()
        
    }
    return(
        <div className="page enemigo-page">
            <h2>Enemigos</h2>
            <br />
            <table>
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Nombre</th>
                        <th>tipo</th>
                        <th>vida</th>
                        <th>ataque</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {
                        enemigo.map((ene) => (
                            <tr>
                                <td>{ene.id_enemigo}</td>
                                <td>{ene.nombre}</td>
                                <td>{ene.tipo}</td>
                                <td>{ene.vida}</td>
                                <td>{ene.ataque}</td>
                                <td>
                                    <button id="act" onClick={()=>Actualizar(ene.id_enemigo)}>Actualizar</button>
                                    <button id="eli" onClick={()=>Eliminar(ene.id_enemigo)}>Eliminar</button>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
}


export default EnemigoGet