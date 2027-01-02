import React, { useState } from 'react'
import countriesData from '../countriesData'
import CountryCard from './CountryCard'

export default function CountriesList({query}) {

  return( 
    <>
      <div className="countries-container">
        {  
          countriesData.filter((country) => country.name.common.toLowerCase().includes(query)).map((country) => {
          return <CountryCard key={country.name.common} name={country.name.common} population={country.population} region={country.region} capital={country.capital?.[0]} flag={country.flags.svg} />
        })}
      </div>
    </>
  )
}