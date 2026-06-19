// DOM => Document Object Model
// BOM => Browser Object Model
 let areashoes=[
    { id:1 , name:'SPORT SHOE' , descrip:'Lorem ipsum, or lipsum as it is sometimes known', img:'images/1.png', price:80},
    { id:2 , name:'woMEN SHOE' , descrip:'Lorem ipsum, or lipsum as it is sometimes known', img:'images/4.png', price:39},
    { id:3 , name:'BOOST' , descrip:'Lorem ipsum, or lipsum as it is sometimes known', img:'images/3.png', price:65},

 ]
 let box=document.querySelector('.container')
areashoes.forEach(function(shoes){
         box.insertAdjacentHTML('beforeend','<div class="product-card"><h1>'+shoes.name+'</h1><p>'+shoes.descrip+'</p><div class="product-pic" style="background-image: url('+shoes.img+');"></div><div class="product-info"><div class="product-price">$'+shoes.price+'</div><a href="product.html?id='+ shoes.id +'" class="product-button">See More</a></div></div>')
})

