// let a = document.querySelector("a");
// // a.href = "https://www.google.com";


// a.setAttribute("href", "https://www.google.com");

// let img = document.querySelector("img");
// img.setAttribute("src", "https://images.unsplash.com/photo-1763917802050-deb1399e1399?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D");

// console.log(img.getAttribute("alt"));
// console.log(a.getAttribute("href"));
// img.removeAttribute("src");

let h1 = document.createElement("h1");
h1.textContent = "Hello World!";
document.body.prepend(h1);
// h1.style.color = "darkgray";
// h1.style.fontWeight = "bold";
// h1.style.margin = "20px";
// h1.style.padding = "10px";
// h1.style.animation = "fadeIn 2s ease-in-out";
// h1.style.fontSize = "48px";
// h1.style.textAlign = "center";
// h1.style.fontFamily = "Arial, sans-serif";
// h1.style.backgroundColor = "lightgray";
let div1 = document.createElement("div");
document.body.prepend(div1);
let tittle = document.createElement("title");
tittle.textContent = "My Page Title";
document.querySelector("div").append(tittle);

h1.classList.add("main-heading");

console.dir(h1);

