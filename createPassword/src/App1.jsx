import React,{useState,useCallback} from "react"


function App1()
{
    const [password,setPassword]=useState("");
    const [length,setLength]=useState(8);  
    const [isNumAllowed,setIsNumAllowed]=useState(false);
    const [isCharAllowed,setCharAllowed]=useState(false);


    const passwordGenerator=useCallback(()=>{

        let pass="";
        let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

        if(isNumAllowed) str+="1234567890";
        if(isCharAllowed) str+="!@#$%^&*({})`";



        for(let i=1;i<length;i++)
        {
            let char=Math.floor(Math.random()*str.length);
            pass+=str.charAt(char);
        }

        setPassword(pass);

    },[length,isNumAllowed,isCharAllowed]);

    return (
        <>
            <div>
                <p>{password}</p>
                <button onClick={passwordGenerator}>Generate Password</button>
                <label htmlFor="">
                    <input type="range" 
                           min={8}
                           max={32}
                           value={length}
                           onChange={(e)=>setLength(e.target.value)}  
                    />Length:{length}
                </label>
                <label htmlFor="">
                    <input 
                        type="checkbox"
                        checked={isNumAllowed}
                        onChange={(e) => setIsNumAllowed(e.target.checked)}
                        

                    />Allow Numbers
                </label>
                <label htmlFor="" >
                    <input type="checkbox" 
                           checked={isCharAllowed}
                           onChange={(e) => setCharAllowed(e.target.checked)} 
                    />Allow Characters
                </label>
                

            </div>
        </>
    );
}
export default App1;




                   
