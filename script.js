// Theme Toggle Logic with Persistence
function toggleDark() {
    const body = document.body;
    body.classList.toggle("light");
    const isLight = body.classList.contains("light");
    localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
    updateThemeIcon(isLight);
}

function updateThemeIcon(isLight) {
    const btn = document.getElementById("darkBtn");
    if (btn) btn.innerHTML = isLight ? "🌙" : "☀️";
}

// Initialize Theme on Page Load
document.addEventListener("DOMContentLoaded", () => {
    const savedTheme = localStorage.getItem("portfolio-theme");
    if (savedTheme === "light") {
        document.body.classList.add("light");
        updateThemeIcon(true);
    } else {
        updateThemeIcon(false);
    }
    
    // Typing Effect for Hero Subheader
    const typingElement = document.querySelector(".typing-text");
    if (typingElement) {
        const textArray = ["Software Engineer", "Web Developer", "Problem Solver"];
        let textIndex = 0;
        let charIndex = 0;
        
        function type() {
            if (charIndex < textArray[textIndex].length) {
                typingElement.innerHTML += textArray[textIndex].charAt(charIndex);
                charIndex++;
                setTimeout(type, 100);
            } else {
                setTimeout(erase, 2000);
            }
        }
        
        function erase() {
            if (charIndex > 0) {
                typingElement.innerHTML = textArray[textIndex].substring(0, charIndex - 1);
                charIndex--;
                setTimeout(erase, 50);
            } else {
                textIndex = (textIndex + 1) % textArray.length;
                setTimeout(type, 500);
            }
        }
        
        setTimeout(type, 1000);
    }

    // 3D Tilt Effect Initialization
    init3DTilt();
});

function init3DTilt() {
    const cards = document.querySelectorAll('[data-tilt]');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Adjust sensitivity (lower number = more subtle)
            const rotateX = ((y - centerY) / centerY) * -15; 
            const rotateY = ((x - centerX) / centerX) * 15;
            
            card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'rotateX(0deg) rotateY(0deg)';
        });
    });
}
