
// alert("welcome to test JavaScript");
// let number = prompt("enter your marks");
// console.log(number);
// if(number<=100&&number>=90){
//     alert("you get an 'A'")
//     console.log("a");}
// else if(number<=89&&number>=70){ 
//     alert("you get an 'B'")
//     console.log("b");}   
// else if(number<=69&&number>=60){
//     alert("you get an 'C'")
//     console.log("c");}  
// else if(number<=59&&number>=50){
//     alert("you get an 'D'")
//     console.log("d");} 
// else {
//     alert("Sorry you are failed 'F'")

//     console.log("f");
//     // for(i=1;i<=100;i++){
//     //     if(i%2 !== 0){
//     //         console.log(i)
//     //     }    
//     }

// let gameNum = 25
// let number1 = prompt("enter a number");
// while(number!=gameNum){
//     number = prompt("you entered a wrong number ges agin");
//     console.log(number)
// }
// let fullName = prompt ("enter your name");
// //let username =`@${fullName}${fullName.length}`;
// let username = '@'+fullName+fullName.length
// console.log(username);

// let arra = [85,97,44,37,76,60];
// let avgArr = 0;
// for (let val of arr){
//     avgArr += val;}
// //let avgArr = (arr[0]+arr[1]+arr[2]+arr[3]+arr[4]+arr[5])/6;
// let avg = avgArr/arr.length;
// console.log(avg);

// let price = [250,645,300,900,50];
// let idx = 0;
// for (let val of price){
//     console.log (`value at index ${idx} = ${val}`);
//     idx++

// }
// for(let i=0; i<price.length; i++){
    
//         console.log(`value at index ${i} = ${price[i]}`);
// }
// let arr = [1,2,3,4,5];
// arr.forEach((val)=>{
//     console.log(val*val);
// })

// console.log("hello");
// let newBtn =document.createElement("button");
// newBtn.innerText="clik me";
// newBtn.style.color="white";
// newBtn.style.backgroundColor="red";

// let div = document.querySelector("div");
// div.style.backgroundColor="white";
// div.append(newBtn)

// let body = document.querySelector("body");
// let btn1 = document.querySelector("#btn1");
// // btn1.ondblclick.alert('button was cliked');
// btn1.onmouseover= () => {
//     alert('button was cliked');  
// }

// btn1.addEventListener("click",() => {
//     body.style.backgroundColor = "red";
// });
let myLeads = [];
const inputEl = document.querySelector("#input-el");
const inputBtn = document.querySelector("#input-btn");
const ulEl = document.querySelector("#ul-el");

inputBtn.addEventListener("click", function(){
    myLeads.push(inputEl.value);
    // console.log(myLeads)
    inputEl.value = "";
    renderLeads()
})

function renderLeads(){
    let listItems = "";
    for ( let i = 0; i< myLeads.length; i++){
        // listItems += "<li><a target='_blank' href='"+myLeads[i]+"'>"+ myLeads[i] + "</a></li>";

        listItems += `
            <li>
                <a target='_blank' href='${myLeads[i]}'>
                    ${myLeads[i]}
                </a>
            </li>
        `;
 
        // console.log(myLeads[i])
        // const li = document.createElement("li");
        // li.textContent = myLeads[i];
        // ulEl.append(li);
        ulEl.innerHTML = listItems;
    }
  }  

let body = document.querySelector("body");
let modeBtn = document.querySelector("#modeBtn");
let currMode = "light";
modeBtn.addEventListener("click",() => {
    if(currMode === "light"){
      currMode = "dark";
      body.style.backgroundColor = "black";
      body.style.color = "white";
    }else{
        currMode = "light";
        body.style.backgroundColor = "white";
        body.style.color = "black";
    }
    
});

