import InputBox from "./components/InputBox";
import ButtonsContainer from "./components/ButtonsContainer";
import styles from "./App.module.css";
import { useState } from "react";

function App() {
  let [calVal, setCalVal] = useState([]);
  const onButttonClick = (buttonText) => {
    if (buttonText === "C") {
      setCalVal("");
    } else if (buttonText === "=") {
      const result= eval(calVal);
      setCalVal(result);
    } else { 
      const newDisplayValue = calVal + buttonText;
      setCalVal(newDisplayValue);
    }
  };

  return (
    <>
    <center>
      <div className={styles.calculator}>
        <InputBox displayCalValue={calVal} />
        <ButtonsContainer onButttonClick={onButttonClick} />
      </div>
    </center>
    </>
  );
}

export default App;
