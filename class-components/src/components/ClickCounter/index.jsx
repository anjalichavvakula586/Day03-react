import React, {Component} from "react"
class ClickCounter extends Component{

    OnIncrement=()=>{
        this.setState(prevState=>{
            return{count:prevState.count+1}
        })

    }
   state={count:0};

    render(){
        const{count}=this.state

        return(

            <div>
                <h1>The Button Has been clicked <br /> {count} times</h1>
                <p>click the button to increase the count</p><br />
                <button onClick={this.OnIncrement}>Click Me</button>
            </div>
        )
    }
}
export default ClickCounter;