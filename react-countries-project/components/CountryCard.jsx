import React from 'react'

export default function CountryCard(props) {
  return (
    <a className="country-card" href={`/country.html?name=${props.name}`}>
       <img src={props.flag} alt={props.name} />
       <div className="card-text">
         <h3 className="card-title">{props.name}</h3>
         <p>
           <b>Population: </b>
           {props.population.toLocaleString('en-IN')}
         </p>
         <p>
           <b>Region: </b>{props.region}
         </p>
         <p>
           <b>Capital: </b>{props.capital}
         </p>
       </div>
    </a>
  )
}
