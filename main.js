
// const userList = document.getElementById("list");
// const form = document.getElementById("form");
// const searchInput = document.getElementById("search");
// const categorySelect = document.getElementById("category");
// const sortSelect = document.getElementById("sort");

// function renderMovies(data) {
//   userList.innerHTML = "";

//   data.forEach(movie => {
//     const li = document.createElement("li");
//     li.className =
//       "w-[260px] bg-[#3a3f44] rounded-lg p-3 text-white shadow-md";

//     li.innerHTML = `
//       <img src="${movie.ImageURL}" class="rounded-md h-[150px] w-full object-cover mb-2" />

//       <h2 class="font-semibold text-sm mb-1">${movie.Title}</h2>

//       <div class="flex items-center gap-2 text-xs text-gray-300 mb-1">
//         ⭐ ${movie.imdb_rating}
//         <span>${movie.movie_year}</span>
//         <span>${movie.runtime} min</span>
//       </div>

//       <p class="text-xs text-gray-400 mb-3">${movie.Categories}</p>

//       <button class="w-full bg-green-600 text-white py-1 rounded">
//         More info
//       </button>
//     `;

//     userList.appendChild(li);
//   });
// }

// renderMovies(movies);


// form.addEventListener("submit", (e) => {
//   e.preventDefault();

//   let result = [...movies];


//   const text = searchInput.value.toLowerCase().trim();
//   if (text) {
//     result = result.filter(m =>
//       m.Title.toLowerCase().includes(text)
//     );
//   }

 
//   if (categorySelect.value !== "all") {
//     result = result.filter(m =>
//       m.Categories.includes(categorySelect.value)
//     );
//   }

  
//   if (sortSelect.value === "year") {
//     result.sort((a, b) => b.movie_year - a.movie_year);
//   }
//   if (sortSelect.value === "rating") {
//     result.sort((a, b) => b.imdb_rating - a.imdb_rating);
//   }

//   renderMovies(result);
// });


// function kinoRender(kino) {
//   userList.innerHTML = "";

//   kino.forEach(obyektlar => {
//     const newLi = document.createElement("li");
//     newLi.className =
//       "relative top-[30px] w-[300px] h-[380px] bg-yellow-400 p-3 flex flex-col items-center gap-[10px] rounded-xl shadow-lg hover:scale-105 transition";

//     newLi.innerHTML = `
     
//        <span class="absolute top-2 right-2 bg-red-600 text-white text-xs px-2 py-1 rounded">
//        ${obyektlar.imdb_id || obyektlar.movie_year}
//      </span>

     
//       <h2 class="font-bold text-lg">${obyektlar.Title}</h2>


//       <img src="${obyektlar.ImageURL}" class="w-[120px]" />

//       <span class="bg-blue-200 text-sm px-3 py-1 rounded-full">
//         ${Array.isArray(obyektlar.type) ? obyektlar.type.join(" ") : obyektlar.type}
//       </span>

      
//       <p class="text-sm">Candy count: ${obyektlar.candy_count ?? "undefined"}</p>
//       <p class="text-sm">${obyektlar.weight}</p>

     
//       <p class="text-xs text-center">
//         ${obyektlar.weaknesses ? obyektlar.weaknesses.join(" ") : ""}
//       </p>

     
//       <span class="absolute bottom-2 left-2 bg-cyan-400 text-black text-xs px-2 py-1 rounded">
//         ${obyektlar.spawn_time || "00:00"}
//       </span>
//     `;

//     userList.appendChild(newLi);
//   });
// }

// pokeRender(movies);


// const pokeForm = document.getElementById("form");
// const pokeInput = document.getElementById("input");

// pokeForm.addEventListener("submit", (e) => {
//   e.preventDefault();

//   const inputValue = pokeInput.value.toLowerCase().trim();
//   const filteredPokes = pokemons.filter(poke => poke.name.toLowerCase().includes(inputValue));
// if(filteredPokes.length === 0){
//   userList.innerHTML = "<p class='text-red-500 h-[20px]'>Pokemon topilmadi.</p>";
// }else{
//   pokeRender(filteredPokes);
// }

