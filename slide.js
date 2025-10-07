// Slider automático
    document.addEventListener("DOMContentLoaded", function () {


        let currentIndex = 0;
        const slides = document.querySelectorAll(".main-img.slider img");

        function showSlides(index) {
            slides.forEach((slide, i) => {
                slide.classList.remove("active");
                if (i === index) {
                    slide.classList.add("active");
                }

            });

        }
            function nextSlide() {
                currentIndex = (currentIndex + 1) % slides.length;
                showSlides(currentIndex);

            }
            

        setInterval(nextSlide, 3000); // troca a cada tres segundos
    });



    