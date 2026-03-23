import React from 'react'
import { FaTrashArrowUp } from 'react-icons/fa6'
import { AiFillEdit } from 'react-icons/ai'
import { Link } from 'react-router-dom'
import { BiUser } from 'react-icons/bi'
import { BiTag } from 'react-icons/bi'




function BlogBox({titre, auteur, contenu, categorie, date, idDelete, IdEdit}) {
  return (
    
    <div className='w-[30%] bg-white h-[40%] flex flex-col gap-6 rounded-xl shadow-xl shadow-orange-500 overflow-clip overflow-x-auto p-4 transition-all hover:scale-[1.1] cursor-pointer'>

        <div className='flex justify-between'>
                <div className='flex justify-center items-center'>
                    <h1 className='text-black bg-gray-300 p-1 rounded-md'>{categorie}</h1>
                </div>

            <h1 className='underline'>{date}</h1>
        </div>

        <div className='flex flex-col'>
            <h1 className='text-black font-bold'>{titre}</h1>
            <p className='text-justify text-[.8rem]'>{contenu}</p>
        </div>

        <div className='flex justify-between'>
            <div className='flex justify-center items-center gap-1'>
                <BiUser></BiUser>
                <h1 className='text-lime-600 font-bold'>{auteur}</h1>
            </div>
            <div className='flex gap-3'>
                <Link to={IdEdit}><AiFillEdit></AiFillEdit></Link>
                <Link to={idDelete}><FaTrashArrowUp></FaTrashArrowUp></Link>


            </div>
        </div>

    </div>
  )
}

export default BlogBox
