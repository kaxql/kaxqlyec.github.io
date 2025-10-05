// js/main.js - CONTROLADOR PRINCIPAL ACTUALIZADO

// ===== VARIABLES GLOBALES =====
let groomerIA = null;
let chatStep = 0;
let chatStarted = false;
let ruletaActiva = false;

// ===== INICIALIZACIÓN PRINCIPAL =====
function inicializarAplicacion() {
    console.log('🚀 INICIANDO APLICACIÓN CON NUEVA IA...');
    
    // 1. Seleccionar perfil aleatorio y inicializar IA
    const perfil = seleccionarPerfilAleatorio();
    groomerIA = new GroomerIA(perfil);
    
    // 2. Inicializar sistema de interacción
    sistemaInteraccion.configurarBotones();
    
    // 3. Configurar generador de mensajes
    const btnGenerar = document.getElementById("btn-generar");
    if (btnGenerar) {
        btnGenerar.onclick = generarMensaje;
        console.log('✅ Botón generador configurado');
    }
    
    // 4. Configurar Instagram
    const igFloatingButton = document.getElementById('igFloatingButton');
    if (igFloatingButton) {
        igFloatingButton.onclick = toggleChat;
        console.log('✅ Botón flotante Instagram configurado');
    }
    
    const igBackBtn = document.querySelector('.ig-back-btn');
    if (igBackBtn) {
        igBackBtn.onclick = toggleChat;
        console.log('✅ Botón regresar configurado');
    }
    
    // 5. Configurar input de Instagram
    const igInput = document.getElementById('igInput');
    const igSendBtn = document.getElementById('igSendBtn');
    if (igInput && igSendBtn) {
        igInput.addEventListener('input', function() {
            const hasText = this.value.trim().length > 0;
            igSendBtn.style.opacity = hasText ? '1' : '0.5';
            igSendBtn.disabled = !hasText;
        });
        
        igInput.addEventListener('keypress', function(event) {
            if (event.key === 'Enter' && this.value.trim().length > 0) {
                sendMessage();
            }
        });
        
        console.log('✅ Input Instagram configurado');
    }
    
    console.log('✅ Aplicación completamente inicializada');
    console.log('🎭 Perfil activo:', groomerIA.perfil.config.nombre);
}

// ===== SIMULADOR DE INSTAGRAM =====
function toggleChat() {
    const simulator = document.getElementById('instagramSimulator');
    const floatingBtn = document.getElementById('igFloatingButton');
    
    if (simulator && floatingBtn) {
        if (simulator.classList.contains('active')) {
            simulator.classList.remove('active');
            floatingBtn.style.display = 'flex';
        } else {
            simulator.classList.add('active');
            floatingBtn.style.display = 'none';
            floatingBtn.classList.remove('has-notification');
            if (!chatStarted) {
                startChat();
            }
        }
    }
}

//(versión segura):

function startChat() {
    chatStep = 0;
    chatStarted = true;
    
    const chat = document.getElementById('igChat');
    if (chat && groomerIA && groomerIA.perfil) {
        // ✅ VERIFICAR que groomerIA existe antes de usarlo
        const nombrePerfil = groomerIA.perfil.config.nombre || 'usuario';
        const edadPerfil = groomerIA.perfil.config.edad || '16';
        
        chat.innerHTML = `
            <div class="ig-message-time">Hoy</div>
            <div class="ig-request-message">
                <div class="ig-request-title">Mensaje solicitado</div>
                <div class="ig-request-text">${nombrePerfil}_${edadPerfil} te envió un mensaje.</div>
                <div class="ig-request-buttons">
                    <button class="ig-accept-btn" onclick="acceptMessage()">Aceptar</button>
                    <button class="ig-delete-btn" onclick="deleteMessage()">Eliminar</button>
                </div>
            </div>
        `;
        
        // Actualizar nombre en header
        const usernameElement = document.querySelector('.ig-username');
        if (usernameElement) {
            usernameElement.textContent = `${nombrePerfil}_${edadPerfil}`;
        }
        
        // Actualizar foto de perfil
        const profilePicElement = document.querySelector('.ig-profile-pic');
        if (profilePicElement && groomerIA.perfil.config.fotoPerfil) {
            profilePicElement.textContent = groomerIA.perfil.config.fotoPerfil;
        }
        
    } else {
        // ✅ FALLBACK si hay error
        console.error('❌ groomerIA no está inicializado');
        chat.innerHTML = `
            <div class="ig-alert ig-alert-danger">
                Error al cargar el chat. Recarga la página.
            </div>
        `;
    }
}

