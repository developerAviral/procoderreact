
import AppleCounter from "./components/AppleCounter"
import Counter from "./components/Counter"

export default function App() {
    return (
    <div>
      {/*  <Counter counterName="Timer">
          <AppleCounter />
        </Counter>  */}
         
         { true ? <Counter counterName="Timer" /> : <AppleCounter /> }   {/* Conditional Rendering */}
       
    </div>
  )
}
