const movies = [

{
title:"Avengers",
img:"https://m.media-amazon.com/images/I/71+lbscQrAL._AC_UF894,1000_QL80_.jpg"
},

{
title:"Batman",
img:"https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg"
},

{
title:"Joker",
img:"https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"
},

{
title:"Interstellar",
img:"https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"
},

{
title:"Titanic",
img:"https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg"
},

{
title:"Spider-Man",
img:"https://image.tmdb.org/t/p/w500/5P8SmMzSNYikXpxil6BYzJ16611.jpg"
},

{
title:"Inception",
img:"https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg"
}

];

const row = document.getElementById("movieRow");

function displayMovies(list){

row.innerHTML="";

list.forEach(movie=>{

row.innerHTML += `

<div class="movie min-w-[180px] overflow-hidden rounded-lg">

<img src="${movie.img}" class="w-[180px] h-[260px] object-cover">

<p class="text-center mt-2 text-sm">${movie.title}</p>

</div>

`;

});

}

displayMovies(movies);


document.getElementById("search").addEventListener("keyup",function(){

let value=this.value.toLowerCase();

let filtered = movies.filter(m => m.title.toLowerCase().includes(value));

displayMovies(filtered);

});