import { useState, useEffect } from "react";
import ItemList from "./ItemList";
import { useParams } from "react-router-dom";
import { collection, getDocs, query, where} from "firebase/firestore";
import { db } from "../firebase/config";

// Mock data temporal (después se conecta a Firebase)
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

  const ItemListContainer = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { type } = useParams();
  console.log('categoria: ', type)

  //FIREBASE  

      useEffect(() =>{
        setLoading(true);
     //   //conectarnos con nuestra conexion
        const prodCollection = type 
        ? query(collection(db, "Libreria"), where("category", "==", type))
        :collection(db, "Libreria")
     //   pedir los datos(documentos)
        getDocs(prodCollection)
         .then((res)=> {
                 // console.log(res.docs, 'res')
                 const list = res.docs.map((doc) =>{
                  return {
                        id: doc.id,
                     ...doc.data()
                  }
                 }) 
                  //console.log(list); 

                   setProducts(list);
})
         .catch((error) => console.error("Error al obtener productos:", error))
         .finally(() => setLoading(false));
}, [type]);

  //PROMESA
  

  // useEffect(() => {
  //setLoading(true);

  //setTimeout(() => {
  //  const filtered = categoryId
  //    ? MOCK_PRODUCTS.filter(p => p.category === categoryId)
  //    : MOCK_PRODUCTS;

   // setProducts(filtered);
   // setLoading(false);
 // }, 500);
//}, [categoryId]);


 // if (loading) return <p>Cargando productos...</p>;
 // if (products.length === 0) return <p>No hay productos en esta categoría</p>;

  return <ItemList products={products} />;
};

export default ItemListContainer;