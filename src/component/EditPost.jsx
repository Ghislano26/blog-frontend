import React from 'react'
import axios from 'axios';
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Navbar from '../componentUI/Navbar';
import Header from '../componentUI/Header';





function EditPost() {

        const id = useParams()
        const redirect = useNavigate()
        const trueId = id.id
        console.log(trueId);

        const [loading, setLoading] = useState(false)
        const [change, setChange] = useState({
          titre: '',
          auteur: '',
          categorie:'',
          date: '',
          contenu: ''
          
        })

      const handleChange = (e)=>{
        const {name, value} = e.target;
        setChange(prev => ({
             ...prev,
             [name] : value
        }))
      }

      const handleSubmit = (e)=>{
          e.preventDefault()
          setLoading(true)

          const modifyData = async () => {
            try {
                const newBlog = await axios.put(`http://localhost:3000/api/articles/${trueId}`, change)
                console.log(newBlog.data);

                redirect('/getpost')

            } catch (error) {
              console.log(error);
              
            } finally{
              setLoading(false)
            }

            console.log(change);
            

          }

          modifyData()
      }

      useEffect(()=>{
        const fetchBlogById = async()=>{
          try {
              const resId = await axios.get(`http://localhost:3000/api/articles/${trueId}`)
              console.log(resId.data);

              setChange({
                titre: resId.data.titre,
                auteur: resId.data.auteur,
                categorie: resId.data.categorie,
                date: resId.data.date,
                contenu: resId.data.contenu
              })
              

          } catch (error) {
            console.log(error);
            
          }
        }
        fetchBlogById();

      },[id])



  return (
    <>

        <main className='w-full h-full flex flex-col items-center pt-8 gap-5'>
                <Header/>
                <Navbar/>


                <div className='w-[60%] flex justify-center'>

                    <div className='w-1/2 bg-slate-300 flex flex-col gap-4 p-3'>
                            <h1 className='text-black bg-gray-400 p-1 rounded-md font-bold'>@Modification du Post</h1>
                            <p className='text-[1.1rem] text-red-500'>Id : <span className='text-blue-500'>{trueId}</span></p>

                            <form action="" onSubmit={handleSubmit} className='flex flex-col gap-3'>


                                <div className="w-full">
                                  <input className='w-full p-3 bg-gray-500' type="text" id="text" name="text" value={change.titre} onChange={handleChange} required placeholder='Titre du post'/>
                                </div>

                                <div className="w-full">
                                  <input className='w-full p-3 bg-gray-500' type="text" id="text" name="text" value={change.auteur} onChange={handleChange} required placeholder='Nom auteur'/>
                                </div>

                                <div className="w-full">
                                  <input className='w-full p-3 bg-gray-500' type="text" id="text" name="text" value={change.categorie} onChange={handleChange} required placeholder='Categorie'/>
                                </div>

                                <div className="w-full">
                                  <input className='w-full p-3 bg-gray-500' type="text" id="text" name="text" required value={change.date} onChange={handleChange}placeholder='format attendu: 2025-03-18'/>
                                </div>

                                <div className="w-full">
                                <textarea className='w-full p-3 bg-gray-500' name="textarea" id="textarea" rows={8} cols={30} value={change.contenu} onChange={handleChange} required placeholder='Contenu du post...'></textarea>      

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
                                        </>): ("Modifier")}

                                    </button> 
                                </div>

                                


                            </form>

                    </div>

                </div>



            </main>




    </>
  )
}

export default EditPost
