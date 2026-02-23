// fetch("https://catfact.ninja/fact")
// .then((res)=>console.log(res))
// .catch((res)=>console.log(res))
//so what these 3 lines of code explain us is:-
/*
1.fecth() always returns a promise.and since it returns a promise either it will be resolved or rejected.
2.If resolved->this promise return a Response object whichbasically contains metadata like statuCodes,statusTexts and etc inshort it has a raw data.
3.If rejected->this executes the .catch()
*/

// //now we know that its a raw data so leta convert that into js object
//  fetch("https://catfact.ninja/fact")
//  .then((res)=>res.json())//.json()alsp returns a promise
//  .then((res)=>console.log(res))
//  .catch((res)=>console.log(res))



//now we know that its a raw data so leta convert that into text strings
 fetch("https://catfact.ninja/fact")
 .then((res)=>res.text())//.json()alsp returns a promise
 .then((res)=>console.log(res))
 .catch((res)=>console.log(res))


 //using asyn and await

async function getFact(){
    const data=await  fetch("https://catfact.ninja/fact")
    // console.log(data);

    // if you want the raw data in json format
    const format=await data.json()
    console.log(format);
    
    
    
 }
getFact()