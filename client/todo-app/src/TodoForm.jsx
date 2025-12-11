
// import React, {useState , useEffect} from 'react'

// const TodoForm = () => {

//   const [text, setText] = useState("");
//   const [storeData, setStoreData] = useState([]);

//     //  Get Data To MongoDB 
//     const getTodos = async ()=>{
//       const res = await fetch("http://localhost:3000/getdata");
//       const data = await res.json();
//       setStoreData(data)
//       console.log("Fetched Data ===>", data);
//     }

//       // Component render hote hi getTodos chaly
//      useEffect(() => {
//         getTodos()
//     }, [])

//     //  Add Data To Backend
//   const addText = async ()=>{
//     if (!text) return(alert("Please Enter Todo"));

//     const response = await fetch("http://localhost:3000/add", {
//       method: "POST",
//       headers:{
//         "Content-Type": "application/json"
//       },
//       body:JSON.stringify({task:text})
//       });
  
//       const result = await response.json()
//       console.log(result);
//        setText("");
//        getTodos(); // Refresh UI 
//       }    

//   return (
//     <div>
//           <h1>Todo Form</h1>
//         <input type="text" name="" id="text"
//         value={text}
//          onChange={(e)=>(setText(e.target.value))} />
//         <button onClick={addText}>Add Text</button>

//         <h1>Todo Lists</h1>
//         <ul>
//           {storeData.map((item, index)=>(
//              <li key={index}>{item.task}</li>
//            ))}
//         </ul>
//     </div>
//   )
// }

// export default TodoForm