//   pokeRender(filteredPokes);
// pokeInput.value = "";
// })




// const userList = document.getElementById("list");








// function renderMovies(kino){
//     movieOta.innerHTML = "";
//     kino.slice(0,40).forEach(objectlar => {
//         const newItem =document.createElement("li");
//         newItem.innerHTML = 
//         `
//         <img src="./images/c:\Users\User\Desktop\Frontend\6-oy\12-imtixon\d359170a592b38e2ff57b90e7ea7a66fa32e241a (1).jpg">
// <h2>${objectlar.title}</h2>
// </div>
// <span>${objectlar.imdb_rating}</span>
// <span>${objectlar.year}</span>
// <span>${objectlar.runtime}</span>

// </div>
// <p>${objectlar.Categories}</p>

//         `

//         movieOta.appendChild(newItem);
        
//     })
// }
// renderMovies(movies);








const movieForm = document.querySelector("#form");
const movieInput = document.querySelector("#input");
const sortSelect = document.querySelector("#select");
const moviesWrapper = document.querySelector("#moviesWrapper");



function renderMovies(kino){
  moviesWrapper.innerHTML = "";
  if(kino.length === 0){
    moviesWrapper.innerHTML = `<p class=" text-red-500">Bunday film topilmadi</p>`;
  }else{
    
  kino.slice(0,40).forEach(objectlar => {
    const newItem = document.createElement("li");
    newItem.className = "w-[300px] bg-[#3a3f44] rounded flex flex-col p-[20px] items-center gap-[20px] text-white shadow-md";   
    newItem.innerHTML = `
          <p class="w-[30px] bg-red-800 text-center">${objectlar.number}</p>

     <img class="rounded" src="./images/d359170a592b38e2ff57b90e7ea7a66fa32e241a (1).jpg" />
     <h2>${objectlar.Title}</h2>
     <div>
      <span>${objectlar.imdb_rating}</span>  ||
      <span>${objectlar.movie_year}</span>  ||
      <span>${objectlar.runtime}</span>
     </div>
      <p>${objectlar.Categories}</p>
      <button class="w-[100px] h-[50px] bg-red-600 text-white py-1 rounded">More info</button>

    `;

    moviesWrapper.appendChild(newItem);
  });
  }
}

renderMovies(movies);


movieForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const inputQimati = movieInput.value.toLowerCase().trim();

  const filteredMovies = movies.filter(movie =>
    movie.Title && typeof movie.Title === "string" && movie.Title.toLowerCase().includes(inputQimati)
  );
  renderMovies(filteredMovies);

})
console.log(movies.Title);



// sortSelect.addEventListener("change", (e) => {
//   const selectedSort = e.target.value;


//   const validMovies = movies.filter(movie => movie.Title && typeof movie.Title === "string");

//   if(selectedSort === "A-Z"){
//     const sortedMovies = [...validMovies].sort((a, b) => a.Title.localeCompare(b.Title));
//     renderMovies(sortedMovies);
//   } else if (selectedSort === "Z-A"){
//     const sortedMovies = [...validMovies].sort((a, b) => b.Title.localeCompare(a.Title));
//     renderMovies(sortedMovies);
//   }


// })


sortSelect.addEventListener("change", (e) => {
  const selectedSort = e.target.value;

  const validMovies = movies.filter(
    movie => movie.Title && typeof movie.Title === "string"
  );

  if (selectedSort === "A-Z") {
    const sortedMovies = [...validMovies].sort((a, b) =>
      a.Title.localeCompare(b.Title)
    );
    renderMovies(sortedMovies);
  } else if (selectedSort === "Z-A") {
    const sortedMovies = [...validMovies].sort((a, b) =>
      b.Title.localeCompare(a.Title)
    );
    renderMovies(sortedMovies);
  }
});
















