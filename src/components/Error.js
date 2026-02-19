import { useRouteError } from "react-router-dom";

const Error=()=>
{
    const err=useRouteError();
    console.log(err)
    return(
     <div>
    <h1>Error..</h1>
    <h2>Page not found..</h2>
    <h3>{err.status}</h3>
    </div>
    );
}
export default Error;