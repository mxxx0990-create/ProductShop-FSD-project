import type { IProduct } from "../../modal/productInterface";
import { useStor } from "../../modal/store";


interface ProductCardProps {
    data: IProduct;
}


function ProdutCard({ data }: ProductCardProps) {

    const { addToCart, addToFavorite } = useStor()

    // для проверка избренный чтобы потом изиенить кнопку
    const favorite = useStor((state) => state.favorits)
    const isFavorite = favorite.some(s => s.id === data.id)

    return (
        <>
            <div className="hover:scale-103 transition-all  w-72 rounded-xl  flex flex-col items-center justify-center hover:shadow hover:shadow-slate-300 pb-4 duration-300 ease-in">
                <div className=" bg-[#F3F5F4] w-72 h-60 flex items-center justify-center rounded-xl ">
                    <img src={data.image} alt="..."
                        className="w-41 h-41 " />
                </div>
                <div className="">
                    <p className="text-center text-gray-300 pt-5 pb-2">{data.category.toLocaleUpperCase()}</p>
                    <h3 className="text-lg text-center font-medium pb-2  line-clamp-1  duration-200 ease-in">{data.title}</h3>
                    <p className="text-center pb-2">⭐{data.rating.rate} | {data.rating.count} <span className=" text-gray-300">Reviews</span> </p>
                </div>
                <p className="text-center font-medium text-xl text-red-500 ">${data.price}</p>
                <button onClick={() => addToCart(data)}
                    className="bg-green-500 rounded-4xl mt-4 w-32 h-10">
                    Add to Cart
                </button>

                <button onClick={() => addToFavorite(data)}>{ isFavorite ? '❤️' : '🤍'}</button>

            </div>
        </>
    )
}

export default ProdutCard