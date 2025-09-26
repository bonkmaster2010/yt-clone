import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import DesktopLayout from './components/desktop.layout.tsx'

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
  <Routes>
   <Route element={<DesktopLayout/>}>
    <Route path='/' element={<App/>}/>
    <Route path='*' element={<App/>}/>
   </Route>     
  </Routes>
  </BrowserRouter>
)
