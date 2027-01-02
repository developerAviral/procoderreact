import { useState } from 'react'
import Header from "./components/Header"
import './App.css'
import SearchBar from "./components/SearchBar"
import SelectMenu from "./components/SelectMenu"
import CountriesList from "./components/CountriesList"

const App = () => {
    const[query, setQuery] = useState('')
    return (
        <>
         <Header />
         <main>
            <div className="search-filter-container">
                <SearchBar setQuery={setQuery} />
                <SelectMenu />
            </div>
         </main>
         { query ==='unmount' ? '' : <CountriesList query={query}/>
 }       </>
    )
}
export default App 