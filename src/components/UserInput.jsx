export default function UserInput({ labelText, inputId }) {
    return (
        <div>
            <label htmlFor={inputId} >{labelText}</label>
            <input id={inputId} type="number" />
        </div>
    );
}