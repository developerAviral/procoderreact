import { createRoot } from 'react-dom/client'
import "./style.css"
import React from 'react'

function Card(props){
    const { title,image,brand,price} = props
    return(
        <div className='card' >
            <img src={image} alt="iphone" />
            <div className='card-content'>
                <h3>{title}</h3>
                <p>{brand}</p>
                <p><b>${price}</b></p>
            </div>
        </div>
    )
}

function Card2(){
    return(
        <h2>Hello from card 2</h2>
    )
}

const container = [Card(1),Card(2),Card(3),Card(4),Card(5)]
const root = createRoot(document.getElementById('root'))



fetch('https://dummyjson.com/products')
.then(res => res.json())
.then((data)=> {
    console.log(data);
    const container2 = <div className="container">
         {data.products.map((product)=>{
         return(
            <Card key={product.id} title={product.title} image={product.thumbnail} brand={product.brand} price={product.price} />
         )
         })}
         </div>
       


// root.render(<div className='container'>{container2}</div>)

 //React mandatory properties
 /*   root.render({
        $$typeof: Symbol.for('react.element'),
        type: Card,
        ref: null,
        props: {
            title: 'iPhone 13'
        }
    })*/

  //React render using createElement
  
  /*root.render(React.createElement(Card,{
            key: '12', 
            title: 'iPhone 18', 
            thumbnail: "product.thumbnail",
            brand: "product.brand", 
            price: "product.price"
    }))*/

   //React render using createElement in new way
   root.render(container2)

});