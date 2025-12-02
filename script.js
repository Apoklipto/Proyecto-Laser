document.addEventListener('DOMContentLoaded', function() {
    // Iniciar en modo claro por defecto
    if (!localStorage.getItem('theme')) {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
    } else {
        document.documentElement.setAttribute('data-theme', localStorage.getItem('theme'));
    }
    
    // Actualizar icono según tema
    const themeIcon = document.getElementById('themeToggle').querySelector('i');
    const currentTheme = localStorage.getItem('theme');
    
    if (currentTheme === 'dark') {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
});


// Tema claro/oscuro
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('i');

themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    
    if (currentTheme === 'dark') {
        // Cambiar a modo claro
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    } else {
        // Cambiar a modo oscuro
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    }
});
// Animación del diagrama láser
const animateDiagramBtn = document.getElementById('animateDiagram');
const laserBeam = document.querySelector('.laser-beam-preview');

animateDiagramBtn.addEventListener('click', function() {
    const beam = document.querySelector('.laser-beam');
    beam.style.animation = 'none';
    setTimeout(() => {
        beam.style.animation = 'laserShot 3s infinite';
    }, 10);
    
    // Animar el láser en el diagrama
    laserBeam.style.animation = 'pulse 1s ease-in-out';
    setTimeout(() => {
        laserBeam.style.animation = '';
    }, 1000);
});

// ===== CÓDIGO MEJORADO PARA EL BOTÓN DE ANIMACIÓN =====
document.addEventListener('DOMContentLoaded', function() {
    const animateDiagramBtn = document.getElementById('animateDiagram');
    
    if (animateDiagramBtn) {
        animateDiagramBtn.addEventListener('click', function() {
            console.log('Botón clickeado. Buscando elementos para animar...');
            
            // ✏️ 1. ANIMAR EL HAZ LÁSER PRINCIPAL (EL FONDO)
            // Cambia '.laser-main-beam' por la clase real de tu rayo láser principal
            const mainBeam = document.querySelector('.laser-main-beam'); 
            if (mainBeam) {
                console.log('Animando el haz principal:', mainBeam);
                // Truco para reiniciar cualquier animación CSS que tenga
                mainBeam.style.animation = 'none';
                void mainBeam.offsetWidth; // Fuerza un reflujo, necesario para reiniciar
                mainBeam.style.animation = null; // Vuelve a la animación original del CSS
            } else {
                console.warn('No se encontró el haz láser principal (.laser-main-beam).');
            }
            
            // ✏️ 2. ANIMAR EL DIAGRAMA INTERACTIVO (EL DE LA SECCIÓN)
            // Cambia '.laser-beam-preview' por la clase real del rayo en el diagrama
            const diagramBeam = document.querySelector('.laser-beam-preview');
            if (diagramBeam) {
                console.log('Animando el haz del diagrama:', diagramBeam);
                // Aplica una animación de pulso rápida
                diagramBeam.style.animation = 'pulse 1s ease-in-out';
                setTimeout(() => {
                    diagramBeam.style.animation = '';
                }, 1000);
            } else {
                console.warn('No se encontró el haz del diagrama (.laser-beam-preview).');
            }
            
            // ✏️ OPCIÓN 3: Si tu animación es otra cosa (ej: un punto que se mueve)
            // const movingDot = document.querySelector('.punto-laser');
            // if(movingDot) { movingDot.classList.toggle('activado'); }
            
        });
    } else {
        console.error('ERROR CRÍTICO: No se encontró el botón con ID "animateDiagram".');
    }
});


// Simulador interactivo
const wavelengthSlider = document.getElementById('wavelength');
const powerSlider = document.getElementById('power');
const coherenceSlider = document.getElementById('coherence');
const applyBtn = document.getElementById('applySettings');

const wavelengthValue = document.getElementById('wavelengthValue');
const powerValue = document.getElementById('powerValue');
const coherenceValue = document.getElementById('coherenceValue');

const statColor = document.getElementById('statColor');
const statPower = document.getElementById('statPower');
const statCoherence = document.getElementById('statCoherence');
const statDivergence = document.getElementById('statDivergence');

