function ResetButton(props){
 function resetClickHnadler(){
       props.setCount(0)
    }
    return(
        <div>
            <button onClick={resetClickHnadler}>Reset</button>
        </div>
    )}
export default ResetButton