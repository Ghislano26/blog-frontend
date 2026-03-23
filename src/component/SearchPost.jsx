import React, { useState } from 'react'
import { BiSearch } from 'react-icons/bi'
import axios from 'axios'



function SearchPost({setBlogList, fetchPost}) {

    const [search, setSearch] = useState('')

    const handleSearch = async (e)=>{
        const value = e.target.value;
        setSearch(value);

        if (value === ''){
            fetchPost();
            return
        }

        try {
            const res = await axios.get(`http://localhost:3000/api/article/search?q=${value}`);
            setBlogList(res.data)
            console.log(res.data);
            

        } catch (error) {
            console.log(error);
            
        }
    }




  return (
    <div className='w-[65%] flex justify-center items-center bg-gray-500 rounded-md p-1'>
      <BiSearch className='text-[1.3rem]'/>
      <input type="text" placeholder='Rechercher un post... ' value={search} onChange={handleSearch}  className='w-full p-3 bg-gray-500 rounded-md outline-none'/>
      
    </div>
  )
}

export default SearchPost
