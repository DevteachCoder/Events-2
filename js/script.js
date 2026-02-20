// function add() {
//     let sarlavha = document.getElementById("title").value;
//     let matn = document.getElementById("text").value;

//     document.getElementById("endTitle").innerHTML = sarlavha;
//     document.getElementById("endText").innerHTML = matn;
    
// }


// function buttonClick() {
//     console.log("hello");
    
// }

// let button = document.getElementById("button").addEventListener('click',buttonClick);

// function buttonClick(e) {
//     console.log("hello");
//     document.getElementById("my-header").innerHTML = "Changed";

//     document.getElementById("my-header").style.background = "blue";


        // let output = document.getElementById("output");
        // output.innerHTML = "<h3>" + e.target.id +"</h3>"
        // console.log(e.type);
        // console.log(e.offsetX);
        // console.log(e.offsetY);
        // console.log(e.altKey);
        // console.log(e.ctrlKey);
// };

// let button = document.getElementById("button");
// button.addEventListener('click',runEvent);       //1 marta boilsa ishledi
// button.addEventListener('dblclick',runEvent);    // 2 marta bosilsa ishledi
// button.addEventListener('mousedown',runEvent);    // bosib tursa ishledi
// button.addEventListener('mouseup',runEvent);     // bosib quyib yuborgandan keyin ishledi

// let box = document.getElementById("box");
// box.addEventListener('mouseenter',runEvent);   //yaratgan qolipga kirsa ishledi!
// box.addEventListener('mouseleave',runEvent);  //yaratgan qolipdan chiqandan keyin ishledi!
// box.addEventListener('mouseover',runEvent);   //qolipga kirsayam chiqsayam ishledi!
// box.addEventListener('mouseout',runEvent);  
// box.addEventListener('mousemove',runEvent);   //nechchi marta qimirlasa shuncha ishledi!

let output = document.getElementById("output");
// function runEvent(e) {
//     // console.log('Event type' + e.type);   
//     // console.log(e.offsetX);
//     output.innerHTML = '<h3> MouseX: ' + e.offsetX + '</h3>' +'<h3> MouseY: ' + e.offsetY  + '</h3>'
//     box.style.backgroundColor = "rgb(" + e.offsetX+"," + e.offsetY + ",40"  //x va y kordinatasini ko'rsatadi!
    
// }

let ItemInput = document.querySelector('input[type = "text"]');
let form = document.querySelector("form");
let select = document.querySelector("select")

// ItemInput.addEventListener("keydown",runEvent);
//ItemInput.addEventListener("keyup",runEvent);
// ItemInput.addEventListener("focus",runEvent);
// ItemInput.addEventListener("blur",runEvent);

select.addEventListener("change",runEvent)
select.addEventListener("input",runEvent)
function runEvent(e) {
    console.log(e.target.value);
    // document.getElementById("output").innerHTML = "<h3>" + e.target.value +"</h3>"

}
    