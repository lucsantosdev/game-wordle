let height = 6 // number of guesses, you add or remove rows by changing this
let width = 5 // word length, you add or remove columns by changing this

let row = 0 // current guess (attempt #)
let col = 0 // current letter for that attempt

let gameOver = false

let wordList = ['APPLE', 'BERRY', 'CHERRY', 'MANGO', 'PEACH'] // list of valid words
let targetWord = wordList[Math.floor(Math.random() * wordList.length)].toUpperCase() // randomly select a target word

let guessList = [] // to store the player's guesses
guessList = wordList.concat(wordList)
console.log('Target Word: ' + targetWord) // for testing purposes, to know the target word

window.onload = function() {
    initializeBoard()
}

function initializeBoard() {

    // create the game board
    for (let r = 0; r < height; r++) {
        for (let c = 0; c < width; c++) {
            let cell = document.createElement('span')
            cell.id = r.toString() + '-' + c.toString()
            cell.classList.add('cell')
            cell.innerText = ''
            document.getElementById('board').appendChild(cell)
        }
    }

    // create the key board
    let keyboard = [
        ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
        ["A", "S", "D", "F", "G", "H", "J", "K", "L", " "],
        ["Enter", "Z", "X", "C", "V", "B", "N", "M", "⌫" ]
    ]

    for (let i = 0; i < keyboard.length; i++) {
        let currentRow = keyboard[i]
        let keyboardRow = document.createElement('div')
        keyboardRow.classList.add('keyboard-row')

        for (let j = 0; j < currentRow.length; j++) {
            let keyCell = document.createElement('div')

            let key = currentRow[j]
            keyCell.innerText = key
            if (key == "Enter") {
                keyCell.id = 'Enter'
            } else if (key == "⌫") {
                keyCell.id = 'Backspace'
            } else if ("A" <= key && key <= "Z") {
                keyCell.id = 'Key' + key // "Key" + "A"
            }

            keyCell.addEventListener('click', processKey)

            if (key == "Enter") {
                keyCell.classList.add('enter-key-cell')
            } else {
                keyCell.classList.add('key-cell')
            }
            keyboardRow.appendChild(keyCell)
        }
        document.body.appendChild(keyboardRow)
    }


    // Listen for Key Press
    document.addEventListener('keyup', (e) => {
        processInput(e)
    })

}

function processKey() {
    let e = {"code" : this.id}
    processInput(e)
}

function processInput(e) {
    if (gameOver) return

    // alert(e.code) for debugging (to know what key is being pressed)
    if ('KeyA' <= e.code && e.code <= 'KeyZ') {
        if (col < width) {
            let currentCell = document.getElementById(row.toString() + '-' + col.toString())
            if (currentCell.innerText == '') {
                currentCell.innerText = e.code[3]
                col += 1
            }
        }
    } else if (e.code == "Backspace") {
        if (0 < col && col <= width) {
            col -= 1
        }
        let currentCell = document.getElementById(row.toString() + '-' + col.toString())
        currentCell.innerText = ''
    } else if (e.code == "Enter") {
        update()
    }

    if (!gameOver && row == height) {
        gameOver = true
        document.getElementById('answer').innerText = 'Game Over! The word was: ' + targetWord
    }
}

function update() {
    let guess = ''
    document.getElementById('answer').innerText = '' // clear previous answer

    // string up the guess word
    for (let c = 0; c < width; c++) {
        let currentCell = document.getElementById(row.toString() + '-' + c.toString())
        let letter = currentCell.innerText
        guess += letter
    }

    guess = guess.toLowerCase()
    if (!guessList.includes(guess)) {
        document.getElementById('answer').innerText = 'Not in word list, try again.'
        return
    }


    // start processing game logic
    let correct = 0
    let letterCount = {} // to count occurrences of each letter in the target word -> {A: 1, P: 2, L: 1, E: 1} for "APPLE"
    for (let i = 0; i < targetWord.length; i++) {
        let letter = targetWord[i]
        if (letterCount[letter]) {
            letterCount[letter] += 1
        } else {
            letterCount[letter] = 1
        }
    }

    // first iteration, check all the correct ones
    for (let c = 0; c < width; c++) {
        let currentCell = document.getElementById(row.toString() + '-' + c.toString())
        let letter = currentCell.innerText

        // is it in the correct position?
        if (targetWord[c] == letter) {
            currentCell.classList.add('correct')

            let keyCell = document.getElementById('Key' + letter)
            keyCell.classList.remove("present")
            keyCell.classList.add("correct")

            correct += 1
            letterCount[letter] -= 1 // decrement the count for that letter
        }

        if (correct == width) {
            gameOver = true
            document.getElementById('answer').innerText = 'Congratulations! You guessed the word!'
        }
    }

    // go again and mark which ones are present but in wrong position
    for (let c = 0; c < width; c++) {
        let currentCell = document.getElementById(row.toString() + '-' + c.toString())
        let letter = currentCell.innerText

        if (!currentCell.classList.contains('correct')) { // skip if already marked as correct
            // is it in the word?
            if (targetWord.includes(letter) && letterCount[letter] > 0) {
                currentCell.classList.add('present')

                let keyCell = document.getElementById('Key' + letter)
                if (!keyCell.classList.contains("correct")) {
                    keyCell.classList.add("present")
                }

                letterCount[letter] -= 1 // decrement the count for that letter
            } // not in the word at all
            else {
                currentCell.classList.add('absent')
            }
        }
    }

    row += 1 // start new row
    col = 0 // start at 0 for new row
}