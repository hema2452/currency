import React from 'react'
import './inputbox.css'

function Inputbox({
    label,
    amount,
    // amountDisabled = false,
    onAmountChange,
    onCurrencyChange, 
    options = [], 
    selectedCurrency = "inr",  
   
 }){
 
    
  return (
    <div className='container'> 
        <div className="label-container">
            <label htmlFor="">{label}</label>
            <input 
                type="number" 
                name="" 
                id="" 
                placeholder = "0"
                value = {amount}
                onChange = {(e) => onAmountChange && onAmountChange(Number(e.target.value)) }
                
            />
        </div>        
       
        <div className="options-container">
            <span>Currency type</span>
            <br />
            <select className='select-container'
            name="" 
            id="" 
            value = {selectedCurrency}
            onChange = {(e) => {onCurrencyChange && onCurrencyChange(e.target.value)}}
            > 
            {options.map((element) => (
                <option 
                key ={element} 
                value={element}
                > 
                {element} 
                </option>
            ))}
            </select>
        </div>

    

    </div>
  )
}

export default Inputbox
