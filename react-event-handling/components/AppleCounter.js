import Button from "./Button"
import { LeftArrow, RightArrow } from "../assets/images"
import AppleBasket from "./AppleBasket"
import "./AppleCounter.css"
import {createRoot} from 'react-dom/client'

const root = createRoot(document.getElementById('root'))
const totalAppleCount = 10
let rightAppleCount = 0
let leftAppleCount = totalAppleCount - rightAppleCount
const AppleCounter = () => {
  const leftClickHandler = () =>{
    if(rightAppleCount > 0){
      rightAppleCount--
      leftAppleCount++
      root.render(<AppleCounter />)
    }
  }
  const rightClickHandler = () =>{
    if(leftAppleCount > 0){
      rightAppleCount++
      leftAppleCount--
      root.render(<AppleCounter />)
    }
  }

  return (
    <section>
        <AppleBasket appleCount={leftAppleCount} basketName="Basket 1"/>
        <Button clickHandler={leftClickHandler} imageUrl={LeftArrow} buttonName="Left Arrow"/>
        <Button clickHandler={rightClickHandler} imageUrl={RightArrow} buttonName="Right Arrow"/>
        <AppleBasket appleCount={rightAppleCount} basketName="Basket 2"/>
    </section>
  )
}
export default AppleCounter