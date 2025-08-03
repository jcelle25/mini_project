// Starter data
const movies = [
  { title: "Inception", genre: "Sci-Fi", rating: 8.8 },
  { title: "Frozen", genre: "Animation", rating: 7.5 },
  { title: "The Godfather", genre: "Crime", rating: 9.2 },
  { title: "Interstellar", genre: "Sci-Fi", rating: 8.6 }
];

// Start coding here...

const recommend = (movie, minRating = 8) => movie.rating >= minRating;

const filteredMovies = movies.filter(movie => recommend(movie));

const formattedMovies = filteredMovies.map(
  ({ title, genre, rating }) => `${title} (${genre}) - ${rating} ⭐`
);

console.log("Recommended Movies:");
formattedMovies.forEach(movie => console.log(movie));