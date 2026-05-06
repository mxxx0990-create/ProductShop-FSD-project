import CartPage from "../../../../entities/cart/ui/CartPage";
import { useStor } from "../../../../entities/modal/store";


function CartList() {

    const {cart} = useStor()


    return(
        <>
        
        <div>
            {
                cart.map(items =>
                    <CartPage key={items.id} dataCart={items}/>
                )
            }
        </div>
        
        </>
    )

}

export default CartList