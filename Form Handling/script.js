let counts = document.querySelector("#counts");
let alert = document.querySelector("#alert");
let button = document.querySelector("#startCounter");
let takeCounts = document.querySelector("#takeCounts");

button.addEventListener("click", function() {
    let val = Number(takeCounts.value);
    alert.textContent = `Counter started from ${val}`;
    let interval = setInterval(function(){
        if(val >= 0){
            counts.textContent = val;
            val--;
            alert.style.display = "block";
        } else {
            clearInterval(interval);
            alert.style.display = "none";
        }
        // clear the field
        takeCounts.value = "";      // or takeCounts.value = null;
    }, 1000);
});