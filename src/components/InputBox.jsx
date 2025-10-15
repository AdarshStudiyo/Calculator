import styles from "./InputBox.module.css";

function InputBox({ displayCalValue }) {
  return <input type="text" name="cal" className={styles.display} value={displayCalValue} readOnly></input>;
}

export default InputBox;
