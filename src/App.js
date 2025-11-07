import React, { useEffect, useState } from 'react';
import Board from './components/Board';
import './App.css';

const START_SQUARES = Array(9).fill(null);

function calculateWinner(squares) {
  const lines = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];
  for (let [a,b,c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: [a,b,c] };
    }
  }
  return null;
}

export default function App(){
  const [squares, setSquares] = useState(() => {
    try {
      const raw = localStorage.getItem('0mata0-squares');
      return raw ? JSON.parse(raw) : START_SQUARES;
    } catch { return START_SQUARES; }
  });

  const [xIsNext, setXIsNext] = useState(() => {
    try {
      const raw = localStorage.getItem('0mata0-xIsNext');
      return raw ? JSON.parse(raw) : true;
    } catch { return true; }
  });

  useEffect(() => {
    localStorage.setItem('0mata0-squares', JSON.stringify(squares));
    localStorage.setItem('0mata0-xIsNext', JSON.stringify(xIsNext));
  }, [squares, xIsNext]);

  const result = calculateWinner(squares);
  const isDraw = !result && squares.every(Boolean);

  function handleClick(i){
    if (result || squares[i]) return;
    const next = squares.slice();
    next[i] = xIsNext ? 'X' : 'O';
    setSquares(next);
    setXIsNext(!xIsNext);
  }

  function reiniciar(){
    setSquares(START_SQUARES);
    setXIsNext(true);
    localStorage.removeItem('0mata0-squares');
    localStorage.removeItem('0mata0-xIsNext');
  }

  const nombreJugadorX = 'Flor de Cayena';
  const nombreJugadorO = 'Taino Verde';

  let status;
  if (result) status = `Ganador: ${result.winner === 'X' ? nombreJugadorX : nombreJugadorO} (${result.winner})`;
  else if (isDraw) status = 'Empate tropical 🌺';
  else status = `Turno: ${xIsNext ? `${nombreJugadorX} (X)` : `${nombreJugadorO} (O)`}`;

  return (
    <div className="app-root">
      <header className="app-header">
        <h1>0 mata 0 — Juego Dominicano 🌺🇩🇴</h1>
        <p className="sub">Hecho con los colores de la flor de cayena</p>
      </header>

      <main className="game-area">
        <Board squares={squares} onClick={handleClick} winningLine={result ? result.line : []} />

        <section className="controls">
          <div className="status">{status}</div>

          <div className="buttons">
            <button onClick={reiniciar} className="btn-restart">Reiniciar</button>
          </div>
        </section>
      </main>

      <footer className="app-footer">
        <small>🌺 0 mata 0 — Inspirado en la flor nacional de la República Dominicana 🇩🇴</small>
      </footer>
    </div>
  );
}
