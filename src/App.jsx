import './App.css'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import AppLayout from './layouts/AppLayout'
import ErrorPage from './pages/ErrorPage'
import Characters from './pages/Characters'
import CharacterDetails from './pages/CharacterDetails'
import Spells from './pages/Spells'

function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <>
        <Route element={<AppLayout />} errorElement={<ErrorPage />}>
          <Route index element={<Characters />} />
          <Route path="characters" element={<Characters />} />
          <Route path="characters/:id" element={<CharacterDetails />} />
          <Route path="spells" element={<Spells />} />
        </Route>
        <Route path="*" element={<ErrorPage />} />
      </>
    )
  )

  return (
    <RouterProvider router={router} />
  )
}

export default App
