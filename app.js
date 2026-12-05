let treats= 0;

//grabing like a lot of elements from the DOM

const KratosImg = document.getElementById("kratos-img");
const statusText = document.getElementById("status-text");
const treatCount = document.getElementById("treat-count");
const noteText = document.getElementById("note-text");

const treatbtn = document.getElementById("treat-btn");
const notebtn = document.getElementById("note-btn");

// yay funtions
function giveTreat() {
    treats = treats + 1;
    treatCount.textContent = treats;

    KratosImg.src = "images/kratos-purring.PNG";
    statusText.textContent = "Finally... Your chair is safe for now.";
}

//AJAX request
function readNote() {
    fetch("note.txt")
    .then(response => response.text())
    .then(data => {
        noteText.textContent = data;
    });
}
//event listeners
treatbtn.addEventListener("click", giveTreat);
notebtn.addEventListener("click", readNote);