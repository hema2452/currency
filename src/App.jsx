import React from 'react'
import Inputbox from './components/Inputbox'
import usecurrencyData from './api/usecurrencyData'
import { useState } from 'react';

function App() { 

  const [amount,setAmount] = useState();
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr") ;
  const [convertedAmount, setConvertedAmount] = useState(0)
  
  const  data = usecurrencyData(from);
  const options = Object.keys(data);
  

  const convert = () => {
    setConvertedAmount(amount * data[to]);
    // console.log(amount)
    console.log(data[to]);
  }

  const swap = () =>{
    setFrom(to)
    setTo(from)   
    setAmount(convertedAmount)
    setConvertedAmount(amount)
  }


  return (
    <div className="main-div">
      <h3>Currency Converter</h3> 
      <form onSubmit= { (e) => {
        e.preventDefault();
        convert();
      }}> 
          <Inputbox 
              label = "From" 
              amount = {amount}
              placeholder ="amount"
              options = {options}
              onCurrencyChange = {(currency) => 
                setFrom(currency)
              }
              onAmountChange = {(amount) => setAmount(amount)}
              selectedCurrency = {from}
          />
          <div>
            <button className='swap' onClick={swap}>swap</button>
          </div>

          <Inputbox 
          label = "To" 
          amount ={convertedAmount} 
          options={options}      
          onCurrencyChange = {(currency) => 
            setTo(currency)
          }
          selectedCurrency = {to}
          />
          <div>
            <button className='convert'>Convert {from} to {to}</button>
          </div>    

      </form> 
     
     
     
    </div>
   
   

  )
}

export default App

