import {useState,useEffect} from "react"



function useCurrencyInfo(currency)
{
    const [data,setDate]=useState({});
    
    useEffect(()=>{
        if(!currency) return ;
        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
        .then((res)=>res.json())
        .then((res)=>setDate(res[currency]))
        .catch((err)=>console.log(err));
    },[currency])
    console.log(data);
    return data;
}

export default useCurrencyInfo;

async function getData(currency)
{
    try{
        const res=await fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
        const data=await res.json();
        console.log(data);
    }
    catch(err){
        console.log("There is an error while fecthing the data may be network issue or reated to your api url",err);
    }
}
getData("usd");