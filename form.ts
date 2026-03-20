let title=document.querySelector<HTMLInputElement>("#title");
let ImgUrl=document.querySelector<HTMLInputElement>("#ImgUrl");
let ImgPrice=document.querySelector<HTMLInputElement>("#ImgPrice");
let WebLink=document.querySelector<HTMLInputElement>("#WebLink");
let Description=document.querySelector<HTMLInputElement>("#Description");
let submitBtn=document.querySelector<HTMLInputElement>("submit");
let form = document.querySelector("form");

form?.addEventListener("submit",(event)=>{
    event.preventDefault(); 
    let div=document.createElement("div");
    div.innerHTML=`
        <p><b>Title:</b>${title?.value}</p>
        <img src="${ImgUrl.value}" alt="Image" width="200">
        <p><b>ImagePrice:</b>${ImgPrice.value}</p>
         <a href="${WebLink?.value}" target="_blank">Visit Product</a>
        <p><b>Description:</b>${Description}</p>
        <hr>
        `;
        document.body.appendChild(div);
})




