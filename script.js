const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            if (entry.target.classList.contains("stagger-item")) {
                const staggerItems =
                    entry.target.parentElement.querySelectorAll(".stagger-item")
                staggerItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.classList.add("animate")
                    }, index * 200)
                })
            } else {
                entry.target.classList.add("animate")
            }

            observer.unobserve(entry.target)
        }
    })
})

document
    .querySelectorAll(
        ".slide-left, .slide-right, .animate-on-scroll, .scale-up, fade-in, .stagger-item"
    )
    .forEach((el) => {
        observer.observe(el)
    })

function createParticles() {
    const particlesContainer = document.querySelector(".particles")
    const particleCount = 50

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement("div")
        particle.classList.add("particle")
        particle.style.left = Math.random() * 100 + "%"
        particle.style.animationDelay = Math.random() * 15 + "s"
        particle.style.animationDuration = Math.random() * 10 + 10 + "s"
        particlesContainer.appendChild(particle)
    }
}
createParticles()