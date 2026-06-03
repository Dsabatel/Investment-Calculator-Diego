import { useState } from "react";
import UserInput from "./components/UserInput"
import ResultsTable from "./components/ResultsTable";

const INITIAL_INPUTS = {
  initialInvestment: 0,
  annualInvestment: 0,
  expectedReturn: 0,
  duration: 0
};

function derivedInputs(userInput) {
  // When writing { ...INITIAL_INPUTS, ...userInput }, 
  // JavaScript reads properties from left to right. 
  // First, it copies all the zeros from the existing property INITIAL_INPUTS. 
  // Then, if userInputit contains any modified properties (for example, duration: 5), 
  // that property replaces and overwrites the previous zero.
  let inputs = { ...INITIAL_INPUTS, ...userInput };
  return inputs
}

function App() {
  const [userInput, setUserInput] = useState(INITIAL_INPUTS);

  const inputs = derivedInputs(userInput);

  const isDurationValid = inputs.duration >= 1;;

  function handleChangeValue(newValue, inputIdentifier) {
    setUserInput((prevUserInput) => {
      return {
        ...prevUserInput,
        // The '+' symbol converts the input text into a valid number.
        [inputIdentifier]: +newValue
      };
    });
  }

  return (
    <main>
      <section id="user-input">
        <div className="input-group">
          <UserInput labelText="INITIAL INVESTMENT" inputId="initialInvestment" onChangeValue={handleChangeValue} inputValues={inputs} />
          <UserInput labelText="ANNUAL INVESTMENT" inputId="annualInvestment" onChangeValue={handleChangeValue} inputValues={inputs} />
        </div>
        <div className="input-group">
          <UserInput labelText="EXPECTED RETURN" inputId="expectedReturn" onChangeValue={handleChangeValue} inputValues={inputs} />
          <UserInput labelText="DURATION" inputId="duration" onChangeValue={handleChangeValue} inputValues={inputs} />
        </div>
        {!isDurationValid && (
          <p className="center">Please enter a duration greater than zero.</p>
        )}
      </section>
      <section>
        {isDurationValid && 
        <ResultsTable inputValues={userInput} /> }
      </section>
    </main>
  )
}

export default App
