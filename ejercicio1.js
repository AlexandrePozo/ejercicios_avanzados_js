const movies = [  
  {    title: "Bracula: Condemor II",    duration: 192,    categories: ["comedia", "aventura"],  },  
  {    title: "Spider-Man: No Way Home",    duration: 122,    categories: ["aventura", "acción"],  },  
  {    title: "The Voices",    duration: 223,    categories: ["comedia", "thriller"],  },  
  {    title: "Shrek",    duration: 111,    categories: ["comedia", "aventura", "animación"],  }
];

function getUniqueCategories(moviesList) {
  const categories = [];

  for (const movie of moviesList) {
    for (const category of movie.categories) {
      if (!categories.includes(category)) {
        categories.push(category);
      }
    }
  }

  return categories;
}

console.log(getUniqueCategories(movies));