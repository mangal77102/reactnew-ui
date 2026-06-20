// function Render()
// {
//     const fruits=[];
//     return(
//         <div>
//             {
//                 fruits.map((fruit)=>(<li>{fruit}</li>))
//             }
//         </div>
//     );
// }
// export default Render;

//reacyt mostely uses the map( to render the list
//map ()loops through every item
// because dynamic UI

//render list with object
// function Render()
// {
//     const users=[{
//         id:1,name:'mangal',rollno:10
//     },
// {
//     id:2,name:'Ram',rollno:100

// },
// {
//     id:3,name:'parth',rollno:200
// }];
// return(
//     <div>
//     {users.map((user)=>(
//         <div key={user.id}> 
//             <h1>{user.name }</h1>
//             <h1>{user.id}</h1>
//         </div>
//     ))};
//     </div>
// );
// }
// export default Render;

//render multiple list


// function Render() {
//     const fruits = ['mango', 'chikoo', 'shitafal'];
//     const colors = ['blue', 'yellow', 'red'];
//     return (
//         <div>
//             <h1>fruits</h1>
//             <ul> 
//                 {fruits.map((fruit, index) => (<li key={index}>{fruit}</li>))}
//             </ul>


//             <h1>
//                 color
//             </h1>
//             <ul>
//                 {colors.map((color, index) => (<li key={index}>{color}</li>))}
//             </ul>
//         </div>
//     );
// }
// export default Render;

//Rendering List with Button

// function Render()
// {
//     const objs=[
//         {
//             id:1,
//             obj1:'laptop',
//         },
//         {
//              id:2,
//             obj1:'macbook',
//         },
//         {
//              id:3,
//             obj1:'anroid'
//         }
//             ];
//         const Buyobj=(name)=>{
//             alert(`${name} purchased`);
//         };

//     return (
//         <div>
//         {
//             objs.map((obj,index)=>(
//                 <div key={obj.id}>
//                     <h1>
//                         {obj.obj1}
//                     </h1>
//                     <button onClick={()=>
//                         Buyobj(obj.obj1)
//                     }>Buy</button>
//                 </div>
//             ))
//         }
//         </div>

//     );
// }
// export default Render;


function Render(props)

{
    return(
        <h1>hello,{props.name}</h1>
    )
}

export default Render;