import React from 'react'
import countriesData from '../countriesData'
import CountryCard from './CountryCard'

export default function CountriesList() {
  const countries = countriesData.map((country) => {
   return <CountryCard key={country.name.common} name={country.name.common} population={country.population} region={country.region} capital={country.capital?.[0]} flag={country.flags.svg} />
  })
  console.log(countries)
  return( 
    <div className="countries-container">
     { countries}
    </div>
  )
}
