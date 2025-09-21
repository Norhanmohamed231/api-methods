async function getApi(){
    let result =await fetch('https://fakestoreapi.com/products/')
    let data = await result.json();


      document.querySelector('.product').innerHTML='';
        for(let i=0;i<data.length;i++){

             document.querySelector('.product').innerHTML +=`<div class="col-md-4 mb-4">
            
            <div class='card shadow-sm h-100'>
            <img class='card-img-top ' src='${data[i].image}'height='300px' alt='img not found'>
            <div class='card-body d-flex flex-column'>
            <h3 class="card-title">${data[i].title}</h3>
            <h5 class="card-text">price: ${data[i].price}</h5>
            <p class="card-text ">rate:${data[i].rating.rate}</p>
            <button class='btn btn-primary mt-auto'>Add to card</button>

            </div>
            </div>
            </div>`

        }

    }




getApi()