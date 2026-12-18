const slider = document.getElementById("heroSlider");
        const carousel = new bootstrap.Carousel(slider, { interval: false });
        const videos = slider.querySelectorAll("video");

        function playActiveVideo() {
            videos.forEach(function (video) {
                video.pause();
            });
            const active = slider.querySelector(".carousel-item.active video");
            active.currentTime = 0;
            active.play().catch(function () { });
        }

        videos.forEach(function (video) {
            video.addEventListener("ended", function () {
                carousel.next();
            });
        });

        slider.addEventListener("slid.bs.carousel", playActiveVideo);
        playActiveVideo();



        // <============ on scrll===========
const navbar = document.querySelector('.main-header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

//--------------------------toggle-btn-js------------------------

$(".navbar-toggler").click(function () {

    $(this).toggleClass('togle');

    $("html").toggleClass("myClass");

});