const moive = {
  id: 1,
  title: "인셉션",
  voteAverage: 8.4,
  voteCount: 35000,
  releaseDate: "2010-07-15",
  isFavorite: false,
};

console.log(moive.title);
console.log(moive.voteAverage);
console.log(moive.isFavorite);

if (moive.voteAverage >= 8) {
  console.log("추천 영화");
} else {
  console.log("일반 영화");
}

if (moive.voteAverage >= 8 && moive.voteCount >= 30000) {
  console.log("인기 추천 영화");
} else {
  console.log("일반 영화");
}

const favoriteButtonText = moive.isFavorite ? "찜 해제" : "찜하기";
console.log(favoriteButtonText);
