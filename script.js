document.querySelectorAll("[data-carousel]").forEach((carousel) => {
        const track = carousel.querySelector(".cs-carousel-track");
        const slides = Array.from(track.querySelectorAll(".cs-slide"));
        const prevBtn = carousel.querySelector(".cs-carousel-btn.prev");
        const nextBtn = carousel.querySelector(".cs-carousel-btn.next");
        const dotsContainer = carousel.querySelector(".cs-carousel-dots");

        if (slides.length <= 1) {
            if (prevBtn) prevBtn.style.display = "none";
            if (nextBtn) nextBtn.style.display = "none";
            return;
        }

        const dots = slides.map((_, index) => {
            const dot = document.createElement("button");
            dot.type = "button";
            dot.className = "cs-carousel-dot" + (index === 0 ? " active" : "");
            dot.setAttribute("aria-label", `Go to slide ${index + 1}`);
            dot.addEventListener("click", () => {
                track.scrollTo({
                    left: index * track.clientWidth,
                    behavior: "smooth"
                });
            });
            dotsContainer.appendChild(dot);
            return dot;
        });

        const getCurrentIndex = () => {
            const slideWidth = slides[0].getBoundingClientRect().width + 18;
            return Math.min(
                slides.length - 1,
                Math.max(0, Math.round(track.scrollLeft / slideWidth))
            );
        };

        const updateDots = () => {
            const activeIndex = getCurrentIndex();
            dots.forEach((dot, i) => {
                dot.classList.toggle("active", i === activeIndex);
            });
        };

        prevBtn.addEventListener("click", () => {
            const current = getCurrentIndex();
            const target = current > 0 ? current - 1 : slides.length - 1;
            track.scrollTo({ left: target * track.clientWidth, behavior: "smooth" });
        });

        nextBtn.addEventListener("click", () => {
            const current = getCurrentIndex();
            const target = current < slides.length - 1 ? current + 1 : 0;
            track.scrollTo({ left: target * track.clientWidth, behavior: "smooth" });
        });

        track.addEventListener("scroll", () => {
            window.requestAnimationFrame(updateDots);
        });
    });