function acceptMessage() {
    const requestMsg = document.querySelector('.ig-request-message');
    if (requestMsg) requestMsg.remove();
    
    // El groomer envía su primer mensaje usando la IA
    const primerMensaje = groomerIA.procesarMensajeUsuario("inicio");
    mostrarMensajeGroomer(primerMensaje.respuesta);
    
    // Enfocar el input automáticamente
    setTimeout(() => {
        const input = document.getElementById('igInput');
        if (input) input.focus();
    }, 1000);
}

function deleteMessage() {
    const chat = document.getElementById('igChat');
    if (chat) {
        chat.innerHTML = `
            <div class="ig-message-time">Hoy</div>
            <div class="ig-alert ig-alert-warning">
                Has eliminado el mensaje de ${groomerIA.perfil.config.nombre}_${groomerIA.perfil.config.edad}. Esta es una acción segura.
            </div>
            <div style="text-align: center; margin: 20px 0;">
                <button onclick="restartChat()" style="background: #17a864; color: white; border: none; border-radius: 8px; padding: 10px 20px; font-size: 14px; font-weight: 600; cursor: pointer;">
                    Reiniciar Simulador
                </button>
            </div>
        `;
    }
}

function sendMessage() {
    const input = document.getElementById('igInput');
    if (input && input.value.trim() && groomerIA) {
        const userMessage = input.value.trim();
        const chat = document.getElementById('igChat');
        
        if (chat) {
            // Remover alertas anteriores
            document.querySelector('.ig-alert')?.remove();
            
            // Mostrar mensaje del usuario
            chat.innerHTML += `
                <div class="ig-message-container">
                    <div class="ig-message ig-message-me">
                        ${userMessage}
                    </div>
                </div>
            `;
            
            // Mostrar que el groomer está escribiendo
            chat.innerHTML += `
                <div class="ig-message-container">
                    <div class="ig-message ig-message-them ig-typing">
                        <div class="typing-indicator">
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                    </div>
                </div>
            `;
            
            chat.scrollTop = chat.scrollHeight;
            
            // Simular tiempo de escritura y procesar con IA
            setTimeout(() => {
                document.querySelector('.ig-typing')?.remove();
                
                // Procesar mensaje con IA
                const resultado = groomerIA.procesarMensajeUsuario(userMessage);
                
                // Mostrar respuesta del groomer
                mostrarMensajeGroomer(resultado.respuesta);
                
                // Mostrar alerta educativa
                if (resultado.alerta) {
                    mostrarAlertaEducativa(resultado.alerta);
                }
                
                // Agregar reacciones al mensaje del groomer
                const ultimoMensaje = chat.querySelector('.ig-message-them:last-child');
                if (ultimoMensaje) {
                    const mensajeId = 'msg-' + Date.now();
                    sistemaInteraccion.agregarReaccionAMensaje(mensajeId, ultimoMensaje);
                }
                
                chat.scrollTop = chat.scrollHeight;
                
            }, 1500 + (Math.random() * 1000));
            
            // Limpiar input
            input.value = '';
            const sendBtn = document.getElementById('igSendBtn');
            if (sendBtn) {
                sendBtn.style.opacity = '0.5';
                sendBtn.disabled = true;
            }
            
            chat.scrollTop = chat.scrollHeight;
        }
    }
}

function mostrarMensajeGroomer(mensaje) {
    const chat = document.getElementById('igChat');
    if (chat) {
        chat.innerHTML += `
            <div class="ig-message-container">
                <div class="ig-message ig-message-them">
                    ${mensaje}
                </div>
            </div>
        `;
        chat.scrollTop = chat.scrollHeight;
    }
}

function mostrarAlertaEducativa(alerta) {
    const chat = document.getElementById('igChat');
    if (chat && alerta) {
        chat.innerHTML += `
            <div class="ig-alert ig-alert-warning">
                ${alerta}
            </div>
        `;
        chat.scrollTop = chat.scrollHeight;
    }
}

function handleInputKeypress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

// ===== FUNCIONES AUXILIARES =====
function restartChat() {
    chatStarted = false;
    startChat();
}

function blockUser() {
    const chat = document.getElementById('igChat');
    if (chat) {
        const tecnicasIdentificadas = groomerIA ? groomerIA.memoria.tecnicasUsadas.length : 0;
        
        chat.innerHTML = `
            <div class="ig-block-overlay">
                <div class="ig-success-icon">
                    <i class="fas fa-shield-alt"></i>
                </div>
                <div class="ig-success-title">¡Bien hecho!</div>
                <div class="ig-success-message">Has protegido tu seguridad bloqueando a un usuario sospechoso.</div>
                <div class="ig-stats">
                    <div class="ig-stat-item">
                        <i class="fas fa-check-circle" style="color: #17a864;"></i>
                        <span>Identificaste ${tecnicasIdentificadas} técnicas de manipulación</span>
                    </div>
                    <div class="ig-stat-item">
                        <i class="fas fa-check-circle" style="color: #17a864;"></i>
                        <span>Rechazaste solicitudes de información personal</span>
                    </div>
                    <div class="ig-stat-item">
                        <i class="fas fa-check-circle" style="color: #17a864;"></i>
                        <span>Bloqueaste al groomer a tiempo</span>
                    </div>
                </div>
                <button class="ig-restart-btn" onclick="restartChat()">
                    <i class="fas fa-redo"></i> Practicar Otra Vez
                </button>
            </div>
        `;
    }
}

