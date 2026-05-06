import { useEffect, useState } from "react";




function useDbouns<T>(value: T, time: number) {

    const [item, setItem] = useState<T>(value);


    useEffect(() => {
        
        const timer = setTimeout(() => {
            setItem(value)
        }, time)
        
        return () => {
            clearTimeout(timer)
        }

    }, [value, time])

  return item

}

export default useDbouns