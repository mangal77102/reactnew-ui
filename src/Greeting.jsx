// function Greeting({onClick}){
//     return(
//        <button onClick={onclick}>click me</button>
//     );
// }

// export default Greeting;

function Greeting(props)
{
    function sayhello()
{
    console.log("code excuted success")
}
    return(
        <div>
    <h1>hello {props.name}</h1>
    <button onClick={sayhello}>{props.text}</button>
    </div>
    );
}

export default Greeting;