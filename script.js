function calculate(){

let name1=document.getElementById("name1").value.toLowerCase().replace(/ /g,"");
let name2=document.getElementById("name2").value.toLowerCase().replace(/ /g,"");

// convert names to arrays
let arr1=name1.split("");
let arr2=name2.split("");

// remove common letters
for(let i=0;i<arr1.length;i++){
    let index=arr2.indexOf(arr1[i]);
    if(index!=-1){
        arr1.splice(i,1);
        arr2.splice(index,1);
        i--;
    }
}

// count remaining letters
let count=arr1.length+arr2.length;

let flames=["F","L","A","M","E","S"];

// flames elimination process
while(flames.length>1){

let index=(count%flames.length)-1;

if(index>=0){
let right=flames.slice(index+1);
let left=flames.slice(0,index);
flames=right.concat(left);
}
else{
flames.pop();
}

}

let result=flames[0];

let relations={
F:["Friends","🤝"],
L:["Love","❤️"],
A:["Affection","😊"],
M:["Marriage","💍"],
E:["Enemies","😠"],
S:["Siblings","👨‍👩‍👧"]
};

// show result
document.getElementById("symbol").innerHTML=relations[result][1];

document.getElementById("text").innerHTML=
name1+" "+relations[result][1]+" "+name2+"<br>"+relations[result][0];


// percentage based on count
let percentage=(count*7)%101;

document.getElementById("percentText").innerText=
"Compatibility: "+percentage+"%";

document.getElementById("progressBar").style.width=
percentage+"%";

}