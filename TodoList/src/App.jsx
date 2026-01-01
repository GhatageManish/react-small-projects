import React,{ useState } from 'react'

function App() {
  
  const [inputVal, setInputVal] = useState("");
  const [list, setList] = useState(() => {
    
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  React.useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(list));
  }, [list]);
  
  function handleClick(e)
  {
    if(inputVal=="") return ;
    setList((prevValue)=>[
      ...prevValue,
      inputVal
    ]);
    setInputVal("")
    console.log(list)
  }
  function handleMe(e)
  {
    return setInputVal(e.target.value);
  }

  function handleDelete(index)
  {
    return setList((PrevValue)=>PrevValue.filter((val,i)=>i!=index))

  }

  return (
    <div>
      <p style={{textAlign:"center"}}>Todo List add what you want to do...</p>
      <input onChange={handleMe} type="text"  />
      <button onClick={handleClick} style={{backgroundColor:"orange",cursor:"pointer"}} type='button'>ADD</button>
      <button onClick={handleDelete}>DELETE</button>
      {list.map((val,index)=>
      <li key={index} >{val}<button onClick={()=>handleDelete(index)}>DELETE</button></li>
    )
    }
    </div>
  )
}

export default App   
 
