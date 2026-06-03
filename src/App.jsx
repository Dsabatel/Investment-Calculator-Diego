import { useState } from "react";
import UserInput from "./components/UserInput"

// const INITIAL_INPUTS = {
//   initialInvestment: 0,
//   annualInvestment: 0,
//   expectedReturn: 0,
//   duration: 0
// };

// function derivedInputs(userInput) {

// }

function App() {
  // const [userInput, setUserInput] = useState({});

  // const inputs = derivedInputs(userInput);

  return (
    <main>
      <section id="user-input">
        <div className="input-group">
          <UserInput labelText="INITIAL INVESTMENT" inputId="initialInvestment" />
          <UserInput labelText="ANNUAL INVESTMENT" inputId="annualInvestment" />
        </div>
        <div className="input-group">
          <UserInput labelText="EXPECTED RETURN" inputId="expectedReturn" />
          <UserInput labelText="DURATION" inputId="duration" />
        </div>
      </section>
      <section>

      </section>
    </main>
  )
}

export default App
