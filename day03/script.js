const getMovieMessage = (title, voteAverage) => {
  return `${title}의 평점은 ${voteAverage}점 입니다.`;
};

const title = "인셉션";
const voteAverage = 8.4;

console.log(getMovieMessage(title, voteAverage));
