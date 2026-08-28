const movie = {
  id: 101,
  title: "Inception",
  voteAverage: 8.4,
  isAdult: false,
};

const movieJson = JSON.stringify(movie);

console.log(movieJson);
console.log(typeof movieJson);
