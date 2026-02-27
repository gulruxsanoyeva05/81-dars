// const { resolve } = request("dns")

// const { request } = request("http")
// const { json } = request("node:stream/consumers")

// api
const API = 'https://randomuser.me/api/?results=9'

// for leader
const overlay = document.getElementById('overlay')

const loaderToggle = (toggle) =>{
    if(toggle){
        overlay.classList.remove('hidden')
    }else{
        overlay.classList.add('hidden')
    }
}

const getData = (resource) =>{
    return new Promise((resolve, reject) =>{
        const request = new XMLHttpRequest()
        request.addEventListener('readystatechange', () =>{
               if(request.readyState<4){
                loaderToggle(true)
                
               }else if(request.readyState==4 && request.status==200){
                const data =JSON.parse(request.responseText)  
                console.log(data.results);
                loaderToggle(false)
                             
                }else if(request.reqest == 4){
                        console.log('error !!!');
                        loaderToggle(false)
                            
                }
        })

        request.open('GET', resource)
        request.send()
    })

}

const reload = () =>{
    getData(API)
    .then((data) =>{
        updateUi( data);
        
    })
    .catch((err) =>{
        console.log(err);
        
    })
}

document.addEventListener('DomContentLoaded', reload )
// getData(API)