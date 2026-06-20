
// import Greeting from "./Greeting";
// function App()
// {
  // const sayhello=()=>{
  //   alert("hello");
  // };
  // return <button onClick={sayhello}></button>;

// }
// export default App;
// import Greeting from "./Greeting";
  
//*******conditional rendering********
// function App()
// {
//    const age=12;
//    if(age<=18)
//    {
//     return <h1>not adult</h1>
//    }
//    return<h1>adult</h1>
// }
// export default App


//******ternary operator */
// function App()
// {
//   const isloggin=true;

//   return(
//     <div>
//     {isloggin ? <h1>welcome to the user</h1>:<h1>not logged</h1>}
//     </div>
//     );
// }
// export default App;

//******&& this will excuted when both condition are true */


function App()
{
  const islogged=false;
  return(
    <div>
    {islogged && <button>submit</button>}
    </div>
  );
}
export default App;