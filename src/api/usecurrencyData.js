import React, { useEffect } from 'react'
import { useState } from 'react'

const usecurrencyData = (currency) => {

    const [data,setData] =useState({});
    useEffect(()=>{
        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
        .then((res) => res.json())
        .then((dat) => setData(dat[currency]))
        
    } 
    ,[currency])
    return data

}

export default usecurrencyData
