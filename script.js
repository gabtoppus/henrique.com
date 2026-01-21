$(document).ready(function () {
  let aberto = false;
  $(".happy").on("click", function () {
    if (!aberto) {
      $(".card").stop().animate(
        {
          top: "-120px",
          opacity: 1
        },
        600
      );
      aberto = true;
    } else {
      $(".card").stop().animate(
        {
          top: "5px",
          opacity: 1
        },
        600
      );
      aberto = false;
    }
  });
});
$(".love-button").click(function () {
  window.location.href = "https://gabtoppus.github.io/henriquemeuamor/";
});