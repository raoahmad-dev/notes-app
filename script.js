const openNoteBtn = document.querySelector("#enterNote");
const openContainer = document.querySelector(".write-note--container");
const closeContainer = document.querySelector(".fa-circle-xmark");
let inputTag = document.querySelector(".input-elem")
const addNewNoteBtn = document.querySelector(".new-note");

// * Open container
openNoteBtn.addEventListener("click", () => {
    openContainer.style.scale = 1;
    inputTag.focus();
});

// * close container
closeContainer.addEventListener("click", () => {
    openContainer.style.scale = 0;
});

// * Handle Input Note;
let notesArr = JSON.parse(localStorage.getItem("notes")) || [];
addNewNoteBtn.addEventListener("click", () => {
    let errorMsg = document.querySelector(".error");
    if (inputTag.textContent === "") {
        inputTag.style.outline = "2px solid darkred";
        errorMsg.style.display = "block"
        setTimeout(() => {
            inputTag.style.outline = "none";
            errorMsg.style.display = "none";
        }, 1500);
    }
    else {
        let value = inputTag.textContent;
        notesArr.push(value);
        let filterArr = [...new Set(notesArr)]
        localStorage.setItem("notes", JSON.stringify(filterArr));
        inputTag.textContent = "";
        openContainer.style.scale = 0;
        renderData();
    }
});

// * Render Data
let displayNoteContainer = document.querySelector(".notes-container");
function renderData() {
    let localStorageVal = JSON.parse(localStorage.getItem("notes"));
    if(!localStorageVal) return;
    if (localStorageVal.length === 0){
        displayNoteContainer.innerHTML = "<h2 class='no-notes'>No Notes Found</h2>";
        return;
    }
    displayNoteContainer.innerHTML = "";
    console.log(localStorageVal);
    localStorageVal.forEach((note) => {
        let noteDiv = document.createElement("div");
        noteDiv.classList.add("note");
        let p = document.createElement("p");
        p.textContent = note;
        let deleteDiv = document.createElement("div");
        deleteDiv.classList.add("delete");
        let i = document.createElement("i");
        i.classList.add("fa-solid", "fa-trash-can");
        deleteDiv.append(i);

        noteDiv.append(p);
        noteDiv.append(deleteDiv);

        displayNoteContainer.append(noteDiv);
    });
}
renderData();

// * Handle Delete Functionality
displayNoteContainer.addEventListener("click", (e) => {

    if (e.target.classList.contains("delete") || e.target.classList.contains("fa-trash-can")) {
        let target = e.target.closest(".note").children[0].textContent.toLowerCase();
        // console.log(target);
        let localStorageValue = JSON.parse(localStorage.getItem("notes"));
        // console.log(localStorageValue);
        let filterValue = localStorageValue.filter((note) => {
            let lowerCaseNote = note.toLowerCase();
            return target !== lowerCaseNote;
        });
        localStorage.setItem("notes", JSON.stringify(filterValue));
        notesArr = filterValue;
        renderData();
    }

});