const getMovieMessage = (title, voteAverage) => {
  return `${title}의 평점은 ${voteAverage}점 입니다.`;
};

const title = "인셉션";
const voteAverage = 8.4;

console.log(getMovieMessage(title, voteAverage));

const titleElement = document.querySelector(".title");
titleElement.textContent = "오늘의 추천 영화";

const descriptionElement = document.querySelector(".description");
descriptionElement.classList.add("text-primary", "fw-bold");

const movieList = document.querySelector("#movie-list");
const movieCard = document.createElement("div");
movieCard.textContent = getMovieMessage(title, voteAverage);
movieCard.classList.add("border", "rounded", "p-3", "mb-2");
movieList.append(movieCard);

const getMovieMessage2 = getMovieMessage("인터스텔라", 8.7);
const movieCard2 = document.createElement("div");
movieCard2.textContent = getMovieMessage2;
movieCard2.classList.add("border", "rounded", "p-3", "mb-2");
movieList.append(movieCard2);

// movieCard2.remove();
