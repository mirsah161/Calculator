let displayCon = document.getElementById('display');

function displayData(data) {
    displayCon.innerText += data
}

function clearAll() {
    displayCon.innerText = "";
}

function singleRemove() {
    displayCon.innerText = displayCon.innerText.slice(0,-1)
}

function showResult() {
    try {
    displayCon.innerText = eval(displayCon.innerText);
    }
    catch {
        displayCon.innerText = "invalid expression"
        setTimeout(() => {displayCon.innerText = ""},1000);
        
    }
}