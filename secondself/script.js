// CONTROLADOR DE PESTAÑAS (Muestra la sección elegida y oculta las demás)
function switchTab(tabId) {
    // 1. Quitar la clase 'active' de todas las secciones <main>
    const sections = document.querySelectorAll('.tab-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // 2. Quitar la clase 'active' de todos los botones de la barra de navegación
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
    });

    // 3. Activar la sección correspondiente
    const targetSection = document.getElementById(`tab-${tabId}`);
    if (targetSection) {
        targetSection.classList.add('active');
    }

    // 4. Buscar qué botón del menú se ha pulsado para marcarlo visualmente como activo
    navLinks.forEach(link => {
        if (link.getAttribute('onclick').includes(`'${tabId}'`)) {
            link.classList.add('active');
        }
    });

    // 5. Hacer scroll automático arriba al cambiar de pestaña
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// CONTROLADOR DEL SIMULADOR DISTÓPICO
function procesarRespuesta(esHumana) {
    const quizContainer = document.getElementById('quiz-container');
    const resultBox = document.getElementById('quiz-result');
    
    quizContainer.classList.add('hidden');
    resultBox.classList.remove('hidden');

    if (esHumana) {
        resultBox.style.backgroundColor = "rgba(255, 69, 58, 0.1)";
        resultBox.style.border = "1px solid rgba(255, 69, 58, 0.3)";
        resultBox.innerHTML = `
            <h3 style="color: #ff453a; font-size: 24px; margin-top: 0;">⚠️ Alerta de Ineficiencia Orgánica</h3>
            <p style="font-size: 16px; line-height: 1.5; color: #e5e5ea;">Tu respuesta requirió un gasto innecesario de 45 minutos de estrés psicológico y una pérdida neta del bienestar del fin de semana.</p>
            <p style="font-size: 16px; line-height: 1.5; color: #a1a1a6;">El algoritmo <strong>SecondSelf</strong> habría solucionado la contingencia enviando datos optimizados en un microsegundo. Estás dañando los gráficos de rendimiento de tu compañía.</p>
            <button class="apple-btn" style="background-color: #ff453a; margin-top: 15px;" onclick="reiniciarSimulador()">Reintentar optimización</button>
        `;
    } else {
        resultBox.style.backgroundColor = "rgba(48, 209, 88, 0.1)";
        resultBox.style.border = "1px solid rgba(48, 209, 88, 0.3)";
        resultBox.innerHTML = `
            <h3 style="color: #30d158; font-size: 24px; margin-top: 0;">✅ Simulación Exitosa</h3>
            <p style="font-size: 16px; line-height: 1.5; color: #e5e5ea;">Felicidades. Has eliminado por completo la interferencia emocional de la comunicación productiva.</p>
            <p style="font-size: 16px; line-height: 1.5; color: #a1a1a6;"><em>SecondSelf Core: Ya no necesitas estar presente para existir. El producto eres tú de forma eficiente.</em></p>
            <button class="apple-btn" style="background-color: #30d158; margin-top: 15px;" onclick="reiniciarSimulador()">Reiniciar simulación</button>
        `;
    }
}

function reiniciarSimulador() {
    document.getElementById('quiz-result').classList.add('hidden');
    document.getElementById('quiz-container').classList.remove('hidden');
}