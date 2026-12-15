import { createRoot } from 'react-dom/client'
import "./style.css"

function Card(key,title,image,brand,price){
    return(
        <div className='card' key={key}>
            <img src={image} alt="iphone" />
            <div className='card-content'>
                <h3>{title}</h3>
                <p>{brand}</p>
                <p><b>${price}</b></p>
            </div>
        </div>
    )
}

const container = [Card(1),Card(2),Card(3),Card(4),Card(5)]
const root = createRoot(document.getElementById('root'))



fetch('https://dummyjson.com/products')
.then(res => res.json())
.then((data)=> {
    console.log(data);
    const container2 = data.products.map((product)=>{
        return Card(product.id, product.title, product.thumbnail, product.brand, product.price)
    })

 root.render(<div className='container'>{container2}</div>)
});