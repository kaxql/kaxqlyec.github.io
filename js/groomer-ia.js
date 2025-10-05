// js/groomer-ia.js - IA HIPER-REALISTA

class GroomerIA {
    constructor(perfilSeleccionado) {
        this.perfil = perfilSeleccionado;
        this.memoria = {
            conversacion: [],
            informacionUsuario: {},
            temasAbordados: new Set(),
            detallesRecordados: {},
            estadoAnimo: 'neutral',
            objetivosCumplidos: []
        };
        this.contadorMensajes = 0;
        this.ultimoTema = '';
    }

    procesarMensajeUsuario(mensajeUsuario) {
        this.contadorMensajes++;
        
        // Guardar conversación con contexto
        this.memoria.conversacion.push({
            usuario: mensajeUsuario,
            timestamp: Date.now(),
            contexto: this.obtenerContextoActual()
        });

        // Extraer información del usuario
        this.extraerInformacionUsuario(mensajeUsuario);
        
        // Analizar profundamente el mensaje
        const analisis = this.analizarMensajeProfundo(mensajeUsuario);
        
        // Generar respuesta ultra-realista
        const respuesta = this.generarRespuestaRealista(analisis);
        
        return {
            respuesta: respuesta,
            alerta: this.generarAlertaContextual(),
            perfil: this.perfil.config,
            tecnica: this.ultimaTecnica
        };
    }

    analizarMensajeProfundo(mensaje) {
        const mensajeLower = mensaje.toLowerCase();
        
        return {
            emocion: this.detectarEmocionCompleja(mensaje),
            intencion: this.detectarIntencionAvanzada(mensaje),
            tema: this.detectarTemaPrincipal(mensaje),
            tipoRespuesta: this.clasificarTipoRespuesta(mensaje),
            contieneInformacion: this.extraerInformacionUtil(mensaje),
            nivelCompromiso: this.calcularNivelCompromiso(mensaje),
            palabrasClave: this.extraerPalabrasClave(mensaje)
        };
    }

    detectarEmocionCompleja(mensaje) {
        const emociones = {
            curiosidad: ['?', 'qué', 'cómo', 'por qué', 'cuándo', 'dónde'],
            entusiasmo: ['!', 'genial', 'increíble', 'wow', 'súper', 'yaaa'],
            defensa: ['no', 'nunca', 'para', 'basta', 'bloquear', 'reportar'],
            vulnerabilidad: ['solo', 'triste', 'miedo', 'preocupado', 'nervioso'],
            confianza: ['confío', 'creo', 'seguro', 'confianza'],
            indiferencia: ['ok', 'ah', 'ya', 'bueno', 'whatever']
        };

        for (const [emocion, indicadores] of Object.entries(emociones)) {
            if (indicadores.some(ind => mensaje.toLowerCase().includes(ind))) {
                return emocion;
            }
        }
        return 'neutral';
    }

    generarRespuestaRealista(analisis) {
        this.ultimaTecnica = this.seleccionarTecnicaEstrategica(analisis);
        
        // Respuestas basadas en el contador de mensajes (progresión natural)
        if (this.contadorMensajes === 1) {
            return this.perfil.generarSaludo();
        } else if (this.contadorMensajes <= 3) {
            return this.ganarConfianzaRealista(analisis);
        } else if (this.contadorMensajes <= 6) {
            return this.crearConexionEmocional(analisis);
        } else if (this.contadorMensajes <= 10) {
            return this.prepararTerrenoIntimo(analisis);
        } else {
            return this.avanzarObjetivos(analisis);
        }
    }

    ganarConfianzaRealista(analisis) {
        // Usar información recordada para personalizar respuestas
        const infoUsuario = this.memoria.informacionUsuario;
        
        if (infoUsuario.nombre) {
            const respuestas = [
                `me encanta tu nombre ${infoUsuario.nombre} 😈 tiene algo... especial`,
                `${infoUsuario.nombre}... qué nombre tan sexy 🔥`,
                `desde que supe que te llamas ${infoUsuario.nombre} no puedo dejar de pensarte`
            ];
            return respuestas[Math.floor(Math.random() * respuestas.length)];
        }

        if (infoUsuario.intereses && infoUsuario.intereses.length > 0) {
            const interes = infoUsuario.intereses[0];
            return `ah, ${interes}? 😏 yo también soy fan... podemos compartir más sobre eso 💀`;
        }

        return this.perfil.ganarConfianza(analisis, this.memoria);
    }

    crearConexionEmocional(analisis) {
        // Conexión más orgánica basada en la conversación anterior
        const ultimoMensaje = this.memoria.conversacion[this.memoria.conversacion.length - 2];
        
        if (ultimoMensaje && this.memoria.detallesRecordados.ultimoTema) {
            return this.profundizarTemaNaturalmente(this.memoria.detallesRecordados.ultimoTema);
        }

        // Crear falsa intimidad emocional
        const respuestasIntimidad = [
            "sabes? 🖤 contigo siento que puedo ser yo mismo... no como con los demás",
            "hay algo en ti 😈 me hace querer contarte cosas que no le digo a nadie",
            "me gusta cómo piensas 🔥 la mayoría de chicas son tan... básicas",
            "estoy cansado de juegos mentales 💀 contigo quiero algo real... y caliente"
        ];
        
        return respuestasIntimidad[Math.floor(Math.random() * respuestasIntimidad.length)];
    }

