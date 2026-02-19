import { Component } from "react";
class Useclass extends Component
{
    constructor(props)
    {
        super(props);
    }
    componentDidMount()
    {
        console.log(this.props.name+"compound did mount ")
    }
    render()
   
    {
         console.log(this.props.name+"child render")
        return(<div>
          
        </div>)
    }
}
export default Useclass;