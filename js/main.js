let MyCards=document.querySelector(".cards");
let binNumber=document.querySelector(".sidbar .icon .Number");
let binTotal=document.querySelector(".sidbar .icon .total span");
let bodyCard=document.querySelector(".Bin .continer .body-card");
let bin=document.querySelector(".sidbar .icon i")
let myBody=document.querySelector(".body")
let darkModeButton=document.querySelector(".darkMode")
let myBodyOfPage=document.body
let myHeader=document.querySelector(".header");
let myButtonremove=document.querySelectorAll(".button-bin");
let myBinExit=document.querySelector(".exit");
async function getRequest(){
    let myRequestDate= await fetch("/html/broducts.json");
    let myDate= await myRequestDate.json();
    addProduct(myDate)
}

function addProduct(Date){
    for(let i =0;i< Date.length;i++){
        //div continer card
        let myDiv=document.createElement("div");
        myDiv.className="card";
        MyCards.appendChild(myDiv)
        //image of product
        let myImage=document.createElement("img");
        myImage.src=Date[i]["image"]
        myDiv.appendChild(myImage)
        //div continer price
        let myPrice=document.createElement("div");
        myPrice.className="price";
        myDiv.appendChild(myPrice)
        //span of name-product
        let mySpanName=document.createElement("span");
        mySpanName.className="name-product";
        mySpanName.innerHTML=Date[i]["name"];
        myPrice.appendChild(mySpanName);
        //my span Number
        let mySpanNumber=document.createElement("span");
        mySpanNumber.className="Number";
        mySpanNumber.innerHTML=Date[i]["price"]
        myPrice.appendChild(mySpanNumber);
        //my button
        let myButton=document.createElement("button")
        myButton.className="button";
        myButton.innerHTML="Add to Cart"
        myPrice.appendChild(myButton);
        myButton.addEventListener("click",Bin);
        myButton.addEventListener("click",()=>{
            myButton.classList.add("clicked");
            myButton.classList.add(mySpanName.innerHTML)
        });
        myButton.addEventListener("click",()=>{
            binTotal.innerHTML=parseInt(binTotal.innerHTML)+parseInt(mySpanNumber.innerHTML)
        });
        myButton.addEventListener("click",()=>{
            //continer of cards in bin
            let myContinerDivOfBin=document.createElement("div");
            myContinerDivOfBin.className="card";
            bodyCard.appendChild(myContinerDivOfBin);
            //add image in bin
            let myImageBin=document.createElement("img");
            myImageBin.src=myImage.src
            myContinerDivOfBin.appendChild(myImageBin);
            //add continer of price
            let content=document.createElement("div");
            content.classList="content";
            myContinerDivOfBin.appendChild(content);
            //add span Name
            let spanName=document.createElement("span");
            spanName.className="name";
            spanName.innerHTML=mySpanName.innerHTML
            content.appendChild(spanName);
            //add span price
            let spanPrice=document.createElement("span");
            spanPrice.className="price";
            spanPrice.innerHTML=mySpanNumber.innerHTML
            content.appendChild(spanPrice);
            //add span of Number broduct
            let myProductNumber=document.createElement("span");
            myProductNumber.innerHTML="1"
            myProductNumber.className="myProductNumber"
            content.appendChild(myProductNumber)
            //button + & -
            let myContinerDivOfButtonAddMince=document.createElement("div");
            myContinerDivOfButtonAddMince.className="add-minace"
            let myButtonAdd=document.createElement("button");
            let myButtonMinace=document.createElement("button");
            myButtonAdd.innerHTML="+"
            myButtonMinace.innerHTML="-"
            myButtonAdd.className="add"
            myButtonMinace.className="mince"
            myContinerDivOfButtonAddMince.appendChild(myButtonAdd)
            myContinerDivOfButtonAddMince.appendChild(myButtonMinace)
            content.appendChild(myContinerDivOfButtonAddMince)
            //button add event
            myButtonAdd.addEventListener("click",()=>{
                binTotal.innerHTML=parseInt(spanPrice.innerHTML)+parseInt(binTotal.innerHTML);
                binNumber.innerHTML=parseInt(binNumber.innerHTML)+1
                myProductNumber.innerHTML=parseInt(myProductNumber.innerHTML)+1
            })
            //button minace event
            myButtonMinace.addEventListener("click",()=>{
                binTotal.innerHTML=parseInt(binTotal.innerHTML)-parseInt(spanPrice.innerHTML);
                binNumber.innerHTML=parseInt(binNumber.innerHTML)-1
                myProductNumber.innerHTML=parseInt(myProductNumber.innerHTML)-1
                if(myProductNumber.innerHTML==0){
                    myContinerDivOfBin.remove()
                    let myClicked=document.querySelectorAll(".clicked")
                    myClicked.forEach((el)=>{
                    if(el.classList.contains(mySpanName.innerHTML)){
                        el.classList.remove("clicked")
                    }
                })
                }
            })
            //button Remove
            let myButtonRemove=document.createElement("button");
            myButtonRemove.className="button-bin";
            myButtonRemove.innerHTML="remove"
            content.appendChild(myButtonRemove);
            //my Button Remove Event
            myButtonRemove.addEventListener("click",()=>{
                myContinerDivOfBin.remove()
                for(let i =0;i<parseInt(myProductNumber.innerHTML);i++){
                    binTotal.innerHTML=parseInt(binTotal.innerHTML)-parseInt(mySpanNumber.innerHTML);
                    binNumber.innerHTML=+binNumber.innerHTML-1
                }
            })
            myButtonRemove.addEventListener("click",()=>{
                let myClicked=document.querySelectorAll(".clicked")
                myClicked.forEach((el)=>{
                    if(el.classList.contains(mySpanName.innerHTML)){
                        el.classList.remove("clicked")
                    }
                })
            })
            
        });
    }
}
myBinExit.addEventListener("click",binExite)
darkModeButton.addEventListener("click",darkMode)
bin.addEventListener("click",showBin)
function showBin(){
    bodyCard.style.display="block";

}
function Bin(){
    binNumber.innerHTML=+binNumber.innerHTML+1
}
function binExite(){
    bodyCard.style.display="none";
}
let myCard=document.querySelectorAll(".card")
function darkMode(){
    if(darkModeButton.innerHTML===`<i class="fa-solid fa-sun"></i>`){
        darkModeButton.innerHTML=`<i class="fa-solid fa-moon"></i>`
        myBodyOfPage.classList.remove("body-dark")
        myHeader.style.backgroundColor="white"
        bodyCard.style.backgroundColor="white"
        for(let i=0;i<MyCards.children.length;i++){
            MyCards.children[i].classList.remove("dark-mode-card")
        }
    }else{
        darkModeButton.innerHTML=`<i class="fa-solid fa-sun"></i>`
        myBodyOfPage.classList.add("body-dark")
        myHeader.style.backgroundColor="#666"
        bodyCard.style.backgroundColor="#444"
        for(let i=0;i<MyCards.children.length;i++){
            MyCards.children[i].classList.add("dark-mode-card")
        }
    }
}
getRequest();