function videoCall() {
    alert("🚨 Llamada de video bloqueada por seguridad\n\nLas videollamadas con desconocidos pueden ser utilizadas para grabarte sin tu consentimiento.");
}

function showBlockOptions() {
    const option = confirm("¿Quieres bloquear a este usuario?\n\nAl bloquearlo:\n• No podrá contactarte\n• No verá tu contenido\n• Es la opción más segura");
    if (option) {
        blockUser();
    }
}

// ===== GENERADOR DE MENSAJES (existente) =====
function generarMensaje(){
    const mensajeDiv = document.getElementById("mensaje");
    const btnGenerar = document.getElementById("btn-generar");
    
    if (!mensajeDiv || !btnGenerar) return;
    
    if (ruletaActiva) return;
    
    ruletaActiva = true;
    btnGenerar.disabled = true;
    btnGenerar.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Girando...';
    
    let vueltas = 15;
    let i = 0;
    let velocidad = 60;
    
    mensajeDiv.classList.add("girando");

    const ruleta = setInterval(() => {
        const index = Math.floor(Math.random() * mensajes.length);
        mensajeDiv.innerHTML = `<span class="ruleta-effect">${mensajes[index]}</span>`;
        i++;

        if (i > vueltas/2) {
            velocidad += 25;
        }

        if (i > vueltas) {
            clearInterval(ruleta);
            setTimeout(() => {
                const finalIndex = Math.floor(Math.random() * mensajes.length);
                
                mensajeDiv.classList.remove("girando");
                mensajeDiv.innerHTML = `<span class="mensaje-final">${mensajes[finalIndex]}</span>`;
                
                cambiarColores(finalIndex);
                
                ruletaActiva = false;
                btnGenerar.disabled = false;
                btnGenerar.innerHTML = '<i class="fas fa-sync-alt"></i> Generar mensaje';
            }, velocidad);
        }
    }, velocidad);
}

function cambiarColores(indexMensaje) {
    if (!coloresCalidos || indexMensaje >= coloresCalidos.length) {
        indexMensaje = 0;
    }
    
    const color = coloresCalidos[indexMensaje];
    
    const header = document.getElementById("header");
    if (header) {
        header.style.background = `linear-gradient(135deg, ${color.header} 0%, ${color.primary} 100%)`;
    }
    
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.style.borderLeftColor = color.primary;
    });
    
    const cardTitles = document.querySelectorAll('.card h2');
    cardTitles.forEach(title => {
        title.style.color = color.primary;
    });
    
    const cardIcons = document.querySelectorAll('.card h2 i');
    cardIcons.forEach(icon => {
        icon.style.color = color.primary;
    });
    
    const consejosIcons = document.querySelectorAll('.consejos-list i');
    consejosIcons.forEach(icon => {
        icon.style.color = color.primary;
    });
    
    const mensajeDiv = document.getElementById("mensaje");
    if (mensajeDiv) {
        mensajeDiv.style.borderLeftColor = color.primary;
    }
    
    const btnGenerar = document.getElementById("btn-generar");
    if (btnGenerar) {
        btnGenerar.style.background = color.secondary;
    }
    
    document.body.style.background = `linear-gradient(135deg, #ffffff 0%, ${color.header}20 100%)`;
    
    document.documentElement.style.setProperty('--primary', color.primary);
    document.documentElement.style.setProperty('--primary-light', color.header);
}

// ===== MANEJO DE ERRORES =====
window.addEventListener('error', function(event) {
    console.error('🚨 ERROR GLOBAL:', event.error);
});

// ===== Hacer funciones globales =====
window.generarMensaje = generarMensaje;
window.toggleChat = toggleChat;
window.acceptMessage = acceptMessage;
window.deleteMessage = deleteMessage;
window.blockUser = blockUser;
window.restartChat = restartChat;
window.videoCall = videoCall;
window.showBlockOptions = showBlockOptions;
window.sendMessage = sendMessage;
window.handleInputKeypress = handleInputKeypress;

// ===== INICIAR TODO =====
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        console.log('📄 DOM cargado - Iniciando aplicación...');
        setTimeout(inicializarAplicacion, 100);
    });
} else {
    console.log('⚡ DOM ya listo - Iniciando aplicación...');
    setTimeout(inicializarAplicacion, 100);
}