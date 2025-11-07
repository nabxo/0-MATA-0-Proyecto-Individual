import React from 'react';

export default function Square({ value, onClick, highlight=false }){
  return (
    <button className={`square ${highlight ? 'highlight' : ''}`} onClick={onClick}>
      {value}
    </button>
  );
}
