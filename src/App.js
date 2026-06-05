import React, { useState } from "react";
import "./App.css";

function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXTurn, setIsXTurn] = useState(true);

  const result = calculateWinner(board);
const winner = result?.winner;
const winningLine = result?.line || [];
const isDraw =
  !winner &&
  board.every(cell => cell !== null);

  const handleClick = (index) => {
    if (board[index] || winner || isDraw) return;

    const newBoard = [...board];
    newBoard[index] = isXTurn ? "X" : "O";

    setBoard(newBoard);
    setIsXTurn(!isXTurn);
  };

  const restartGame = () => {
    setBoard(Array(9).fill(null));
    setIsXTurn(true);
  };

  return (
    <div className="container">
      <h1>🎮 Tic-Tac-Toe</h1>

      <h2>
  {winner
    ? `🏆 Winner: ${winner}`
    : isDraw
    ? "🤝 It's a Draw!"
    : `Turn: ${isXTurn ? "X" : "O"}`}
</h2>

      <div className="board">
        {board.map((cell, index) => (
          <button
            key={index}
            className={`cell ${
            winningLine.includes(index)
            ? "winner-cell"
            : ""
}`}
            onClick={() => handleClick(index)}
          >
            {cell}
          </button>
        ))}
      </div>

      <button className="restart" onClick={restartGame}>
        Restart Game
      </button>
    </div>
  );
}

function calculateWinner(board) {

  const lines = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
  ];

  for(let line of lines){

    const [a,b,c] = line;

    if(
      board[a] &&
      board[a] === board[b] &&
      board[a] === board[c]
    ){
      return {
        winner: board[a],
        line
      };
    }
  }

  return null;
}

export default App;