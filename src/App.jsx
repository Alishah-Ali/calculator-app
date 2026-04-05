import Input from "./component/input";
import Kgbutton from "./component/button";
import Container from "./component/container";
import { useState } from "react";

export default function App(){
 
  const[value,setvalue] = useState("");

  const onclick = (buttontext)=>{
      if(buttontext === 'C'){
          setvalue("")
      }  
        else if(buttontext === '='){
          const result = eval(value)
          setvalue(result)
        }    
        else{
          const newD = value+buttontext;
          setvalue(newD)
        }    
  }

  return (
    <Container>
      <Input value={value}/>
      <Kgbutton click={onclick}/>
    </Container>
  );

}