import FavoritePage from "../../../../entities/favorite/ui/FavoritePage";
import { useStor } from "../../../../entities/modal/store";




function FavoriteList() {


    const {favorits} = useStor()

    return(
        <>
        
        <div>

        {
            favorits.map(items => 

                <FavoritePage key={items.id} dataFavorite={items} />
            )
        }

        </div>
        
        
        </>
    )
}

export default FavoriteList