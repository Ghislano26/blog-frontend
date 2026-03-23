import React from 'react'
import { Link } from 'react-router-dom'





function Navbar() {
  return (
    <div className='w-[65%] flex justify-center gap-8 bg-slate-800 p-4 rounded-md text-white'>
      <Link to={'/createpost'}> <button className='p-3 bg-blue-900 rounded-md shadow-xl transition-all hover:scale-[1.1]'>Créer un post</button> </Link>
      <Link to={'/getpost'}> <button className='p-3 bg-blue-900 rounded-md shadow-xl transition-all hover:scale-[1.1]'>Consulter les post</button> </Link>
    </div>
  )
}

export default Navbar
