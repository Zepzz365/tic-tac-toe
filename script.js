const player1 = createPlayer("player1", "X")
const player2 = createPlayer("player2", "O")


const gameBoard = (function (){
    let board = new Array(9).fill("");

    const resetBoard = function(){
        board = new Array(9).fill("")
    }

    const canPlace = function(area){
        if (board[area] === ""){
            return true
        }
        return false
    }

    const place = function(area,sign){
        let btn = document.querySelector(`#button-${area}`)
        if (sign == "X"){
            btn.classList.add("red")
        }
        else{
            btn.classList.add("blue")
        }
        board[area] = sign
    }

    const getBoard = () => board
    return{
        canPlace,
        place,
        getBoard,
        resetBoard
    }

})();
const result = document.getElementById("result")
const ply1 = document.querySelector("#player-1")
const ply2 = document.querySelector("#player-2")
const scr1 = document.querySelector("#score-1")
const scr2 = document.querySelector("#score-2")
scr1.textContent = "0"
scr2.textContent = "0"

const gameController = (function(player1,player2) {
    let starter = player1
    let player = starter

    const changePlayer = function(){
        if (player === player1){
            player = player2
        }else{
            player = player1
        }
        ply1.classList.toggle("playing")
        ply2.classList.toggle("playing")
    }

    const getPlayer = function() {
        return player.name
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

    const play = function(area){
        //area = Number(prompt(`${player.name} , choose an area between 0-8`))

        if (gameBoard.canPlace(area)){
            gameBoard.place(area, player.sign)
            changePlayer()
        }
        else{
            console.log("cannot be placed, turn did not change")
        }
        console.log(gameBoard.getBoard())
        let [cond, winner] = gameController.isFinished()
        if (cond === "tie"){
            console.log("no winner")
            result.textContent = "No winner"
            ply1.classList = "player"
            ply2.classList = "player"
            return
        } else if(cond == true) {
            console.log(`${winner} won`)
            result.textContent = `${winner} won`
            ply1.classList = "player"
            ply2.classList = "player"
            if (winner == "X"){
                result.textContent = (document.getElementById("name-1").value || "X") + " won" 
                scr1.textContent = Number(scr1.textContent) +1
            }else {
                result.textContent = (document.getElementById("name-2").value || "O") + " won" 
                scr2.textContent = Number(scr2.textContent) +1
            }
            return 
        }else{
            result.textContent = "..."
        }
    }
    return {
        play,
        isFinished,
        getPlayer,
        starter,
    }

})(player1,player2);

function createPlayer (name, sign){
    const getPlayer = () => `player is ${name}, sign is ${sign}`
    return {name, sign, getPlayer}
}
// gameController.play()
const buttons = document.querySelector(".buttons")
buttons.addEventListener("click", (event) => {
    if (gameController.isFinished()[0] === false){
        const btn = event.target.id
        const num = Number(btn.split("-")[1])
        console.log(num)
        gameController.play(num)
    }  
})

const reset = document.querySelector("#reset")
const replay = document.querySelector("#replay")

replay.addEventListener("click" , () =>{
    gameBoard.resetBoard()
    const btns = document.querySelectorAll(".buttons > button")
    btns.forEach((btn) =>{
        btn.classList = ""
    })
    ply1.classList = "player"
    ply2.classList = "player"

    if (gameController.starter == player1){
        gameController.starter = player2
        ply2.classList.add("playing")

    }else{
        gameController.starter = player1
        ply1.classList.add("playing")
    }

})

reset.addEventListener("click", () =>{
    replay.click()
    scr1.textContent = "0"
    scr2.textContent = "0"
})
