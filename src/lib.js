export function APIURL(city){
    return "https://api.openweathermap.org/data/2.5/weather?q="+city+"&appid=ccd6f85c31c39547b50f44c52cccc6df&units=metric"
}
 export function callAPI(reqMethod, url, data, responseHandler) 
 {
    let options;
    if(reqMethod==="GET" || reqMethod==="DELETE")   
      options={method: reqMethod};
    else
      options={method: reqMethod, headers:{'Content-Type':'application/json'}, body: data};
    fetch(url, options)
    //used to send request in async way
        .then((response) => {
           if(!response.ok)
            throw new Error(response.status+ ' - ' +response.statusText);
           return response.json();
        })
        //used to receive the response from external source
        .then((res) => {responseHandler(res)})
        //used to handle the errors   
        .catch((err) => alert(err)); 
 }

