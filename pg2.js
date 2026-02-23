//goal is to fetch an api in which you can post and send info to the server.


//so we know that our goal is to send information to the server.
//so we are refered as client.

//whenever a client sends information to the server,it packages the data (which is usually in json format) into an
//request object,and this request object is sent over the network to the server 


// let us store the data inside a VARIABLE we want to send
let clientData=  {
   "name": "Apple MacBook Pro 16",
   "data": {
      "year": 2019,
      "price": 1849.99,
      "CPU model": "Intel Core i9",
      "Hard disk size": "1 TB"
   }

}
  
const data=fetch("https://api.restful-api.dev/objects",
    {
        method:"POST",
        headers:{
            "Content-Type":"application/json",
            "Accept":"application/json"
        },
        body:JSON.stringify(clientData)
    });
    const format=data
    .then((res)=>res.json())
    .then((res)=>console.log(res))
    .catch((res)=>{console.log(res)})
    
