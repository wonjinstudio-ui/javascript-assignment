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

