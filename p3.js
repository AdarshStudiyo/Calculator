/*
Concepts:
1. always check (),{} and add return function in map function.

2.readOnly feature enables us to work with the given value not entered by the user mannually.
->required feature enables us to write a data in the input section rather then leaving it blank.

3.if return have any javascript function and it have to return an parameter to another function outside the return then it have to be passed by annoymous function having its parameter.
For example:
->parent
const onButtonClick=(buttonText)=>{
  console.log(buttonText);
  }

->Child
<button onClick={()=>onButtonClick(numbers)}>{numbers}</button>   

4.Making input bax having input values and making result of it:
function App(){
  const [calVal, setCalval] = useState([""]);
  const onButtonClick=(buttonText)=>{
    if(buttonText === "C"){
      setCalVal("");
    }
    else if(buttonText === "="){
      const result = eval();
      setCalVal(result);
    }
    else{
      const newDisplayValue = calVal + buttonText;
      setCalVal(newDisplayValue);  
    }
  }
}

5.eval(): is used to evaluate the operations.

*/