let form = document.querySelector('form');
let inputs = document.querySelectorAll('input');

let main = document.querySelector('#main');

form.addEventListener('submit', function(event) {
    event.preventDefault();
    inputs.forEach(function(value){
        console.log(value.value)
    })

    
    let card = document.createElement('div');
    card.classList.add('card');

    let prof = document.createElement('div');
    prof.classList.add('profile');

    let img = document.createElement('img');
    img.setAttribute('src', inputs[0].value);

    let h3 = document.createElement('h3');
    h3.textContent = inputs[1].value;
    let h5 = document.createElement('h5');
    h5.textContent = inputs[2].value;
    let p = document.createElement('p');
    p.textContent = inputs[3].value;
    

    prof.appendChild(img);
    card.appendChild(prof);

    card.appendChild(h3);
    card.appendChild(h5);
    card.appendChild(p);

    main.appendChild(card);
});
