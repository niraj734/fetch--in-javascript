//so in pg2 we used .then and executed the program now lets execute using async/await.
let clientData={
   "name": "Apple MacBook Pro 16",
   "data": {
      "year": 2019,
      "price": 1849.99,
      "CPU model": "Intel Core i9",
      "Hard disk size": "1 TB"
   }
}
async function dataaaaaaa() {
   try{
    const data=await fetch("https://api.restful-api.dev/objects",{
        method:"POST",
        headers:{
            "Content-type":"application/json",//if we want a key which has space or special character then use it in a adouble quotes
            Accept:"application/json",
        },
        body:JSON.stringify(clientData)

    });
   const format=await data.json()
   console.log(format);
   }
   catch(error){
    console.log(error);
    
   }
   

}
dataaaaaaa()


//alike this https://restful-api.dev/ open the link and alike post use all the other methods which we have.