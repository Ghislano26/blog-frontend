import './App.css'
import './js/tailwind'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './component/Home'
import CreatePost from './component/CreatePost'
import GetPost from './component/GetPost'
import EditPost from './component/EditPost'
import DeletePost from './component/DeletePost'



const route = createBrowserRouter([
  {
    path: '/',
    element: <Home/>, 
  },
  {
    path: 'createpost',
    element: <CreatePost/>
  },
  {
    path: 'getpost',
    element: <GetPost/>
  },
  {
    path: 'editpost/:id',
    element: <EditPost/>
  },
  {
    path: 'delepost/:id',
    element: <DeletePost/>
  }


])


function App() {

  return (
  
    <RouterProvider router={route}/>
  )
}

export default App
