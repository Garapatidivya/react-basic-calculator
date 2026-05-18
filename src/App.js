import { useState } from "react";
import './App.css';
function App() {

  const [value, setValue] = useState("");

  const buttons = [
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", "C", "←", "+",
                    "="
  ];

 const handleClick = (btn) => {

  if(btn === "C"){
    setValue("");
  }

  else if(btn === "←"){
    setValue(value.slice(0,-1));
  }

  else if(btn === "="){

    try{
      // eslint-disable-next-line
      setValue(eval(value).toString());
    }

    catch{
      setValue("Error");
    }

  }

  else{
    setValue(value + btn);
  }

};
  return (
    <div className="container">
      <div className="calculator">

        <div className="display">
          {value||0}
        </div>

        <div className="buttons">

          {buttons.map((btn,index) => (
  <button
    key={index}
    className={
      ["+", "-", "*", "/", "="].includes(btn)
        ? "operator"
        : ""
    }
    onClick={() => handleClick(btn)}
  >
    {btn}
  </button>
))}

        </div>

      </div>
    </div>
  );
}

export default App;