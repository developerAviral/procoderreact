import React from 'react'

export const AppleBasket = ({appleCount, basketName}) => {
  return (
    <div className='apple-basket'>
        <h1>
            <span>{appleCount}</span> apples
        </h1>
        <p>{basketName}</p>
    </div>
  )
}
export default AppleBasket