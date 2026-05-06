import { useStor } from "../../../../entities/modal/store"


function ProductBaner() {

    const { product } = useStor()

    const photo = product.length > 0 ? product[1].image : ''

    return (
        <>

            <div className="bg-[#05422C] hover:scale-103 transition-all  w-95 rounded-xl  flex flex-col items-center justify-center hover:shadow hover:shadow-slate-300 pb-4 duration-300 ease-in">

                <div className="w-72 h-60 flex items-center justify-center rounded-xl">
                    <img src={photo} alt='...' className="w-41 h-41 " />
                </div>

                <h4 className="text-xl text-center text-white font-medium">
                    Shop our Best Sellers
                </h4>

                <p className="text-sm text-[#9BB3AB] text-center  pb-2 h-30 flex items-center w-54">
                    Lorem ipsum dolor sit amet consectetur. Ullamcorper ipsum varius lorem blandit lectus magnis feugiat.
                </p>

                <button className="bg-green-500 rounded-4xl mt-4 w-32 h-10">Link</button>
            </div>

        </>
    )
}

export default ProductBaner