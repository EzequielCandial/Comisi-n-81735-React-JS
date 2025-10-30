import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import ItemListContainer from "./components/ItemListContainer";
import NavBar from "./components/NavBar";
import ItemDetailContainer from "./components/ItemDetailContainer";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Error from './components/Error';
//importar al provedor para dar acceso al contexto
import { CartProvider } from "./context/CartContext";
import CartContainer from "./components/CartContainer";
import Checkout from "./components/Checkout";
function App() {


  return (
    <BrowserRouter>
      <CartProvider>
        <NavBar/>
        <main style={{ padding: "1rem" }}>
          <Routes>
            <Route path="/" element={<ItemListContainer mensaje="Bienvenidos a Libreriamdp"/>} />
            <Route path="/category/:type" element={<ItemListContainer mensaje="Estas en las categorias" />} />
            <Route path="/item/:id" element={<ItemDetailContainer />} />
            <Route path="/cart" element={<CartContainer />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="*" element={<Error/>}/>
            
          </Routes>
        </main>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
