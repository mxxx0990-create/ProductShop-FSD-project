import { useEffect } from "react";
import { useStor } from "../../../entities/modal/store";
import ProductList from "./components/ProductList";



function HomePage() {

   const { fetchProduct } = useStor()

   useEffect(() => {
      fetchProduct()

   }, [])
  console.log("777", fetchProduct)

   return (
      <>

         <img src="Mask group.png" alt="..." className="mb-8"/>

         <main className="container mx-auto px-2">

            <ProductList />


         </main>

      </>

   )
}

export default HomePage