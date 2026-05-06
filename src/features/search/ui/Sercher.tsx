import { useEffect, useState } from "react";
import { useStor } from "../../../entities/modal/store";
import useDbouns from "../../../shared/dbouns/Dbounse";




function Search() {

    const {setFiltred, setSearcher} = useStor()

    const [value, setValue] = useState<string>("")

    // Функсияи Dbouns
    const timer = useDbouns(value, 300);

    useEffect(() => {
        setSearcher(timer)
        setFiltred()
    }, [setSearcher, setFiltred, timer])
    

    return(
        <>
        
        <input 
        type="search"
        placeholder="Search..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="shadow-cyan-800"/>
        
        </>
    )


}

export default Search