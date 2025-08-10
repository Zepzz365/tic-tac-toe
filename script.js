const player1 = createPlayer("player1", "X")
const player2 = createPlayer("player2", "O")



const gameBoard = (function (){
    let board = new Array(9).fill("");

    const canPlace = function(area){
        if (board[area] === ""){
            return true
        }
        return false
    }

    const place = (area,sign) => board[area] = sign

    const getBoard = () => board
    return{
        canPlace,
        place,
        getBoard,
    }

})();

const gameController = (function(player1,player2) {
    let player = player1
    let area;

    const changePlayer = function(){
        if (player === player1){
            player = player2
        }else{
            player = player1
        }
    }

    const isFinished = function(){
        board = gameBoard.getBoard()
        for (let i = 0; i < 3; i++) {
            let a = board[0 + 3*i];
            let b = board[1 + 3*i];
            let c = board[2 + 3*i];

            if (a !== "" && a === b && b === c) {
                return [true, a]; 
            }
        }
        for (let i = 0; i < 3; i++) {
            let a = board[0 + i];
            let b = board[3 + i];
            let c = board[6 + i];

            if (a !== "" && a === b && b === c) {
                return [true, a]; 
            }
        }
        let a = board[0];
        let b = board[4];
        let c = board[8];
        if (a !== "" && a === b && b === c) {
            return [true, a]; 
        }
        a = board[2];
        b = board[4];
        c = board[6];
        if (a !== "" && a === b && b === c) {
            return [true, a]; 
        }
        for (const item of board){
            if (item == ""){
                return [false, null]
            }
        }
        return ["tie", null]
        
    }

    const play = function(){
        area = Number(prompt(`${player.name} , choose an area between 0-8`))

        if (gameBoard.canPlace(area)){
            gameBoard.place(area, player.sign)
            changePlayer()
        }
        else{
            console.log("cannot be placed, turn did not change")
            gameController.play()
        }
        console.log(gameBoard.getBoard())
        let [cond, winner] = gameController.isFinished()
        if (cond === false){
            gameController.play()
        } else if (cond === "tie"){
            console.log("no winner")
            return
        } else {
            console.log(`${winner} won`)
            return 
        }
    }
    return {
        play,
        isFinished
    }

})(player1,player2);

function createPlayer (name, sign){
    const getPlayer = () => `player is ${name}, sign is ${sign}`
    return {name, sign, getPlayer}
}
// gameController.play()
