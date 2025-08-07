import logo from './logo.svg';
import './App.css';
import Square from "./square";
import {useState} from "react";

function Game() {
    const [history, setHistory] = useState([Array(9).fill(null)]);
    const [currentMove, setCurrentMove] = useState(0);
    const xIsNext = currentMove % 2 == 0;
    const currentSquares = history[currentMove];

    function handlePlay(nextSquares) {
        const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
        setHistory(nextHistory);
        setCurrentMove(nextHistory.length - 1);
    }

    function jumpTo(nextMove) {
        setCurrentMove(nextMove);
    }

    const moves = history.map((currentSquares, move) => {
        let description;
        if (move > 0) {
            description = 'Go to move: ' + move;
        } else {
            description = 'Go to game start';
        }
        return (
            <li key={move}>
                <button className="App-link Main-color" onClick={() => jumpTo(move)}>{description}</button>
            </li>
        )
    });

    return (
        <div className="tic-tac-toe-main">
            <div className="App Main-color">
                <header className="App-header">
                    <img src={logo} className="App-logo" alt="logo"/>
                </header>
                <div className="game">
                    <div className="game-board">
                        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay}/>
                    </div>
                    <div className="game-info App-link Main-color">
                        <ol>{moves}</ol>
                    </div>
                </div>
            </div>
        </div>
    )
}

function Board({xIsNext, squares, onPlay}) {
    const [status, setStatus] = useState('Next player: ' + (xIsNext ? 'X' : 'O'));

    function handleClick(index) {
        const winner = calculateWinner(squares);
        if (squares[index] || winner) {
            setStatus('Winner: ' + winner);
            return;
        } else {
            const sign = xIsNext ? 'X' : 'O';
            const nextSquares = squares.slice();//create a copy before updating state with it
            nextSquares[index] = sign;
            onPlay(nextSquares);
            setStatus('Next player: ' + sign);
        }
    }

    function calculateWinner(squares) {
        const lines = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6]
        ];
        for (let i = 0; i < lines.length; i++) {
            const [a, b, c] = lines[i];
            if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
                return squares[a];
            }
        }
        return null;
    }

    return (
        <div className="tic-tac-toe-grid-container">
            <h2 className="App-link">{status}</h2>
            <div className="row1">
                <Square value={squares[0]} onSquareClick={() => handleClick(0)}/>
                <Square value={squares[1]} onSquareClick={() => handleClick(1)}/>
                <Square value={squares[2]} onSquareClick={() => handleClick(2)}/>
            </div>
            <div className="row2">
                <Square value={squares[3]} onSquareClick={() => handleClick(3)}/>
                <Square value={squares[4]} onSquareClick={() => handleClick(4)}/>
                <Square value={squares[5]} onSquareClick={() => handleClick(5)}/>
            </div>
            <div className="row3">
                <Square value={squares[6]} onSquareClick={() => handleClick(6)}/>
                <Square value={squares[7]} onSquareClick={() => handleClick(7)}/>
                <Square value={squares[8]} onSquareClick={() => handleClick(8)}/>
            </div>
        </div>
    )
        ;
}

export default Game;
