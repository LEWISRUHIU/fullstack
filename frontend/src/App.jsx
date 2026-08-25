
import { BrowserRouter, Route, Routes } from 'react-router'
import Products from './pages/Product'


function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Products/>}/>

    </Routes>
    </BrowserRouter>
  )
}

export default App