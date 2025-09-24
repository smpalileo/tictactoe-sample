import React, { useState, useMemo } from 'react';
import './App.css';

type SquareValue = 'X' | 'O' | null;

type SquareProps = {
  value: SquareValue;
  onClick: () => void;
  disabled?: boolean;
};

const Square = React.memo(({ value, onClick, disabled }: SquareProps) => {
  return (
    <button className="square" onClick={onClick} disabled={disabled}>
      {value}
    </button>
  );
});

function App() {
  const [board, setBoard] = useState<SquareValue[]>(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState<boolean>(true);

  const winner = useMemo(() => calculateWinner(board), [board]);
  const currentPlayer: SquareValue = useMemo(() => xIsNext ? 'X' : 'O', [xIsNext]);

  const handleClick = (index: number) => {
    if (board[index] || winner) return;
    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);
    setXIsNext(!xIsNext);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setXIsNext(true);
  };

  return (
    <div className="game">
      <h1>Tic Tac Toe</h1>
      <div className="status">
        {winner
          ? `Winner: ${winner}`
          : board.every(Boolean)
          ? 'Draw!'
          : `Next Player: ${currentPlayer}`}
      </div>
      <div className="board">
        <div className="board-row">
          <Square value={board[0]} onClick={() => handleClick(0)} disabled={!!winner} />
          <Square value={board[1]} onClick={() => handleClick(1)} disabled={!!winner} />
          <Square value={board[2]} onClick={() => handleClick(2)} disabled={!!winner} />
        </div>
        <div className="board-row">
          <Square value={board[3]} onClick={() => handleClick(3)} disabled={!!winner} />
          <Square value={board[4]} onClick={() => handleClick(4)} disabled={!!winner} />
          <Square value={board[5]} onClick={() => handleClick(5)} disabled={!!winner} />
        </div>
        <div className="board-row">
          <Square value={board[6]} onClick={() => handleClick(6)} disabled={!!winner} />
          <Square value={board[7]} onClick={() => handleClick(7)} disabled={!!winner} />
          <Square value={board[8]} onClick={() => handleClick(8)} disabled={!!winner} />
        </div>
      </div>
      <button className="reset" onClick={resetGame}>Restart Game</button>
    </div>
  );
}

// Helper function to determine the winner
const calculateWinner = (squares: SquareValue[]): SquareValue => {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6]             // Diagonals
  ];

  for (const [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}

export default App;
