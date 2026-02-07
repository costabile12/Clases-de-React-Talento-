import { Card } from "./Card";

export const ContainerCard = () => {

    const cardsData = [
        {
            title: "Apple Watch Series 7",
            description: "GPS, Aluminium Case, Starlight Sport",
            imageUrl: "https://m.media-amazon.com/images/I/71bf9IpGjtL._AC_UY218_.jpg",
            price: 599.00,
            ranking: 5.0
        },
        {
            title: "Samsung Galaxy Watch 4",
            description: "Classic, 46mm, Silver",
            imageUrl: "https://m.media-amazon.com/images/I/81Zt42ioCgL._AC_UY218_.jpg",
            price: 349.99,
            ranking: 4.5
        },
        {
            title: "Fitbit Versa 3",
            description: "Health & Fitness Smartwatch",
            imageUrl: "https://m.media-amazon.com/images/I/71Swqqe7XAL._AC_UY218_.jpg",                 
            price: 229.95,
            ranking: 4.2
        },
        
    ]

    return(
        <div class="container mx-auto p-4 ">
            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3  gap-6">
                {cardsData.map((card,index) => (
                    <Card 
                    key={index +1}
                    imageUrl={card.imageUrl}
                    title={card.title}
                    description={card.description}
                    price={card.price}
                    ranking={card.ranking}/>
                ))}
            </div>
        </div>
    )
}