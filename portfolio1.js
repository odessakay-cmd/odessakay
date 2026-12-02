
            document.addEventListener("DOMContentLoaded", () => {
                
                window.addEventListener("load", () => {
                    document.body.classList.add("images-ready");
                    }, { once: true });
                const background = document.querySelector(".background");
                const portfolioButton = document.querySelector("#portfolio-button");
                const portfolioSection = document.querySelector("#portfolio");
                const cover = document.querySelector(".cover");
                const navBar = document.querySelector(".nav-bar");
                const gallerySections = document.querySelectorAll(".gallery-section");
                const infoSections = document.querySelectorAll(".info-section");
                const imageDialog = document.querySelector(".image-dialog");
                const dialogImage = document.querySelector(".dialog-image");
                const dialogClose = document.querySelector(".dialog-close");

                function showPage(pageName) {
                    const showingPortfolio = pageName === "portfolio";
                    const showingCover = pageName === "cover";
                    const showingGallery = pageName === "gallery";
                    cover.classList.toggle("page-hidden", !showingCover);
                    portfolioSection.classList.toggle("page-active", showingPortfolio);
                    navBar.classList.toggle("nav-hidden", showingCover);
                    infoSections.forEach((section) => {
                        const isSelected = section.id === pageName;
                        section.classList.toggle("page-active", isSelected);
                        section.setAttribute("aria-hidden", String(!isSelected));
                    });
                    if (!showingGallery) {
                        gallerySections.forEach((gallery) => {
                            gallery.classList.remove("page-active");
                            gallery.setAttribute("aria-hidden", "true");
                        });
                    }
                }

                document.querySelectorAll("[data-page]").forEach((button) => {
                    button.addEventListener("click", () => {
                        showPage(button.dataset.page);
                    });
                });

                portfolioButton.addEventListener("click", () => {
                    showPage("portfolio");
                });

                const galleryNames = {
                    art: "Art & Animation",
                    graphic: "Graphic Design",
                    photo: "Photography & Videography"
                };

                document.querySelectorAll("[data-gallery]").forEach((button) => {
                    button.addEventListener("click", () => {
                        gallerySections.forEach((gallery) => {
                            gallery.classList.remove("page-active");
                            gallery.setAttribute("aria-hidden", "true");
                        });
                        const selectedGallery =
                            document.querySelector(`#gallery-${button.dataset.gallery}`);
                        selectedGallery.classList.add("page-active");
                        selectedGallery.setAttribute("aria-hidden", "false");
                        showPage("gallery");
                    });
                });

                document.querySelectorAll("[data-gallery-back]").forEach((button) => {
                    button.addEventListener("click", () => showPage("portfolio"));
                });

                document.querySelectorAll(".gallery-image").forEach((button) => {
                    button.addEventListener("click", () => {
                        const thumbnail = button.querySelector("img");
                        dialogImage.src = thumbnail.dataset.fullSrc || thumbnail.src;
                        dialogImage.alt = thumbnail.alt;
                        imageDialog.showModal();
                    });
                });

                dialogClose.addEventListener("click", () => imageDialog.close());
                imageDialog.addEventListener("click", (event) => {
                    if (event.target === imageDialog) imageDialog.close();
                });
                const particleSources = [
                    document.querySelector(".particle1").src,
                    document.querySelector(".particle2").src
                ];
                const cursor = { x: 0, y: 0 };
                const particles = [];

                for (let i = 0; i < 6; i++) {
                    const particle = document.createElement("img");
                    particle.className = "particle";
                    particle.src = particleSources[Math.floor(Math.random() * particleSources.length)];
                    particle.alt = "";

                    const size = 70 + Math.random() * 40;
                    particle.style.width = `${size}px`;
                    background.appendChild(particle);

                    particles.push({
                        element: particle,
                        x: Math.random() * window.innerWidth,
                        y: Math.random() * window.innerHeight,
                        vx: (Math.random() - 0.5) * 0.8,
                        vy: (Math.random() - 0.5) * 0.8,
                        size,
                        phase: Math.random() * Math.PI * 2,
                        depth: 4 + Math.random() * 10
                    });
                }

                window.addEventListener("pointermove", (event) => {
                    cursor.x = event.clientX / window.innerWidth - 0.5;
                    cursor.y = event.clientY / window.innerHeight - 0.5;
                    const moveX = cursor.x * 10;
                    const moveY = cursor.y * 10;
                    background.style.setProperty(
                        "--background-transform",
                        `translate(${moveX}px, ${moveY}px)`
                    );
                });

                let time = 0;
                function animate() {
                    time += 0.012;

                    particles.forEach((particle) => {
                        particle.vx *= 0.985;
                        particle.vy *= 0.985;
                        particle.x += particle.vx;
                        particle.y += particle.vy;

                        if (particle.x < -particle.size) particle.x = window.innerWidth;
                        if (particle.x > window.innerWidth) particle.x = -particle.size;
                        if (particle.y < -particle.size) particle.y = window.innerHeight;
                        if (particle.y > window.innerHeight) particle.y = -particle.size;

                        const naturalX = Math.sin(time + particle.phase) * 3;
                        const naturalY = Math.cos(time * 0.8 + particle.phase) * 3;
                        const cursorX = cursor.x * particle.depth;
                        const cursorY = cursor.y * particle.depth;

                        particle.element.style.transform =
                            `translate3d(${particle.x + naturalX + cursorX}px, ${particle.y + naturalY + cursorY}px, 0)`;
                    });

                    requestAnimationFrame(animate);
                }

                animate();
            });
