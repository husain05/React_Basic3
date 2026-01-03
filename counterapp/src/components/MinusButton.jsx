function MinusButton(props){
   function minusClickHandler(){
       props.setCount(prev=>prev-1)
    }
    return(
        <div>
            <button onClick={minusClickHandler}>{props.minusBtn}</button>
        </div>
    )
}
export default MinusButton
