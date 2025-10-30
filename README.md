# LibreríaMDP – Ecommerce React

Proyecto final del curso **React JS – Coderhouse**.  
Aplicación web tipo e-commerce desarrollada con **React + Firebase**, simulando la experiencia de compra de una librería online.

Permite navegar productos, ver detalles, agregar al carrito, realizar compras y registrar órdenes en Firestore.


---

## 🚀 Tecnologías utilizadas

- React
- Vite
- React Router DOM
- Context API (manejo global del carrito)
- Firebase Firestore (base de datos)
- Bootstrap (estilos)
- JavaScript / JSX

---

## 🛒 Funcionalidades principales

- ✅ Listado de productos dinámico desde Firestore
- ✅ Filtro por categoría mediante URL params
- ✅ Detalle de producto con selector de cantidad (ItemCount)
- ✅ Carrito con Context API
- ✅ Ícono de carrito con contador de unidades
- ✅ Eliminación individual y vaciado total del carrito
- ✅ Cálculo de subtotales y total
- ✅ Formulario de checkout
- ✅ Registro de ordenes de compra en Firebase con ID
- ✅ Renderizado condicional (cargando, carrito vacío, stock, etc.)

---

## 📂 Estructura de componentes

src/
├─ components/
│ ├─ NavBar
│ ├─ CartWidget
│ ├─ ItemListContainer
│ ├─ ItemList
│ ├─ Item
│ ├─ ItemDetailContainer
│ ├─ ItemDetail
│ ├─ ItemCount
│ ├─ CartContainer
│ └─ Checkout
├─ context/
│ └─ CartContext
└─ firebase/
└─ config.js


---

## 🔥 Configuración de Firebase

Crear archivo en `src/firebase/config.js` con tus credenciales:

```js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "TU_AUTH_DOMAIN",
  projectId: "TU_PROJECT_ID",
  storageBucket: "TU_STORAGE_BUCKET",
  messagingSenderId: "TU_SENDER_ID",
  appId: "TU_APP_ID"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

---

## 🧠 Conceptos aplicados

- Componentes reutilizables  
- Hooks (useState, useEffect, useContext)  
- React Router para navegación sin recargas (SPA)  
- Context API para manejo global del carrito  
- Integración con Firestore  
- Validación de stock y cantidades  
- Buenas prácticas de arquitectura y separación por componentes  
