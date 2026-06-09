import React, { useState, useEffect } from 'react';
import { Play, RotateCcw, Trophy, Users } from 'lucide-react';
import './index.css';

const PLAYER_1_EMOJIS = ['😃', '😎', '🔥', '🐼', '🤖'];
const PLAYER_2_EMOJIS = ['😃', '😎', '👑', '👽', '🐱'];

const INITIAL_BOARD = Array(9).fill(null);

function App() {
  const [gameState, setGameState] = useState('setup'); // 'setup', 'playing', 'ended'
  
  // Setup State
  const [p1Name, setP1Name] = useState('Player 1');
  const [p1Emoji, setP1Emoji] = useState(PLAYER_1_EMOJIS[1]); // Sunglasses
  const [p2Name, setP2Name] = useState('Player 2');
  const [p2Emoji, setP2Emoji] = useState(PLAYER_2_EMOJIS[0]); // Smile

  // Game State
  const [board, setBoard] = useState(INITIAL_BOARD);
  const [isXNext, setIsXNext] = useState(true);
  const [winner, setWinner] = useState(null); // 'X', 'O', 'Draw', null
  const [p1Score, setP1Score] = useState(0);
  const [p2Score, setP2Score] = useState(0);

  const calculateWinner = (squares) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
      [0, 4, 8], [2, 4, 6]             // diagonals
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    if (!squares.includes(null)) return 'Draw';
    return null;
  };

  const handleCellClick = (index) => {
    if (board[index] || winner || gameState !== 'playing') return;

    const newBoard = [...board];
    newBoard[index] = isXNext ? 'X' : 'O';
    setBoard(newBoard);
    setIsXNext(!isXNext);

    const calcWinner = calculateWinner(newBoard);
    if (calcWinner) {
      setWinner(calcWinner);
      setGameState('ended');
      if (calcWinner === 'X') setP1Score((prev) => prev + 1);
      if (calcWinner === 'O') setP2Score((prev) => prev + 1);
    }
  };

  const startGame = () => {
    setBoard(INITIAL_BOARD);
    setWinner(null);
    setIsXNext(true);
    setGameState('playing');
  };

  const resetGame = () => {
    setBoard(INITIAL_BOARD);
    setWinner(null);
    setIsXNext(true);
    setGameState('setup');
    setP1Score(0);
    setP2Score(0);
  };

  return (
    <>
      <h1 className="title">
        <span className="title-tic">TIC</span> <span className="title-tac">TAC</span> <span className="title-toe">TOE</span>
      </h1>

      <div className="container">
        {gameState === 'setup' ? (
          <div className="setup-panel">
            <h2><Users size={20} /> SETUP PLAYERS</h2>
            
            <div className="player-setup">
              <label className="player-1-label">Player 1 (X)</label>
              <input 
                className="input-field" 
                value={p1Name} 
                onChange={(e) => setP1Name(e.target.value)} 
                maxLength={12}
              />
              <div className="emoji-selector">
                {PLAYER_1_EMOJIS.map(emoji => (
                  <button 
                    key={`p1-${emoji}`}
                    className={`emoji-btn ${p1Emoji === emoji ? 'selected-1' : ''}`}
                    onClick={() => setP1Emoji(emoji)}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>

            <div className="player-setup">
              <label className="player-2-label">Player 2 (O)</label>
              <input 
                className="input-field" 
                value={p2Name} 
                onChange={(e) => setP2Name(e.target.value)}
                maxLength={12}
              />
              <div className="emoji-selector">
                {PLAYER_2_EMOJIS.map(emoji => (
                  <button 
                    key={`p2-${emoji}`}
                    className={`emoji-btn ${p2Emoji === emoji ? 'selected-2' : ''}`}
                    onClick={() => setP2Emoji(emoji)}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>

            <button className="start-btn" onClick={startGame}>
              <Play size={20} /> START GAME
            </button>
          </div>
        ) : (
          <div className="game-interface">
            <div className="player-card player-1">
              <div className="emoji">{p1Emoji}</div>
              <h3>{p1Name}</h3>
              <div className="score-label">Score</div>
              <div className="score-value">{p1Score}</div>
            </div>

            <div className="board">
              {board.map((cell, index) => (
                <div 
                  key={index} 
                  className={`cell ${cell === 'X' ? 'x' : cell === 'O' ? 'o' : ''}`}
                  onClick={() => handleCellClick(index)}
                >
                  {cell === 'X' ? '✕' : cell === 'O' ? '〇' : ''}
                </div>
              ))}
            </div>

            <div className="player-card player-2">
              <div className="emoji">{p2Emoji}</div>
              <h3>{p2Name}</h3>
              <div className="score-label">Score</div>
              <div className="score-value">{p2Score}</div>
            </div>
          </div>
        )}

        {gameState === 'ended' && (
          <div className="modal-overlay">
            <div className="modal">
              {winner === 'Draw' ? (
                <>
                  <div className="won-text" style={{ color: '#aaa', textShadow: 'none' }}>IT'S A DRAW!</div>
                  <button className="play-again-btn" onClick={startGame}>
                    <RotateCcw size={20} /> PLAY AGAIN
                  </button>
                </>
              ) : (
                <>
                  <Trophy className="trophy" color="#ffd700" />
                  <div className={`winner-name ${winner === 'X' ? 'player-1' : 'player-2'}`}>
                    {winner === 'X' ? p1Name : p2Name} {winner === 'X' ? p1Emoji : p2Emoji}
                  </div>
                  <div className="won-text">WON!</div>
                  <div className="champ-note">Well done! You are a champ! 🏆</div>
                  <button className="play-again-btn" onClick={startGame}>
                    <RotateCcw size={20} /> PLAY AGAIN
                  </button>
                  <button className="play-again-btn" onClick={resetGame} style={{ marginTop: '1rem', background: '#333', color: '#fff' }}>
                    <Users size={20} /> CHANGE PLAYERS
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default App;
