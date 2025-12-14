// approach

// 

let h1 = document.querySelector('h1');

window.addEventListener('keydown', function(dets) {
    // h1.innerText = dets.key;
    // console.log(dets.key);
    if( dets.key === ' ' ){
        h1.textContent = "SPC";
    }
    else{
        h1.innerText = dets.key;
    }
})
window.addEventListener('contextmenu', function(e) {
    e.preventDefault();
    h1.textContent = "Right Click";
});
window.addEventListener('click', function(e) {
    // e.preventDefault();
    h1.textContent = "Left Click";
});