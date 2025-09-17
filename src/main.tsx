import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router'
import { usePortal } from '~/qiankun/usePortal'
import router from './routers'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <RouterProvider router={router}/>
)
const { start } = usePortal()
start()
