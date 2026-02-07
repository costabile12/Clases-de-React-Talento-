import { useState, useEffect } from "react"

// const CAT_PREFIX_IMAGE_URL = "https://cataas.com";

// CUSTOMHOOK -> siempre empizan con "use..."
export function useCatImage ({fact}) {
  const [imageUrl, setImageUrl] = useState()

  // para recuperar la imagen cada vez que cambie el texto
  useEffect(() => {
    if (!fact) return
    // Obtengo la primera palabra
    // const firstWord = fact.split(' ')[0]
    // Las tres primeras palabras
    const threeFirstWords = fact.split(' ', 3).join(' ')
    // o
    // const firstThreeWords = fact.split(' ').slice(0,3).join(" ")

    fetch(`https://cataas.com/cat/says/${threeFirstWords}?size=50&color=red&json=true`)
      .then(res => res.json())
      .then(response => {
        const { url } = response
        setImageUrl(url)
      })
  }, [fact])

  return {imageUrl}

}