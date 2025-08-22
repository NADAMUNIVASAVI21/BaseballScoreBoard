let count = 0;
let cnt=0;
let countEl1=document.getElementById("count-el1");
let countEl2=document.getElementById("count-el2");
function add1(){
    count+=1;
    countEl1.textContent=count;
}
function add2(){
    count+=2;
    countEl1.textContent=count;
}
function add3(){
    count+=3;
    countEl1.textContent=count;
}
function a1(){
    cnt+=1;
    countEl2.textContent=cnt;
}
function a2(){
    cnt+=2;
    countEl2.textContent=cnt;
}
function a3(){
    cnt+=3;
    countEl2.textContent=cnt;
}