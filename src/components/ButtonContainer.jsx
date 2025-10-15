import styles from "./ButtonContainer.module.css";

function ButtonContainer({ newButtons }) {
  return (
    <>
      {newButtons.map((numbers) => {
        return(
        <button key={numbers} className={styles.buttonContainer} >{numbers}</button>
        )
      })}
    </>
  );
}

export default ButtonContainer;
