
// Variables globales
let currentSection = 1;
const totalSections = 5;
let brideName = '';

// Función para crear corazones flotantes
function createFloatingHearts() {
    const heartsContainer = document.getElementById('heartsBackground');
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'heart-float';
        heart.innerHTML = Math.random() > 0.5 ? '💖' : '💕';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
        heart.style.animationDelay = Math.random() * 2 + 's';
        
        heartsContainer.appendChild(heart);
        
        // Remover el corazón después de la animación
        setTimeout(() => {
            if (heart.parentNode) {
                heart.remove();
            }
        }, 8000);
    }, 300);
}

// Función para mostrar el contenido principal
function showContent() {
    brideName = document.getElementById('brideNameInput').value.trim();
    
    if (brideName === '') {
        alert('Por favor, escribe tu nombre, mi amor 💕');
        return;
    }

    // Personalizar mensajes con el nombre
    personalizeMessages();
    
    // Cambiar de pantalla
    document.getElementById('welcome-screen').style.display = 'none';
    document.getElementById('main-content').style.display = 'block';
    
    // Actualizar navegación
    updateNavigation();
}

// Función para personalizar mensajes con el nombre
function personalizeMessages() {
    // Actualizar títulos y mensajes con el nombre
    const titleElements = document.querySelectorAll('.section-title');
    if (titleElements[0]) {
        titleElements[0].textContent = `Para Mi Amor, ${brideName}`;
    }
    
    // Personalizar mensaje final
    const finalMessage = document.querySelector('.final-message div');
    if (finalMessage) {
        finalMessage.textContent = `¡Te Amo, ${brideName}!`;
    }
}

// Función para ir a la siguiente sección
function nextSection() {
    if (currentSection < totalSections) {
        // Ocultar sección actual
        const currentSectionElement = document.getElementById(`section${currentSection}`);
        if (currentSectionElement) {
            currentSectionElement.style.display = 'none';
        }
        
        // Mostrar siguiente sección
        currentSection++;
        const nextSectionElement = document.getElementById(`section${currentSection}`);
        if (nextSectionElement) {
            nextSectionElement.style.display = 'block';
        }
        
        updateNavigation();
    }
}

// Función para ir a la sección anterior
function previousSection() {
    if (currentSection > 1) {
        // Ocultar sección actual
        const currentSectionElement = document.getElementById(`section${currentSection}`);
        if (currentSectionElement) {
            currentSectionElement.style.display = 'none';
        }
        
        // Mostrar sección anterior
        currentSection--;
        const prevSectionElement = document.getElementById(`section${currentSection}`);
        if (prevSectionElement) {
            prevSectionElement.style.display = 'block';
        }
        
        updateNavigation();
    }
}

// Función para actualizar la navegación
function updateNavigation() {
    const sectionCounter = document.getElementById('sectionCounter');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (sectionCounter) {
        sectionCounter.textContent = `${currentSection} / ${totalSections}`;
    }
    
    if (prevBtn) {
        prevBtn.disabled = currentSection === 1;
    }
    
    if (nextBtn) {
        nextBtn.disabled = currentSection === totalSections;
        
        if (currentSection === totalSections) {
            nextBtn.style.display = 'none';
        } else {
            nextBtn.style.display = 'block';
        }
    }
}

// Función para mostrar sorpresa
function showSurprise() {
    const surpriseMessage = `🎉 ¡Sorpresa ${brideName}! 💍

Esta es solo una pequeña muestra de todo mi amor por ti. 
El día de nuestra boda será el más feliz de mi vida. 

¡Te amo con todo mi corazón! 💖

FELIZ DIA MI AMOR...💖😉`;
    
    alert(surpriseMessage);
}

// Función para reiniciar la aplicación
function resetApp() {
    // Volver a la pantalla inicial
    document.getElementById('main-content').style.display = 'none';
    document.getElementById('welcome-screen').style.display = 'block';
    
    // Limpiar input
    const nameInput = document.getElementById('brideNameInput');
    if (nameInput) {
        nameInput.value = '';
    }
    
    // Reiniciar variables
    currentSection = 1;
    brideName = '';
    
    // Ocultar todas las secciones excepto la primera
    for (let i = 2; i <= totalSections; i++) {
        const sectionElement = document.getElementById(`section${i}`);
        if (sectionElement) {
            sectionElement.style.display = 'none';
        }
    }
    
    // Mostrar primera sección
    const firstSection = document.getElementById('section1');
    if (firstSection) {
        firstSection.style.display = 'block';
    }
}

// Función para manejar navegación con teclado
function handleKeyboardNavigation(event) {
    const mainContent = document.getElementById('main-content');
    const welcomeScreen = document.getElementById('welcome-screen');
    
    // Si estamos en el contenido principal
    if (mainContent && mainContent.style.display === 'block') {
        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            previousSection();
        } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            nextSection();
        }
    } 
    // Si estamos en la pantalla de bienvenida
    else if (welcomeScreen && welcomeScreen.style.display !== 'none') {
        if (event.key === 'Enter') {
            event.preventDefault();
            showContent();
        }
    }
}

// Función de inicialización
function initializeApp() {
    // Crear corazones flotantes
    createFloatingHearts();
    
    // Configurar eventos de teclado
    document.addEventListener('keydown', handleKeyboardNavigation);
    
    // Asegurar que la primera sección esté visible
    const firstSection = document.getElementById('section1');
    if (firstSection) {
        firstSection.style.display = 'block';
    }
    
    // Configurar navegación inicial
    updateNavigation();
    
    console.log('💖 Aplicación romántica inicializada correctamente');
}

// Función para manejar errores
function handleError(error) {
    console.error('Error en la aplicación:', error);
    alert('Ha ocurrido un error inesperado. Por favor, recarga la página.');
}

// Event listeners adicionales
document.addEventListener('DOMContentLoaded', function() {
    try {
        initializeApp();
    } catch (error) {
        handleError(error);
    }
});

// Manejar errores globales
window.addEventListener('error', function(event) {
    handleError(event.error);
});

// Función para detectar dispositivos móviles
function isMobileDevice() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// Optimizaciones para móviles
if (isMobileDevice()) {
    // Reducir la frecuencia de creación de corazones en móviles
    const originalCreateHearts = createFloatingHearts;
    createFloatingHearts = function() {
        const heartsContainer = document.getElementById('heartsBackground');
        
        setInterval(() => {
            const heart = document.createElement('div');
            heart.className = 'heart-float';
            heart.innerHTML = Math.random() > 0.5 ? '💖' : '💕';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
            heart.style.animationDelay = Math.random() * 2 + 's';
            
            heartsContainer.appendChild(heart);
            
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.remove();
                }
            }, 8000);
        }, 600); // Menos frecuente en móviles
    };
}

// Funciones de utilidad
function fadeIn(element, duration = 300) {
    element.style.opacity = 0;
    element.style.display = 'block';
    
    let start = null;
    function animate(timestamp) {
        if (!start) start = timestamp;
        const progress = timestamp - start;
        
        element.style.opacity = Math.min(progress / duration, 1);
        
        if (progress < duration) {
            requestAnimationFrame(animate);
        }
    }
    
    requestAnimationFrame(animate);
}

function fadeOut(element, duration = 300) {
    let start = null;
    function animate(timestamp) {
        if (!start) start = timestamp;
        const progress = timestamp - start;
        
        element.style.opacity = Math.max(1 - progress / duration, 0);
        
        if (progress < duration) {
            requestAnimationFrame(animate);
        } else {
            element.style.display = 'none';
        }
    }
    
    requestAnimationFrame(animate);
}