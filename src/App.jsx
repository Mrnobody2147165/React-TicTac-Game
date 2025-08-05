import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [data, setData] = useState(Array(9).fill(null));
  const [turn, setTurn] = useState(false);

  const checkWinner = () => {
    const winPatterns = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6]
    ];

    for(let j = 0; j < winPatterns.length; j++) {
      const [a, b, c] = winPatterns[j];
    if(data[a] && data[a] === data[b] && data[a] === data[c]) {
        return data[a];
      }
    }
  };

  const winner = checkWinner();
useEffect(() => {
    if (winner) {
      alert(`Player ${winner} wins!`);
    }
  }, [winner]); 
  const handleReset = () => {
     setData(Array(9).fill(null));
     setTurn(false);
  }
 
   const handleClick = (index) => {
   const copystate = [...data];
    if(copystate[index] === null){
      if(turn) {
       copystate[index] = "X";
      } else {
       copystate[index] = "O";
      };
      setData(copystate);
      setTurn(!turn);
    }
    else {
      alert("This box is already filled!");
    }
  }

  return (
    <>
      <h1>Tic Tac Toe</h1>
      <button className="reset-button" onClick={handleReset}>Reset</button>
      <div className="box">
        <div className="box-content">
          <div className="row">
            <button className="box-button" onClick={() => handleClick(0)}>{data[0]}</button>
              <button className="box-button" onClick={() => handleClick(3)}>{data[3]}</button>
              <button className="box-button" onClick={() => handleClick(6)}>{data[6]}</button>
            </div>
            <div className="row">
              <button className="box-button" onClick={() => handleClick(1)}>{data[1]}</button>
              <button className="box-button" onClick={() => handleClick(4)}>{data[4]}</button>
              <button className="box-button" onClick={() => handleClick(7)}>{data[7]}</button>
            </div>
            <div className="row">
              <button className="box-button" onClick={() => handleClick(2)}>{data[2]}</button>
              <button className="box-button" onClick={() => handleClick(5)}>{data[5]}</button>
              <button className="box-button" onClick={() => handleClick(8)}>{data[8]}</button>
            </div>
          </div>
        </div>
      </>
    );
  };


export default App;
