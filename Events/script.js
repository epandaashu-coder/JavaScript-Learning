// // event - koi action hona
// // listener - koi function jo action hone par chalega

// let div = document.querySelector("div");
// let btnApp = document.querySelector('#apple');

// console.log(div.textContent);

// function changeAppleColor() {
//     div.classList.toggle("colorChange");
//     console.log,("Apple button clicked and Color changed successfully.");
// }

// btnApp.addEventListener("click", changeAppleColor);

// let myInput = document.querySelector("#myInput");
// let btnSubmit = document.querySelector("#submit");

// function displayInputValue(e) {
//     console.log("Input Value:", myInput.value);
//     let p = document.createElement("p");
//     p.textContent = myInput.value;
//     div.appendChild(p);
//     let dltbtn = document.createElement("button");
//     dltbtn.id = "dltbtn";
//     dltbtn.textContent = "Delete";
//     p.appendChild(dltbtn);
//     dltbtn.addEventListener("click", function(e) {
//         e.target.parentNode.remove();
//     });
// }
// // console.log(btnSubmit);
// btnSubmit.addEventListener("click", displayInputValue);


// // dltbtn.addEventListener("click", function(e) {
// //     e.target.parentNode.remove();
// // });

let sel = document.querySelector("select");
let btn = document.querySelector("#searchBtn");
sel.addEventListener("change", function(e) {
    console.log("Selected Value:", e.target.value);
    btn.addEventListener("click", function() {
        console.log("Searching for:", e.target.value);
        let list = document.createElement("ul");
        let listItem = document.createElement("li");
        listItem.textContent = `You searched for ${e.target.value}`;
        list.appendChild(listItem);
        document.body.appendChild(list);
        list.classList.add("searchList");
        device.innerText = `${e.target.value} is selected.`;
    });
})

let device = document.querySelector("h1");
device.addEventListener("mouseover", function() {
    device.style.color = "red";
});
device.addEventListener("mouseout", function() {
    device.style.color = "black";
});