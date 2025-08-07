import {useState} from "react";

export default function Square ({value, onSquareClick}) {

    return <button onClick={onSquareClick} className="square Main-color App-link">{value}</button>;
}