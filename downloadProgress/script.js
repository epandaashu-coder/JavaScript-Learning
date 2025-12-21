// overall Progress should be in 3 seconds
// each step is 30% and takes 900ms to complete from 0 to 100%

let count = 0;
let second = 10; 
const progress = document.querySelector('.progress-bar');
let percent = document.querySelector('.percent');

setInterval(() => {
    if (count<=99){
        count++;
        progress.style.width = `${count}%`;
        percent.textContent = `${count}%`;
    }
}, (second*1000)/100);