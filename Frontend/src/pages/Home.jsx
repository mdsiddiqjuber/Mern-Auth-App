import axios from "axios";
import { useEffect, useState } from "react";
import "./Home.css";
import { handleSuccess } from "../utils/toast";
import { useNavigate } from "react-router-dom";

export function Home() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  useEffect(() => {
    const getProductData = async () => {
      try {
        const response = await axios("http://localhost:8080/products", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("jwtToken")}`
          }
        });
        setProducts(response.data);
      }catch(error) {
        console.log(error.response);
      }
    }
    getProductData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("jwtToken");
    localStorage.removeItem("email");
    localStorage.removeItem("name");
    handleSuccess("Logout successful");
    setTimeout(() => {
      navigate("/login");
    }, 1000);
  }
  return (
    <>
      <p>Welcome, {localStorage.getItem("name")}!</p>
      {products && products.map((product, index) => (
        <ul key={index}>
          <li>Name: {product.name}</li>
          <li>Price: {product.price}</li>
        </ul>
      ))}
      <button onClick={handleLogout}>Logout</button>
    </>
  );
}