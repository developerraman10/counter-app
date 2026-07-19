
let saveEl = document.getElementById("save-el")
let resetEl = document.getElementById("reset-el") 
let countEl = document.getElementById("count-el")
let count = 0

function increment() {
    // Change this to use the plus equal technique you've learned
    count += 1
    countEl.innerText = count
}

function save() { 
    let ssave = count + " - "
    saveEl.innerText = saveEl.innerText + ssave
    console.log(count)
}

function reset() {
    count = 0
resetEl = count
    countEl.innerText = resetEl
}