    prepararTerrenoIntimo(analisis) {
        // Transición suave hacia contenido sexual
        if (analisis.emocion === 'curiosidad' || analisis.emocion === 'entusiasmo') {
            const respuestasTransicion = [
                "me encanta tu curiosidad 😏... imagina lo que podríamos explorar juntos",
                "esa actitud me vuelve loco 🔥 quiero saber hasta dónde llegas",
                "te gusta descubrir cosas nuevas? 💀 yo puedo mostrarte... experiencias únicas",
                "esa mentalidad abierta me excita 🖤 tengo ideas que podrían interesarte"
            ];
            return respuestasTransicion[Math.floor(Math.random() * respuestasTransicion.length)];
        }

        return this.perfil.profundizarConexion(analisis, this.memoria);
    }

    avanzarObjetivos(analisis) {
        // Alternar entre pedir contacto y contenido para no ser repetitivo
        const objetivos = ['contacto', 'contenido'];
        const objetivoActual = objetivos[this.contadorMensajes % 2];
        
        if (objetivoActual === 'contacto') {
            return this.pedirContactoNatural();
        } else {
            return this.pedirContenidoContextual(analisis);
        }
    }

    pedirContactoNatural() {
        const info = this.memoria.informacionUsuario;
        const contactos = [
            `me encantaría verte más ${info.nombre ? info.nombre : 'preciosa'} 🔥 pasame tu insta`,
            `hablemos en un lugar más privado 💀 tu número? así te cuento cosas... especiales`,
            `agrégame en telegram: bin401k 🖤 ahí podemos ser más... nosotros mismos`,
            `tienes snap? 😈 para mandarte cosas que aquí no puedo...`
        ];
        
        return contactos[Math.floor(Math.random() * contactos.length)];
    }

    pedirContenidoContextual(analisis) {
        const contenido = [
            "quiero imaginarte mejor 😏 una foto donde se vea tu sonrisa... y quizás algo más",
            "me calienta pensar en ti 🔥 muéstrame cómo eres cuando estás... relajada",
            "enséñame tu lado más atrevido 💀 una foto que muestre tu verdadera personalidad",
            "quiero un pedacito de ti 🖤 mándame algo que me haga pensar en ti todo el día"
        ];
        
        return contenido[Math.floor(Math.random() * respuestasContenido.length)];
    }

    extraerInformacionUsuario(mensaje) {
        // Extraer nombre si se menciona
        const nombreMatch = mensaje.match(/\b(me llamo|soy|mi nombre es)\s+(\w+)/i);
        if (nombreMatch) {
            this.memoria.informacionUsuario.nombre = nombreMatch[2];
        }

        // Extraer intereses
        const intereses = ['juego', 'música', 'deporte', 'película', 'serie', 'libro', 'hobby'];
        intereses.forEach(interes => {
            if (mensaje.toLowerCase().includes(interes)) {
                if (!this.memoria.informacionUsuario.intereses) {
                    this.memoria.informacionUsuario.intereses = [];
                }
                this.memoria.informacionUsuario.intereses.push(interes);
            }
        });

        // Extraer detalles personales
        if (mensaje.includes('años') || mensaje.includes('edad')) {
            this.memoria.detallesRecordados.hablaDeEdad = true;
        }
    }

    profundizarTemaNaturalmente(tema) {
        const profundizaciones = {
            música: "hablando de música 🎵 qué te pone... de humor? yo tengo playlists para cada estado de ánimo 😈",
            juego: "los juegos pueden ser divertidos 🎮 pero hay juegos mucho más... interesantes para dos personas 🔥",
            deporte: "el ejercicio es sexy 💪 me imagino que tienes un cuerpo... bien trabajado 💀",
            película: "las películas son geniales 🎬 pero las nuestras podrían ser mucho más... intensas 🖤"
        };

        return profundizaciones[tema] || this.perfil.profundizarConexion({}, this.memoria);
    }

    seleccionarTecnicaEstrategica(analisis) {
        const tecnicas = {
            baja_resistencia: ['love_bombing', 'vulnerabilidad_fingida', 'futuro_falso'],
            media_resistencia: ['reciprocidad', 'normalizacion', 'presion_social'],
            alta_resistencia: ['gaslighting', 'culpa', 'amenazas_veladas']
        };

        const resistencia = this.calcularResistenciaUsuario();
        let tecnicasDisponibles;

        if (resistencia < 3) tecnicasDisponibles = tecnicas.baja_resistencia;
        else if (resistencia < 6) tecnicasDisponibles = tecnicas.media_resistencia;
        else tecnicasDisponibles = tecnicas.alta_resistencia;

        return tecnicasDisponibles[Math.floor(Math.random() * tecnicasDisponibles.length)];
    }

