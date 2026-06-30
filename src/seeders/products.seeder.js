import db from '../config/firebase.js';
import { collection, addDoc } from "firebase/firestore";
const productsCollection = collection(db, "products");

const productsSeeders = [
  {
    title: "Crepúsculo",
    description: "El romance entre una adolescente y un vampiro",
    price: 24000,
    stock: 8,
  },
  {
    title: "Los Juegos del Hambre",
    description: "Una joven lucha por sobrevivir en un torneo mortal",
    price: 19000,
    stock: 2,
  },
  {
    title: "Bajo la Misma Estrella",
    description: "Dos adolescentes enfrentan el amor y la enfermedad",
    price: 22000,
    stock: 5,
  },
  {
    title: "Divergente",
    description: "Una joven descubre que no encaja en ninguna facción",
    price: 15000,
    stock: 8,
  },
  {
    title: "Percy Jackson y el Ladrón del Rayo",
    description: "Un adolescente descubre que es hijo de un dios griego",
    price: 14000,
    stock: 3,
  },
];

const createProducts = () => {
    productsSeeders.forEach(async (product) => {
        await addDoc(productsCollection, product);
    });
};

createProducts();