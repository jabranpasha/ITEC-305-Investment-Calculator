import Header from "./Components/Header";
import UserInput from "./Components/UserInput";
import { useState} from 'react';

function App() {
  const [userInput, setUserInput] = useState({
    initialInvestment: 10000,
    annualInvestment: 300,
    expectedReturn: 5.5,
    duration: 12,
  });
     
  return (

    <>
      <Header />
      <UserInput />
    </>
  );
}

export default App;
