import React from "react";
import Useclass from "./Useclass";
class UserClass extends React.Component
{ 
    constructor(props){
        console.log("parent contructor")
        super(props);
this.state=
{
    count:0

};
}
componentDidMount()
{
    console.log("compound did mount")
}
    render()
    {
        console.log("parent render")
        return(<div className="details">
            <h1>count:{this.state.count}</h1>
            <button onClick={()=>
                {
                    this.setState({
                        count:this.state.count+1
                    })
                }
            }></button>
            <h2>Designation:Software Deveoloper</h2>
            <h3>Age:21</h3>
            <Useclass name={"first"}/>
             <Useclass name={"second"}/>
        </div>)
    }
}
export default UserClass;