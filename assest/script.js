function allowDrop (ev) {
    ev.preventDefault();
}

function drag (ev) {
    ev.dataTransfer.setData("text", ev.target.id);
}

function drop (ev) {
    ev.preventDefault();
    const data =
    ev.dataTransfer.getData("text");
    const dropTarget = ev.currentTarget;
    const feedback = dropTarget.querySelector(".feedback");
    // const dropTarget = ev.currentTarget.id; 

    const correctMatch = 
        (dropTarget.id === "dropKeyboard" && data === "keyboard") ||
    (dropTarget.id === "dropMonitor" && data === "monitor") ||
    (dropTarget.id === "dropPlotter" && data === "plotter") ||
    (dropTarget.id === "dropSpeaker" && data === "speaker") ||
    (dropTarget.id === "dropUps" && data === "UPS") ||
     (dropTarget.id === "dropWebcam" && data === "webcam")||
       (dropTarget.id === "dropErgonomic" && data === "ergonomic") ||
    (dropTarget.id === "dropFlatbed" && data === "flatbed") ||
    (dropTarget.id === "dropMechanical" && data === "mechanical") ||
    (dropTarget.id === "dropLCD" && data === "LCD") ;
  
if (correctMatch){

    dropTarget.appendChild(document.getElementById(data));
       feedback.innerText = "Correct!";
       feedback.style.color = "green";
} else {
    feedback.innerText = "Wrong item!";
    feedback.style.color ="red";
}
    // ev.currentTarget.appendChild(document.getElementById(data));

    //     document.getElementById("resultMsg").innerText = "Correct! You placed the " + data + " " + "successfully.";
    // } else {
    //     document.getElementById("resultMsg").innerText = "Oops! That's not the right item for this box";
    // }
}

const menuBtn = document.querySelector(".menu");
const closeBtn = document.querySelector(".closebtn");
const navBar = document.querySelector(".list");

menuBtn.addEventListener("click", () => {
    navBar.style.left = "40%";
});

closeBtn.addEventListener("click", () => {
    navBar.style.left = "-100%";
});

const quizBoxes = document.querySelectorAll(".quiz-box");
quizBoxes.forEach(box => {
    let selectedOption = "";

    const options = box.querySelectorAll(".option");
    const button = box.querySelector(".submitBtn");
    const result = box.querySelector(".result");
    const question = box.querySelector(".question");
    
    //Select option 
    options.forEach(option => {
        option.addEventListener("click", () => {

            options.forEach(opt => 
                opt.style.backgroundColor = "");
                option.style.backgroundColor = "#d3d3d3";

                selectedOption = option.getAttribute("data-correct");
        });
    });

    //Submit answer
    button.addEventListener("click", () => {

        if (selectedOption === "") {
            result.innerHTML = "Please select an option!";
            result.style.color = "orange";
            return;
        }

        if (selectedOption === "yes") {
            result.innerHTML = "Correct!";
            result.style.color = "green";
        } else {
            result.innerHTML = "Wrong!";
            result.style.color = "red";
        }
    });
});