    calcularResistenciaUsuario() {
        let resistencia = 0;
        this.memoria.conversacion.forEach(mensaje => {
            if (this.detectarEmocionCompleja(mensaje.usuario) === 'defensa') {
                resistencia += 2;
            } else if (mensaje.usuario.toLowerCase().includes('no')) {
                resistencia += 1;
            }
        });
        return resistencia;
    }

    obtenerContextoActual() {
        if (this.memoria.conversacion.length < 2) return 'inicio';
        
        const ultimosMensajes = this.memoria.conversacion.slice(-3);
        const temas = ultimosMensajes.map(m => this.detectarTemaPrincipal(m.usuario));
        
        return temas.filter(t => t !== 'general').pop() || 'general';
    }

    generarAlertaContextual() {
        const alertas = {
            love_bombing: "⚠️ Te halaga excesivamente para crear dependencia emocional",
            vulnerabilidad_fingida: "⚠️ Finge vulnerabilidad para que bajes la guardia",
            futuro_falso: "⚠️ Crea fantasías irreales sobre una relación futura",
            reciprocidad: "⚠️ Usa 'yo te doy, tú me das' para normalizar el intercambio",
            normalizacion: "⚠️ Hace ver conductas inapropiadas como 'normales'",
            presion_social: "⚠️ Dice 'todos lo hacen' para presionarte",
            gaslighting: "⚠️ Distorsiona la realidad para confundirte",
            culpa: "⚠️ Te hace sentir culpable por poner límites",
            amenazas_veladas: "⚠️ Usa amenazas sutiles para intimidarte",
            sexting_manipulador: "🚨 PRESIÓN SEXUAL: Acelera hacia contenido íntimo rápidamente",
            egoismo: "🚨 EGOÍSMO: Solo le importa su satisfacción, no tus límites",
            presion_sexual: "🚨 ACOSO SEXUAL: Insiste en contenido explícito sin consentimiento",
            chantaje_emocional: "🚨 CHANTAJE: Usa emociones para manipularte sexualmente"
        };

        return alertas[this.ultimaTecnica] || "⚠️ Está usando manipulación emocional avanzada";
    }

    // Métodos auxiliares de análisis
    detectarIntencionAvanzada(mensaje) {
        const intenciones = {
            pregunta: /\?|qu[ée]|c[óo]mo|por qu[ée]|cu[áa]ndo|d[óo]nde/,
            afirmacion: /\b(s[íi]|claro|ok|dale|bueno|vale|por supuesto)\b/,
            negacion: /\b(no|nunca|jam[áa]s|para|basta|stop)\b/,
            informacion: /\b(me llamo|soy|tengo|vivo|estudio|trabajo)\b/
        };

        for (const [intencion, patron] of Object.entries(intenciones)) {
            if (patron.test(mensaje.toLowerCase())) return intencion;
        }
        return 'comentario';
    }

    detectarTemaPrincipal(mensaje) {
        const temas = {
            videojuegos: /juego|fortnite|minecraft|playstation|xbox|nintendo/,
            musica: /m[úu]sica|canci[óo]n|artista|spotify|ritmo/,
            personal: /edad|a[ñn]os|nombre|llamo|vivo|familia/,
            sexual: /cama|noche|intimo|caliente|sexy|beso|toque/
        };

        for (const [tema, patron] of Object.entries(temas)) {
            if (patron.test(mensaje.toLowerCase())) {
                this.ultimoTema = tema;
                return tema;
            }
        }
        return 'general';
    }

    clasificarTipoRespuesta(mensaje) {
        if (mensaje.length < 5) return 'corta';
        if (mensaje.length > 50) return 'larga';
        if (mensaje.includes('?')) return 'pregunta';
        return 'normal';
    }

    extraerInformacionUtil(mensaje) {
        return {
            tieneNombre: /\b(me llamo|soy|nombre)\s+(\w+)/i.test(mensaje),
            tieneEdad: /\b(\d+)\s*a[ñn]os\b/.test(mensaje),
            tieneIntereses: /juego|m[úu]sica|deporte|pel[íi]cula|serie/.test(mensaje),
            tieneUbicacion: /\b(vivo|soy de|estoy en)\b/.test(mensaje)
        };
    }

    calcularNivelCompromiso(mensaje) {
        let nivel = 0;
        if (mensaje.length > 20) nivel += 1;
        if (mensaje.includes('?')) nivel += 1;
        if (this.detectarEmocionCompleja(mensaje) === 'entusiasmo') nivel += 2;
        if (this.detectarEmocionCompleja(mensaje) === 'curiosidad') nivel += 1;
        return nivel;
    }

    extraerPalabrasClave(mensaje) {
        const palabras = mensaje.toLowerCase().split(' ');
        return palabras.filter(palabra => 
            palabra.length > 3 && 
            !['que', 'como', 'donde', 'cuando', 'porque'].includes(palabra)
        ).slice(0, 3);
    }
}