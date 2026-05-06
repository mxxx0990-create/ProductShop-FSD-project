import { useStor } from "../../modal/store";
import type { ICart } from "../../modal/store";


interface ProductCart {
    dataCart: ICart
}
function CartPage({ dataCart }: ProductCart) {

    const { delletFromCart } = useStor()


    return (
        <>

            <div>
                <div>
                    <img src={dataCart.image} alt="..." />
                </div>

                <div className="">
                    <p className="text-center text-gray-300 pt-5 pb-2">{dataCart.category.toLocaleUpperCase()}</p>
                    <h3 className="text-lg text-center font-medium pb-2  line-clamp-1  duration-200 ease-in">{dataCart.title}</h3>
                    <p className="text-center pb-2">⭐{dataCart.rating.rate} | {dataCart.rating.count} <span className=" text-gray-300">Reviews</span> </p>
                </div>
                <p className="text-center font-medium text-xl text-red-500 ">${dataCart.price}</p>
                <button onClick={() => delletFromCart(dataCart.id)}>Delet</button>

            </div>


        </>
    )
}

export default CartPage