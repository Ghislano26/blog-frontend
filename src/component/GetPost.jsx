import React, { useState, useEffect } from 'react'
import Header from '../componentUI/Header'
import Navbar from '../componentUI/Navbar'
import SearchPost from './SearchPost'
import PostList from '../componentUI/PostList'
import axios from 'axios'

function GetPost() {

  const [blogList, setBlogList] = useState([])


  const fetchPost = async ()=>{

    // setLoading(true)
    try {
        const res = await axios.get('http://localhost:3000/api/articles')
        setBlogList(res.data)
        console.log(res.data);
        

    } catch (error) {
        console.log(error);
    }
    // } finally{
    //     setLoading(false)
    // }
}

  useEffect(()=>{
   fetchPost()

  },[])


  return (
    <>
        <main className='w-full h-full flex flex-col items-center pt-8 gap-5'>
            <Header/>
            <Navbar/>
            <SearchPost setBlogList={setBlogList} fetchPost={fetchPost}/>
            <PostList blogLists={blogList}/>

            


            
         </main>
  </>
  )
}

export default GetPost
