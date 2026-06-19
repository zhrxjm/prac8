 let areashoes=[
    { id:1 , name:'SPORT SHOE' , descrip:'Lorem ipsum, or lipsum as it is sometimes known', img:'images/1.png', price:80},
    { id:2 , name:'WoMEN SHOE' , descrip:'Lorem ipsum, or lipsum as it is sometimes known', img:'images/4.png', price:39},
    { id:3 , name:'BOOST' , descrip:'Lorem ipsum, or lipsum as it is sometimes known', img:'images/3.png', price:65},

 ]
 let h1elem=document.querySelector('h1')
let img=document.querySelector('img')
 let back=document.getElementById('back')
let des=document.querySelector('.hh')
back.addEventListener('click',function(){
    history.back()
})

 let link= new URLSearchParams(location.search)
 let linkid=link.get('id')
 
 let eachshoe=areashoes.find(function(shoe){
    return shoe.id==Number(linkid)
 })

h1elem.innerHTML=eachshoe.name
img.src=eachshoe.img
des.innerHTML=des.innerHTML+'('+eachshoe.name.toLowerCase()+')'


