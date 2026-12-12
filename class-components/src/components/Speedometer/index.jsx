import React, {Component} from "react";
class Speedometer extends Component{

    OnAccelerate=()=>{
        this.setState(prevState=>{
            return{count:Math.min(prevState.count+10,200)}
        })
    }
    OnApplybreak=()=>{
        this.setState(prevState=>{
            return{count:Math.max(prevState.count-10,0)}
        })
    }



    state={count:0}
    render(){
       const {count}=this.state
        return(
            <div>
                <img src="https://assets.ccbp.in/frontend/react-js/speedometer-img.png" height="150px" />
                <h2>Speed is {count} mph</h2>
                <p>Min Limit is 0mph, Max Limit is 200mph</p>
                <button onClick={this.OnAccelerate}>Accelerate</button>
                <button onClick={this.OnApplybreak}>Apply Brake</button>
            </div>
        )
    }
}
export default Speedometer;