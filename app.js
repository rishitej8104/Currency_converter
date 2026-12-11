const BASE_URL = "https://api.frankfurter.dev/v2/rate";

const dropdowns=document.querySelectorAll(".dropdown select");
const but=document.querySelector("form button");
const msg=document.querySelector(".msg");
const fromcurr=document.querySelector(".from select")
const tocurr=document.querySelector(".to select")


for(let select of dropdowns){
      for(code in countryList){
        let newoption= document.createElement("option");
        newoption.innerText=code;
        newoption.value=code;
        select.append(newoption);
         if(select.name==="from"&& code==="USD"){
            newoption.selected="selected"
         } else if(select.name==="to"&& code==="INR"){
            newoption.selected="selected"
         }

      }
      select.addEventListener(("change"),(evt)=>{
        updateflag(evt.target);

      })
     
}

const getexchange= async ()=>{
    let amount=document.querySelector(".amount input");
     let amtval=amount.value;
   if(amtval===''|| amtval<1){
      amtval=1;
      amount.value=1;
   }
   
    URL=`${BASE_URL}/${fromcurr.value.toLowerCase()}/${tocurr.value.toLowerCase()}.json`;
   let responce=  await fetch(URL);
   let data = await responce.json();
   let rate= data.rate;
   let decimalamount= amtval * rate;
   let finalamount=decimalamount.toFixed(2);
   msg.innerText=`${amtval} ${fromcurr.value}=${finalamount} ${tocurr.value}`
}


const updateflag=(element)=>{
 let code=element.value;
 let countrycode= countryList[code];
 let newsrc=`https://flagsapi.com/${countrycode}/flat/64.png`;
 let img= element.parentElement.querySelector("img");
 img.src= newsrc;
}


   but.addEventListener("click",(evt)=>{
   evt.preventDefault();
   getexchange();
  
    })
    window.addEventListener("load",()=>{
   getexchange();
    })

