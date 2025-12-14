import { useCallback, useState } from "react"

export const useFetch =  (url) => {
    const [currentMenus, setCurrentMenus] = useState<string[]>([])


    const handleShowMenu = useCallback(() => {
        console.log("handleShowMenu----", currentMenus)
        setCurrentMenus((pre) => [...pre, "data -new "])
        console.log("handleShowMenu----", currentMenus)
    }, [])


    return {
        currentMenus,
        handleShowMenu,
        setCurrentMenus
    }
}