import { WINNING_COMBINATION } from "../constants";

//Funcion que verifica si hay una combinacion ganadora
export const checkWinnerFrom = (boardToCheck) => {
    // revisamos todas las combinaciones posibles para ver si X u O gano 
    for (const combinacion of WINNING_COMBINATION) {
        const [a,b,c] = combinacion;
        if (
        boardToCheck[a] && // si hay una x u o
        boardToCheck[a] === boardToCheck[b] && // si en el pirmer casillero esta lo mismo que en el segundo  
        boardToCheck[a] === boardToCheck[c] // y ademas el tercero es igual
        ) {
            return boardToCheck[a] // X u O
        }
    }
    return null // si no hay ganador
  }


export const checkEndGame = (newBoard) => {
    // revisamos si hay un empate y si no hay espacios vacios en el tablero
    return newBoard.every((square) => square !== null)
 }
