import "./App.css";
import { useEffect, useState } from "react";

function App() {
  const [inputName, setInputName] = useState("");
  const [inputLastName, setInputLastName] = useState("");
  const [nationalCode, setnationalCode] = useState("");
  const [array, setArray] = useState({});
  function handle1() {
    if (inputName && inputLastName && nationalCode) {
      const newData = {
        Name: inputName,
        LastName: inputLastName,
        nationalCode: nationalCode,
      };
      setArray(newData);
      return console.log(newData);
    } else {
      return alert("لطفا تمامی فیلد ها را پر کنید");
    }
  }

  return (
    <div className="App">
      <input
        value={inputName}
        placeholder="Enter your name"
        onChange={(e) => setInputName(e.target.value)}
      />

      <input
        value={inputLastName}
        placeholder="Enter your last name"
        onChange={(e) => setInputLastName(e.target.value)}
      />

      <input
        value={nationalCode}
        placeholder="Enter your national code"
        onChange={(e) => setnationalCode(e.target.value)}
      />

      <button className="submit-button" onClick={handle1}>
        ارسال
      </button>
    </div>
  );
}
export default App;
