import React from 'react';
import Square from './Square';

export default function Board({ squares, onClick, winningLine = [] }){
  function renderSquare(i){
    const isWinning = winningLine && winningLine.includes(i);
    return (
      <Square key={i} value={squares[i]} onClick={() => onClick(i)} highlight={isWinning} />
    );
  }

  return (
    <div className="board">
      {[0,1,2].map(r => (
        <div key={r} className="board-row">
          {renderSquare(r*3 + 0)}{renderSquare(r*3 + 1)}{renderSquare(r*3 + 2)}
        </div>
      ))}
    </div>
  );
}
