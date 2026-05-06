import Search from "../../../features/search/ui/Sercher"
import { Link } from "react-router-dom"



function Header() {

    return(
        <>

        <div className="flex justify-between mb-8">
            <Link to="/"><img src="Logo.png" className="w-[150px] object-contain" alt="Logo" /></Link>

            <Search />

            <nav>
                <Link to="/cart">🪣</Link>
                <Link to="/favorite">❤️</Link>
            </nav>

        </div>

        </>
    )
}

export default Header