import { useState } from "react";
import confetti from "canvas-confetti";
import { Square } from "./components/Square";
import { TURN } from "./constants";
import { checkWinnerFrom, checkEndGame } from "./logic/board";
import { WinnerModal } from "./components/WinnerModal";
import { saveGameToStorage, resetGameToStorage } from "./logic/storage";

function App() {
  // Tablero
  const [board, setBoard] = useState(() => {
    const boardFromStorage = window.localStorage.getItem("board");
    return boardFromStorage
      ? JSON.parse(boardFromStorage)
      : Array(9).fill(null);
  });

  //Estado para el turno
  const [turn, setTurn] = useState(() => {
    const turnFromStorage = window.localStorage.getItem("turn");
    return turnFromStorage ?? TURN.X; // COMO EN ESTE CASO ES UN ´STRING´ se puede usar la sintaxis ??
  });

  // null -> no hay ganador
  //false -> empate
  const [winner, setWinner] = useState(null);

  //Funcion que actualiza el tablero y el turno
  const actualizarTablero = (index) => {
    //Si la casilla ya tiene algo no se debe actualizar o si hay un ganador
    if (board[index] || winner) return;

    //ACTUALIZAR TABLERO
    // Esto se hace asi porque nunca se debe mutar el valor de las props y de los estados
    const newBoard = [...board];
    newBoard[index] = turn;
    setBoard(newBoard);

    //CAMBIAR DE TURNO
    const newTurn = turn === TURN.X ? TURN.O : TURN.X;
    setTurn(newTurn);

    //GUARDAR PARTIDA
    saveGameToStorage({
      board: newBoard,
      turn: newTurn,
    });

    //VERIFICAR SI HAY UN GANADOR
    const newWinner = checkWinnerFrom(newBoard);
    if (newWinner) {
      confetti();
      setWinner(newWinner);
    } else if (checkEndGame(newBoard)) {
      setWinner(false);
    } // check si el juego termino
  };

  // Funcion para resetear el juego
  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setTurn(TURN.X);
    setWinner(null);

    //Si reseteamos borramos lo que hay en el local storage
    resetGameToStorage();
  };

  // useEffect(() => {
  //   console.log("ALGO");
  // }) // -> si no hay array se ejecuta siempre que se renderiza la pagina
  //   // -> si hay un array [] se ejecuta solo la PRIMERA VEZ que se renderiza la pagina
  //   // -> o se puede ejecutar si hay una lista de dependencias [turn, board] o [winner]

  return (
    <main className="board">
      <h1>Ta te ti</h1>
      <button onClick={resetGame}>Volver a empezar</button>
      <section className="game">
        {board.map((square, index) => (
          <Square
            key={index}
            index={index}
            actualizarTablero={actualizarTablero}
          >
            {square}
          </Square>
        ))}
      </section>
      <section className="turn">
        <Square isSelected={turn === TURN.X}>{TURN.X}</Square>
        <Square isSelected={turn === TURN.O}>{TURN.O}</Square>
      </section>

      {winner !== null && <WinnerModal winner={winner} resetGame={resetGame} />}
    </main>
  );
}

export default App;