// Actualizar valores en tiempo real
wavelengthSlider.addEventListener('input', function() {
    const value = parseInt(this.value);
    wavelengthValue.textContent = `${value} nm`;
    
    // Cambiar color según longitud de onda
    let color;
    if (value < 450) color = "Violeta";
    else if (value < 485) color = "Azul";
    else if (value < 500) color = "Cian";
    else if (value < 565) color = "Verde";
    else if (value < 590) color = "Amarillo";
    else if (value < 625) color = "Naranja";
    else color = "Rojo";
    
    wavelengthValue.textContent = `${value} nm (${color})`;
});

powerSlider.addEventListener('input', function() {
    powerValue.textContent = `${this.value} mW`;
});

coherenceSlider.addEventListener('input', function() {
    const value = parseInt(this.value);
    let coherence;
    if (value < 3) coherence = "Baja";
    else if (value < 7) coherence = "Media";
    else coherence = "Alta";
    
    coherenceValue.textContent = coherence;
});

// Aplicar configuración
applyBtn.addEventListener('click', function() {
    const wavelength = parseInt(wavelengthSlider.value);
    const power = parseInt(powerSlider.value);
    const coherence = parseInt(coherenceSlider.value);
    
    // Actualizar estadísticas
    const colors = {
        violet: [400, 450],
        blue: [450, 485],
        cyan: [485, 500],
        green: [500, 565],
        yellow: [565, 590],
        orange: [590, 625],
        red: [625, 700]
    };
    
    let colorName = "Rojo";
    for (const [color, range] of Object.entries(colors)) {
        if (wavelength >= range[0] && wavelength < range[1]) {
            colorName = color.charAt(0).toUpperCase() + color.slice(1);
            break;
        }
    }
    
    statColor.textContent = colorName;
    statPower.textContent = `${power} mW`;
    statCoherence.textContent = coherence < 3 ? "Baja" : coherence < 7 ? "Media" : "Alta";
    
    // Calcular divergencia basada en coherencia
    const divergence = (0.1 / coherence).toFixed(2);
    statDivergence.textContent = `${divergence}°`;
    
    // Actualizar visualización del láser
    const beamPreview = document.getElementById('beamPreview');
    
    // Cambiar color del láser
    let rgbColor;
    if (wavelength < 450) rgbColor = '148, 0, 211'; // Violeta
    else if (wavelength < 485) rgbColor = '0, 0, 255'; // Azul
    else if (wavelength < 500) rgbColor = '0, 255, 255'; // Cian
    else if (wavelength < 565) rgbColor = '0, 255, 0'; // Verde
    else if (wavelength < 590) rgbColor = '255, 255, 0'; // Amarillo
    else if (wavelength < 625) rgbColor = '255, 165, 0'; // Naranja
    else rgbColor = '255, 0, 0'; // Rojo
    
    // Actualizar intensidad basada en potencia
    const intensity = Math.min(power / 1000, 1);
    
    beamPreview.style.background = `linear-gradient(90deg, rgba(${rgbColor}, ${intensity}), transparent)`;
    beamPreview.style.boxShadow = `0 0 ${power / 10}px rgba(${rgbColor}, ${intensity * 0.5})`;
    
    // Efecto visual
    beamPreview.style.animation = 'pulse 0.5s ease-in-out';
    setTimeout(() => {
        beamPreview.style.animation = '';
    }, 500);
    
    // Mostrar notificación
    showNotification('¡Configuración aplicada correctamente!');
});

// Función para mostrar notificaciones
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--gradient);
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Añadir animación de pulso
const style = document.createElement('style');
style.textContent = `
    @keyframes laserShot {
        0%, 100% {height: 0; opacity: 0; }
        50% {height: 100vh; opacity: 1; }
    }
    @keyframes pulse {
        0% { opacity: 0.5; }
        50% { opacity: 1; }
        100% { opacity: 0.5; }
    }
    
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Inicializar valores
wavelengthSlider.dispatchEvent(new Event('input'));
powerSlider.dispatchEvent(new Event('input'));
coherenceSlider.dispatchEvent(new Event('input'));