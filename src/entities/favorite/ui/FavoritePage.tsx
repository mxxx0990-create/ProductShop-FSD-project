import { useStor } from "../../modal/store";
import type { IProduct } from "../../modal/productInterface";

interface ProductFavorit{
    dataFavorite: IProduct
}



function FavoritePage({dataFavorite}: ProductFavorit) {


    return(
        <>
        
        <div>
             <div>
                    <img src={dataFavorite.image} alt="..." />
                </div>

                <div className="">
                    <p className="text-center text-gray-300 pt-5 pb-2">{dataFavorite.category.toLocaleUpperCase()}</p>
                    <h3 className="text-lg text-center font-medium pb-2  line-clamp-1  duration-200 ease-in">{dataFavorite.title}</h3>
                    <p className="text-center pb-2">⭐{dataFavorite.rating.rate} | {dataFavorite.rating.count} <span className=" text-gray-300">Reviews</span> </p>
                </div>
                <p className="text-center font-medium text-xl text-red-500 ">${dataFavorite.price}</p>
        </div>
        
        </>
    )
}

export default FavoritePage