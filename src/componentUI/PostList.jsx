import React from 'react'
import BlogBox from './BlogBox'
import axios from 'axios'
import { useState, useEffect } from 'react'
import { Oval } from 'react-loader-spinner'


const formatDate = (date)=>{
    return new Date(date).toISOString().split("T")[0];
}




function PostList({blogLists}) {

    // const [blogList, setBlogList] = useState([]);
    const [loading, setLoading] = useState(false);



    // useEffect(()=>{

    //     const fetchPost = async ()=>{

    //         setLoading(true)
    //         try {
    //             const res = await axios.get('http://localhost:3000/api/articles')
    //             setBlogList(res.data)
    //             console.log(res.data);
                

    //         } catch (error) {
    //             console.log(error);
          
    //         } finally{
    //             setLoading(false)
    //         }
    //     }

    //     fetchPost()

    // },[])


  return (
    <div className='w-[65%] flex justify-evenly flex-wrap gap-3'>
        {loading?(<>
            <Oval 
                height={50}
                width={50}
                color='#fff'
                secondaryColor='#ccc'
                strokeWidth={4}
            />
        </>):''}



        {blogLists.map((item, index) => (
            <BlogBox key={index} 
            titre={item.titre} 
            auteur={item.auteur} 
            contenu={item.contenu} 
            categorie={item.categorie} 
            date={formatDate(item.date)} 
            idDelete={`/delepost/${item.id}`} 
            IdEdit={`/editpost/${item.id}`}/>
        ))}
      
    </div>
  )
}

export default PostList
