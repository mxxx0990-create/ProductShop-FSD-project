import { useRef } from "react";
import { useStor } from "../../../../entities/modal/store";
import ProdutCard from "../../../../entities/product/ui/ProductCard";
import ProductBaner from "./ProductBanner";

function ProductList() {

    const { filtred } = useStor()

    // создание useRef
    const listRef = useRef<HTMLDivElement>(null)

    // Кнопка Скрол в лево
    const scrollLeft = () => {
        listRef.current?.scrollBy({ left: -308, behavior: 'smooth' })
    }

    // Кнопка Скрол в право
    const scrollRight = () => {
        listRef.current?.scrollBy({ left: 308, behavior: 'smooth' })
    }


    return (
        <>
            

            <div className="flex flex-shrink-0  gap-5 max-w-screen overflow-hidden">



                <ProductBaner />



                <div className="relative flex-1 min-w-0 ">
                    <button className="absolute top-40 left-0 z-10 cursor-pointer text-3xl px-3  pb-2 shadow bg-white rounded-full" onClick={scrollLeft}>  {`<`} </button>

                    <div ref={listRef} className=" relative flex gap-5 overflow-hidden">

                        {

                            filtred.map(item => (
                                <ProdutCard key={item.id} data={item} />
                            ))
                        }



                    </div>
                    <button className="absolute top-40 right-0 z-10 cursor-pointer text-3xl px-3 pb-2 shadow bg-white rounded-full" onClick={scrollRight}> {`>`}  </button>
                </div>
            </div>
        </>
    )
}

export default ProductList