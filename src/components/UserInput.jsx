export default function UserInput({ labelText, inputId, onChangeValue, inputValues }) {


    return (
        <div>
            <label htmlFor={inputId} >{labelText}</label>
            <input id={inputId} type="number" onChange={(event) => onChangeValue(event.target.value, inputId)} value={inputValues[inputId]}/>
        </div>
    );
}