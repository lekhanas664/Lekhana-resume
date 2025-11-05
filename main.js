// Show current year in footer
$(document).ready(function() {
  $("#year").text(new Date().getFullYear());
});

// Toggle mobile navigation
$(".menu-toggle").click(function() {
  $(".nav").toggleClass("show");
});

// Add a fun animation effect for buttons
$(".btn").hover(
  function() {
    $(this).css("box-shadow", "0 0 15px #ff007f");
  },
  function() {
    $(this).css("box-shadow", "none");
  }
);

// Smooth scroll effect for links (optional)
$("a").on("click", function(e) {
  if (this.hash !== "") {
    e.preventDefault();
    const hash = this.hash;
    $("html, body").animate({
      scrollTop: $(hash).offset()?.top
    }, 800);
  }
});
