import React, { useEffect, useState } from "react";
import ItemDetail from "./ItemDetail";
import { useParams } from "react-router-dom";
import LoaderComponent from "./LoaderComponent";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase/config";


// Mock temporal (mismo que en ItemListContainer)
const MOCK_PRODUCTS = [
  {  id: "1",  
     name: "Cuaderno A5",
     description: "Cuaderno rayado tamaño A5.",
     stock: 10,
     price: 20000,
     img: "../img/cuaderno.png",
     category: "cuadernos"},
            

  {  id: "2",
     name: "Lapicera Azul",
     description: "Lapicera tinta azul, punta fina.",
     stock:25,
     price: 8000,
     img: "../img/lapiceraparker.png" ,
     category: "lapiceras"},
     

  {  id: "3",
     name:"Agenda 2026",
     description: "Agenda anual con tapa dura.",
     stock: 5, 
     price: 30000,
     img: "../img/agenda2026.png" ,
     category: "agendas"},

     {  id: "4",  
     name: "Cuaderno A5",
     description: "Cuaderno liso tamaño A5.",
     stock: 10,
     price: 20000,
     img: "../img/cuaderno2.png",
     category: "cuadernos"},
            

  {  id: "5",
     name: "Lapicera Azul",
     description: "Lapicera tinta azul, punta fina.",
     stock:25,
     price: 8000,
     img: "../img/lapicera2.png" ,
     category: "lapiceras"},
     

  {  id: "6",
     name:"Agenda 2026",
     description: "Agenda anual con tapa dura, bicolor",
     stock: 5, 
     price: 30000,
     img: "../img/agenda2.png" ,
     category: "agendas"},

     {  id: "7",  
     name: "Cuaderno A5",
     description: "Cuaderno cuadriculado tamaño A5.",
     stock: 10,
     price: 20000,
     img: "../img/cuaderno3.png",
     category: "cuadernos"},
            

  {  id: "8",
     name: "Lapicera Negra",
     description: "Lapicera tinta negra, con estuche.",
     stock:25,
     price: 10000,
     img: "../img/lapicera3.png" ,
     category: "lapiceras"},
     

  {  id: "9",
     name:"Agenda 2026 Personalizada",
     description: "Agenda anual personalizada a su gusto.",
     stock: 5, 
     price: 50000,
     img: "../img/agenda3.png" ,
     category: "agendas"},
];

const ItemDetailContainer = () => {
  const { id } = useParams(); 
  const [detalle, setDetalle] = useState({});
  const [cargando, setCargando] = useState(false);
  const [invalido, setInvalido] = useState(false);

   //FIREBASE

  useEffect(() => {
    setCargando(true);

    const docRef = doc(db, "Libreria", id); 
    //trae documentos
    getDoc(docRef)
      .then((res) => {
        if (res.exists()) {
          setDetalle({ id: res.id, ...res.data() });
        } else {
          setInvalido(true);
        }
      })
      .catch((error) => console.error("Error al obtener documento:", error))
      .finally(() => setCargando(false));
  }, [id]);
    
  
  //PROMESA
 // useEffect(() => {
 //   const found = MOCK_PRODUCTS.find(p => p.id === itemId);
 //   setProduct(found);
 // }, [itemId]);

 // if (!product) return <p>Producto no encontrado</p>;

  if (invalido) {
    return (
      <div className="text-center mt-5">
        <h1>El producto no existe 😢</h1>
        <a href="/" className="btn btn-dark mt-3">
          Ir al Home
        </a>
      </div>
    );
  }

  return (
    <>
      {cargando ? <LoaderComponent /> : <ItemDetail product={detalle} />}
    </>
  );
};

export default ItemDetailContainer;