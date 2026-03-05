import { Route, Routes } from "react-router-dom";
import Header from "./componentes/Header.jsx";
import Home from "./pages/home";
import Produtos from "./pages/produtos";
import Contato from "./pages/contato";

function App() {
  return (
    <div>
      <Header/>
      <Routes>    
        <Route path="/" element={<Home/>}/> 
        <Route path="/produtos" element={<Produtos/>}/>
        <Route path="/contato" element={<Contato/>}/>

      </Routes>

    </div>
  )
}

export default App;