let olist = document.getElementById("list")
let inputName = document.getElementById("inputName")
let inputMarks = document.getElementById("inputMarks")
let btn = document.getElementById("btn")
// let del = document.getElementById("del");

btn.addEventListener("click" , ()=>{
    let li = document.createElement("li")
    let del = document.createElement("button");
    del.innerText = "delete";
    
    li.innerText= ` ${inputName.value} - ${inputMarks.value}`
    li.append(del);
    olist.append(li)
    inputName.value="";
    inputMarks.value="";

    del.addEventListener("click",()=>{
    li.remove();
    })
    
})


// function addli(){
//     let li = document.createElement("li")
//     li.append(input.value)
// }