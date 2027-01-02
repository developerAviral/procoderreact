import React, { useEffect, useState } from 'react'
//import countriesData from '../countriesData'
import CountryCard from './CountryCard'

export default function CountriesList({query}) {
  const [countriesData, setCountriesData] = useState([])

  useEffect(() => {
  fetch(
    'https://api.restcountries.com/countries/v5',
    { headers: { 'Authorization': 'Bearer rc_live_2ed65652e6f14f5e9891c72d89a3d90b' } }
   )
   .then((res) => res.json())
   .then((data) => {
    setCountriesData(data.data.objects)
   })

   const intervalId = setInterval(() => {
    console.log('Interval running')
   }, [1000])

   return () => {
    console.log('CountriesList component unmounted') // used during cleanup phase of useEffect. It is used to clean up any side effects that may have been created by the component. For example, if the component sets up an event listener, the cleanup function can remove that listener when the component is unmounted.
    clearInterval(intervalId) // used to clear the interval when the component is unmounted. This is important to prevent memory leaks and unexpected behavior in the application.  
  }
  },[]) // If we pass empty erray it execute only once when the component is mounted. Empty erray is dependency array. If we pass any variable in the array then it will execute when that variable is changed.

    /** We use react hook useEffect() instead of if statement for fetch 
  if(countriesData.length === 0) {
  fetch(
    'https://api.restcountries.com/countries/v5',
    { headers: { 'Authorization': 'Bearer rc_live_2ed65652e6f14f5e9891c72d89a3d90b' } }
   )
   .then((res) => res.json())
   .then((data) => {
    setCountriesData(data.data.objects)
    console.log(data.data.objects)
   })
  } */

  return( 
    <>
      <div className="countries-container">
        {  
          countriesData
            .filter((country) => 
              country.names.common.toLowerCase().includes(query)
            )
            .map((country) => {
              return (
              <CountryCard 
                key={country.names.common} 
                name={country.names.common} 
                population={country.population} 
                region={country.region} 
                capital={country.capital?.[0]} 
                flag={country.flag.url_svg} 
              />
            );
        })
      }
      </div>
    </>
  )
}