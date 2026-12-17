
document.addEventListener("DOMContentLoaded", function () {

    const slides = document.querySelectorAll(".slide");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");

    const music = document.getElementById("backgroundMusic");
    const musicButton = document.getElementById("musicButton");
    const musicIcon = document.getElementById("musicIcon");

    let currentSlide = 0;
    let musicStarted = false;

    // PERPINDAHAN SLIDE

    function showSlide(index) {
        slides[currentSlide].classList.remove("active");

        currentSlide = Math.max(
            0,
            Math.min(index, slides.length - 1)
        );

        slides[currentSlide].classList.add("active");

        prevBtn.disabled = currentSlide === 0;
        nextBtn.disabled = currentSlide === slides.length - 1;
    }

    nextBtn.addEventListener("click", function () {
        if (currentSlide < slides.length - 1) {
            showSlide(currentSlide + 1);
        }
    });

    prevBtn.addEventListener("click", function () {
        if (currentSlide > 0) {
            showSlide(currentSlide - 1);
        }
    });

    // KEYBOARD

    document.addEventListener("keydown", function (event) {
        if (event.key === "ArrowRight") {
            showSlide(currentSlide + 1);
        }

        if (event.key === "ArrowLeft") {
            showSlide(currentSlide - 1);
        }
    });

    // SWIPE HP

    let touchStartX = 0;
    let touchEndX = 0;

    const presentation = document.getElementById("presentation");

    presentation.addEventListener("touchstart", function (event) {
        touchStartX = event.changedTouches[0].screenX;
    }, { passive: true });

    presentation.addEventListener("touchend", function (event) {
        touchEndX = event.changedTouches[0].screenX;

        const difference = touchStartX - touchEndX;

        if (Math.abs(difference) > 60) {
            if (difference > 0) {
                showSlide(currentSlide + 1);
            } else {
                showSlide(currentSlide - 1);
            }
        }
    }, { passive: true });

    // MUSIK

    musicButton.addEventListener("click", async function () {
        try {
            if (!musicStarted || music.paused) {
                await music.play();
                musicStarted = true;
            } else {
                music.pause();
            }
        } catch (error) {
            console.error("Musik gagal diputar:", error);
            alert("Musik belum bisa diputar. Periksa file music/music.mp3.");
        }
    });

    music.addEventListener("play", function () {
        musicIcon.textContent = "Ⅱ";
        musicButton.setAttribute("aria-label", "Jeda musik");
        musicButton.setAttribute("aria-pressed", "true");
    });

    music.addEventListener("pause", function () {
        musicIcon.textContent = "▶";
        musicButton.setAttribute("aria-label", "Putar musik");
        musicButton.setAttribute("aria-pressed", "false");
    });

    // MUSIK TETAP BERJALAN SAAT PINDAH SLIDE

    showSlide(0);

});
