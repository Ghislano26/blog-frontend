import React from 'react'
import Navbar from '../componentUI/Navbar'
import Header from '../componentUI/Header'
import { useState } from 'react'
import axios from 'axios'
import { Oval } from 'react-loader-spinner'
import { useNavigate } from 'react-router-dom'



function CreatePost(){

const [titre, setTitre] = useState('')
const [auteur, setAuteur] = useState('')
const [categorie, setCategorie] = useState('')
const [date, setDate] = useState('')
const [contenu, setContenu] = useState('')
const [loading, setLoading] = useState(false)

const navigate = useNavigate() 



const handleTitre = (e)=>{
    setTitre(e.target.value)
}
const handleAuteur = (e)=>{
    setAuteur(e.target.value)
}
const handleCategorie = (e)=>{
    setCategorie(e.target.value)
}
const handleDate = (e)=>{
    setDate(e.target.value)
}
const handleContenu = (e)=>{
    setContenu(e.target.value)
}

const dataPost = {
    titre: titre,
    auteur: auteur,
    contenu: contenu,
    categorie: categorie,
    date: date
}

const handleSubmit = async(e)=>{
    e.preventDefault();
    setLoading(true)

        try {
            const res = await axios.post('http://localhost:3000/api/articles', dataPost);
            console.log(res.data);

            alert('Creation du post reussie !')

            setTitre('');
            setAuteur('');
            setCategorie('');
            setDate('');
            setContenu('');

            navigate('/');
            
        } catch (error) {
            console.log('Erreur', error);
            alert('Erreur lors de laa creation du post!')
        } finally{
            setLoading(false)
        }

        
}



    return (
        <>
            <main className='w-full h-full flex flex-col items-center pt-8 gap-5'>
                <Header/>
                <Navbar/>


                <div className='w-[60%] flex justify-center'>

                    <div className='w-1/2 bg-slate-300 flex flex-col gap-4 p-3'>
                            <h1 className='font-bold text-red-400 text-[1rem]'>@Nouveau Post</h1>

                            <form action="" onSubmit={handleSubmit} className='flex flex-col gap-3'>


                                <div className="w-full">
                                  <input className='w-full p-3 bg-gray-500' type="text" id="text" name="text" value={titre} onChange={handleTitre} required placeholder='Titre du post'/>
                                </div>

                                <div className="w-full">
                                  <input className='w-full p-3 bg-gray-500' type="text" id="text" name="text" value={auteur} onChange={handleAuteur} required placeholder='Nom auteur'/>
                                </div>

                                <div className="w-full">
                                  <input className='w-full p-3 bg-gray-500' type="text" id="text" name="text" value={categorie} onChange={handleCategorie} required placeholder='Categorie'/>
                                </div>

                                <div className="w-full">
                                  <input className='w-full p-3 bg-gray-500' type="text" id="text" name="text" required value={date} onChange={handleDate} placeholder='format attendu: 2025-03-18'/>
                                </div>

                                <div className="w-full">
                                <textarea className='w-full p-3 bg-gray-500' name="textarea" id="textarea" rows={8} cols={30} value={contenu} onChange={handleContenu} required placeholder='Contenu du post...'></textarea>      

                                </div>

                                <div className='w-full flex justify-center text-white'>
                                    <button type='submit' disabled={loading} className='w-[80%] flex justify-center items-center p-3 bg-green-900 rounded-md shadow-xl transition-all hover:scale-[1.1]'>
                                        {loading?(<>
                                            <Oval 
                                                height={20}
                                                width={20}
                                                color='#fff'
                                                secondaryColor='#ccc'
                                                strokeWidth={4}
                                            />
                                        </>): ("Créer un post")}

                                    </button> 
                                </div>

                                


                            </form>

                    </div>

                </div>



            </main>


        </>
    )


}

export default CreatePost