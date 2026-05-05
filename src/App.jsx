import Header from "./components/Header"
import Result from "./components/Result";
import UserInput from "./components/UserInput";

import { useState } from "react";

function App() {
  const [userInput, setUserInput] = useState({
    initialInvestment: 1000,
    annualInvestment: 4000,
    expectedReturn: 7,
    duration: 10
  });

  const isValidInput = userInput.duration >= 1;

  function handleChange(inputIdentifier, newValue) {
    setUserInput(prevUserInput => {
      return {
        ...prevUserInput,
        [inputIdentifier]: +newValue
      }
    })
  }

  return (
    <>
      <Header />
      <UserInput userInput={userInput} onChangeInvest={handleChange} />
      {!isValidInput && <p className="center">Please enter a duration greater than zero.</p>}
      {isValidInput && <Result input={userInput} />}
    </>
  )
}

export default App
