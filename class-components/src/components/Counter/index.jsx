import React, {Component} from "react"
class ClickCounter extends Component{
    state = {count:0}


     OnIncrement= () => {
       
            // count=count+1;

            this.setState(prevState =>
            {
                return{count:prevState.count+1}
            }

            )
       
    }

    OnDecrement=() =>{
        // count=count-1;
        this.setState(prevState=>{
            return{count:prevState.count-1}
        })

    }
    OnReset=() =>{
        // count=0;
        this.setState({count:0})

    }
    render(){
        const {count}=this.state

        return(

            <div>
                <h1>Counter</h1>
                <p>{count}</p>

                <div>
                    <button onClick={this.OnIncrement}>increase </button>
                    <button onClick={this.OnDecrement}>Decrease </button>
                    <button onClick={this.OnReset}>Reset </button>


                </div>
            </div>

        )
    }
}
export default Counter