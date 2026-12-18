// Wait until the HTML page is fully loaded
document.addEventListener('DOMContentLoaded', function () {
  /* ========================================================================
     1. Close Mobile Navbar When a Link Is Clicked
     ======================================================================== */
  var primaryNavbar = document.getElementById('primaryNavbar');
  if (primaryNavbar && window.bootstrap) {
    var navLinks = primaryNavbar.querySelectorAll('.nav-link');
    for (var i = 0; i < navLinks.length; i++) {
      navLinks[i].addEventListener('click', function () {
        if (primaryNavbar.classList.contains('show')) {
          var bsOffcanvas = window.bootstrap.Offcanvas.getOrCreateInstance(primaryNavbar);
          bsOffcanvas.hide();
        }
      });
    }
  }

  /* ========================================================================
     2. Owl Carousel 2 Sliders (Sectors & Insights)
     ======================================================================== */
  $('#sectorsCarousel').owlCarousel({
    loop: true,
    margin: 26,
    nav: true,
    dots: false,
    autoplay: true,
    autoplayTimeout: 3500,
    autoplayHoverPause: true,
    smartSpeed: 700,
    navText: [
      '<img src="images/sectors-nav-prev.svg" alt="Previous sector" width="40" height="40" />',
      '<img src="images/sectors-nav-next.svg" alt="Next sector" width="40" height="40" />'
    ],
    responsive: {
      0: {
        items: 1
      },
      576: {
        items: 2
      },
      992: {
        items: 3
      },
      1200: {
        items: 4
      }
    }
  });

  $('#insightsCarousel').owlCarousel({
    loop: true,
    margin: 24,
    nav: true,
    dots: false,
    autoplay: true,
    autoplayTimeout: 3500,
    autoplayHoverPause: true,
    smartSpeed: 700,
    navText: [
      '<img src="images/insights-nav-prev.svg" alt="Previous insight" width="40" height="40" />',
      '<img src="images/insights-nav-next.svg" alt="Next insight" width="40" height="40" />'
    ],
    responsive: {
      0: {
        items: 1
      },
      576: {
        items: 2
      },
      992: {
        items: 3
      },
      1200: {
        items: 3
      }
    }
  });

});
