import React from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'
import { Link } from 'react-router-dom'



function DeletePost() {

    const {id} = useParams();

    const DeleteData = async ()=>{
        try {
            const deleteBlog = await axios.delete(`http://localhost:3000/api/articles/${id}`)

            if (!deleteBlog) {
                console.log('Echec de suppression...');   
            }
            
        } catch (error) {
            console.log(error);
            
        }
    }

    DeleteData();



  return (
    <>
             <main className='w-screen h-screen flex flex-col items-center justify-center gap-10'>

                <div className='w-[50%] p-[8rem] flex flex-col items-center gap-10 bg-white-300 shadow-lg shadow-black'>

                    <h1 className='text-[1rem] text-green-500'>Suppression du blog effectue avec succes !!!</h1>
                    <h2 className='text-[1rem]'>id du Blog : <span className='text-red-500'>{id}</span></h2>

                </div>


                <div>
                    <Link to={'/getpost'}>Revenir aux blogs</Link>
                </div>




            </main>

    </>
  )
}

export default DeletePost
