window.HELP_IMPROVE_VIDEOJS = false;

$(document).ready(function() {
    // Toggle the navbar burger menu on small screens.
    $(".navbar-burger").click(function() {
      $(".navbar-burger").toggleClass("is-active");
      $(".navbar-menu").toggleClass("is-active");
    });

    if (typeof bulmaSlider !== 'undefined') {
      bulmaSlider.attach();
    }
})
