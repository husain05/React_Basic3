function PlusButton(props){
    function plusClickHandler(){
       props.setCount(prev=>prev+1)
    }
    return(
        <div>
            <button onClick={plusClickHandler}>{props.plusbtn}</button>
        </div>
    )
}
export default PlusButton