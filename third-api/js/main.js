function getApi(){

    fetch('https://dummyjson.com/products')
    .then(function(result){
        return result.json()

    })

    .then(function(data){
         document.querySelector('.product').innerHTML='';
        for(let i=0;i<data.products.length;i++){

             document.querySelector('.product').innerHTML +=`<div class="col-md-4 mb-4">
            
            <div class='card shadow-sm h-100'>
            <img class='card-img-top ' src='${data.products[i].images[0]}'height='300px' alt='img not found'>
            <div class='card-body d-flex flex-column'>
            <h3 class="card-title">${data.products[i].title}</h3>
            <h5 class="card-text">${data.products[i].brand}</h5>
            <p class="card-text ">rate:${data.products[i].rating}</p>
            <button class='btn btn-success mt-auto'>Add to card</button>

            </div>
            </div>
            </div>`

        }

    })

}

getApi()