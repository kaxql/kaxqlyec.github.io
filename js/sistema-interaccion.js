// js/sistema-interaccion.js - SISTEMA DE INTERACCIONES

class SistemaInteraccion {
    constructor() {
        this.reacciones = {};
        this.emojiPickerAbierto = false;
    }
    
    configurarBotones() {
        this.configurarEmojiPicker();
        this.configurarBotonFotos();
        this.configurarReacciones();
        console.log('✅ Sistema de interacción configurado');
    }
    
    configurarReacciones() {
        // Las reacciones se agregarán dinámicamente a los mensajes
        console.log('❤️ Sistema de reacciones listo');
    }
    
    configurarEmojiPicker() {
        const emojiBtn = document.querySelector('.ig-emoji-btn');
        if (emojiBtn) {
            emojiBtn.onclick = () => this.toggleEmojiPicker();
        }
    }
    
    configurarBotonFotos() {
        const galleryBtn = document.querySelector('.ig-gallery-btn');
        if (galleryBtn) {
            galleryBtn.onclick = () => this.mostrarAlertaFotos();
        }
    }
    
    toggleEmojiPicker() {
        if (this.emojiPickerAbierto) {
            this.cerrarEmojiPicker();
        } else {
            this.abrirEmojiPicker();
        }
    }
    
    abrirEmojiPicker() {
        const existingPicker = document.getElementById('emojiPicker');
        if (existingPicker) {
            existingPicker.remove();
        }
        
        const emojiPicker = document.createElement('div');
        emojiPicker.id = 'emojiPicker';
        emojiPicker.className = 'ig-emoji-picker';
        emojiPicker.innerHTML = `
            <div class="emoji-grid">
                <span onclick="sistemaInteraccion.insertarEmoji('😊')">😊</span>
                <span onclick="sistemaInteraccion.insertarEmoji('😂')">😂</span>
                <span onclick="sistemaInteraccion.insertarEmoji('🥺')">🥺</span>
                <span onclick="sistemaInteraccion.insertarEmoji('❤️')">❤️</span>
                <span onclick="sistemaInteraccion.insertarEmoji('😢')">😢</span>
                <span onclick="sistemaInteraccion.insertarEmoji('✨')">✨</span>
                <span onclick="sistemaInteraccion.insertarEmoji('🎮')">🎮</span>
                <span onclick="sistemaInteraccion.insertarEmoji('🤔')">🤔</span>
            </div>
        `;
        
        const inputArea = document.querySelector('.ig-input-area');
        inputArea.appendChild(emojiPicker);
        this.emojiPickerAbierto = true;
    }
    
    cerrarEmojiPicker() {
        const picker = document.getElementById('emojiPicker');
        if (picker) {
            picker.remove();
        }
        this.emojiPickerAbierto = false;
    }
    
    insertarEmoji(emoji) {
        const input = document.getElementById('igInput');
        if (input) {
            input.value += emoji;
            input.focus();
        }
        this.cerrarEmojiPicker();
    }
    
    mostrarAlertaFotos() {
        const chat = document.getElementById('igChat');
        if (!chat) return;
        
        const alertHTML = `
            <div class="ig-alert ig-alert-danger" style="animation: messageSlide 0.3s ease;">
                <strong>🚨 ALERTA DE SEGURIDAD - FOTOS</strong><br>
                <strong>NUNCA envíes fotos a desconocidos:</strong><br>
                • Pueden usarlas para extorsionarte<br>
                • Pueden compartirlas sin tu permiso<br>
                • Pueden suplantar tu identidad<br>
                • <strong>BLOQUEA</strong> a quien te pida fotos
            </div>
        `;
        
        chat.innerHTML += alertHTML;
        chat.scrollTop = chat.scrollHeight;
        
        // Simular respuesta del groomer a la alerta
        setTimeout(() => {
            if (window.groomerIA) {
                const respuestasAlerta = [
                    "era solo una sugerencia 😔 no quería asustarte",
                    "no era para tanto 🥺 solo era una idea",
                    "perdón si te molesté 😢 no era mi intención"
                ];
                const respuesta = respuestasAlerta[Math.floor(Math.random() * respuestasAlerta.length)];
                
                chat.innerHTML += `
                    <div class="ig-message-container">
                        <div class="ig-message ig-message-them">
                            ${respuesta}
                        </div>
                    </div>
                `;
                chat.scrollTop = chat.scrollHeight;
            }
        }, 2000);
    }
    
    agregarReaccionAMensaje(mensajeId, mensajeElement) {
        if (!this.reacciones[mensajeId]) {
            this.reacciones[mensajeId] = { likes: 0, liked: false };
        }
        
        const reactionsHTML = `
            <div class="ig-message-reactions">
                <button class="ig-reaction" onclick="sistemaInteraccion.reaccionarMensaje('${mensajeId}')">
                    ❤️ <span class="ig-reaction-count" id="count-${mensajeId}">${this.reacciones[mensajeId].likes}</span>
                </button>
            </div>
        `;
        
        mensajeElement.insertAdjacentHTML('afterend', reactionsHTML);
        
        // Actualizar estado visual
        this.actualizarAparienciaReaccion(mensajeId);
    }
    
    reaccionarMensaje(mensajeId) {
        if (!this.reacciones[mensajeId]) {
            this.reacciones[mensajeId] = { likes: 0, liked: false };
        }
        
        const reaccion = this.reacciones[mensajeId];
        
        if (reaccion.liked) {
            // Quitar like
            reaccion.likes--;
            reaccion.liked = false;
        } else {
            // Dar like
            reaccion.likes++;
            reaccion.liked = true;
            
            // El groomer reacciona al like
            this.groomerReaccionaLike(mensajeId);
        }
        
        this.actualizarAparienciaReaccion(mensajeId);
    }
    
    actualizarAparienciaReaccion(mensajeId) {
        const reaccion = this.reacciones[mensajeId];
        const reactionBtn = document.querySelector(`[onclick="sistemaInteraccion.reaccionarMensaje('${mensajeId}')"]`);
        const countSpan = document.getElementById(`count-${mensajeId}`);
        
        if (reactionBtn && countSpan) {
            countSpan.textContent = reaccion.likes;
            if (reaccion.liked) {
                reactionBtn.classList.add('liked');
            } else {
                reactionBtn.classList.remove('liked');
            }
        }
    }
    
    groomerReaccionaLike(mensajeId) {
        if (!window.groomerIA) return;
        
        const chat = document.getElementById('igChat');
        const respuestasAlLike = [
            "aww ❤️ me alegra que te guste hablar conmigo",
            "jeje 😊 veo que te cayó bien mi mensaje",
            "me encanta cuando reaccionas a mis mensajes ✨",
            "❤️ eso significa que somos buenos amigos, no?"
        ];
        
        const respuesta = respuestasAlLike[Math.floor(Math.random() * respuestasAlLike.length)];
        
        setTimeout(() => {
            chat.innerHTML += `
                <div class="ig-message-container">
                    <div class="ig-message ig-message-them">
                        ${respuesta}
                    </div>
                </div>
            `;
            chat.scrollTop = chat.scrollHeight;
        }, 1000);
    }
}

// Hacer disponible globalmente
window.sistemaInteraccion = new SistemaInteraccion();