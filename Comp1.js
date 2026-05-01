//functional component
import React, { useState } from 'react'

function Comp1(props) {
    
  return (
    <div >
         <h1>{props.ecom.name}</h1>
         <h3>price is {props.ecom.price}</h3>
    </div>
  );
}

export default Comp1
