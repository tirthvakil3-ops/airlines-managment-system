//class component
import React, { Component } from 'react'

class Comp2 extends Component {

    constructor(props) {
      super(props)
    
      this.state = {
         data2 : "tirth vakil",
         b : [1,2,3]
      }
    }
    
  render() {
    return (
      <div>
        <h2>{this.state.data2}</h2>
        <p>{this.state.b.join(', ')}</p>
      </div>
    )
  }
}
export default Comp2
