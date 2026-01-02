


// function ColorSwitcher(colorChange){
//     let bodyTag=document.querySelector('body');
//     bodyTag.style.backgroundColor=colorChange;


    




// }
// let  btnTag =document.querySelectorAll('button');
// console.log(btnTag);
// btnTag.forEach(Element=>{
//     Element.addEventListener('click', (e) =>{
//         // console.log(e.target.value);

//         ColorSwitcher(e.target.value)



//     });





// })


// colorChange()





function colorSwitcher( color){

    let body =document.querySelector('body')
    body.style.backgroundColor=color;
    // console.log(body);
  



}


  let button=document.querySelectorAll('button')
//  console.log(button);
 button.forEach(elm =>{
    elm.addEventListener("click",(e)=>{
      colorSwitcher(e.target.value)



    })

 })
 color();