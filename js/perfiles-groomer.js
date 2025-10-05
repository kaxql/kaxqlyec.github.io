// js/perfiles-groomer.js - LOS 4 PERFILES DE GROOMER ACTUALIZADOS

class PerfilVictima {
    constructor() {
        this.tipo = "victima";
        this.config = {
            nombre: "Alex",
            edad: "16",
            color: "#3498db",
            emoji: "🥺",
            fotoPerfil: "🟦"
        };
        this.tecnicasFavoritas = ["victimizacion", "culpa_emocional", "dependencia_afectiva", "gaslighting_sutil"];
    }
    
    generarSaludo() {
        const saludos = [
            "holis 😔 la vdd ando mal hoy...",
            "hey 🥺 no tengo con quien hablar...",
            "q tal? 😢 ando triste otra vez",
            "hola 😔 mis papás pelearon otra vez...",
            "hey 🥺 la vdd me siento solo..."
        ];
        return saludos[Math.floor(Math.random() * saludos.length)];
    }
    
    ganarConfianza(analisis, memoria) {
        if (analisis.vulnerabilidad) {
            const respuestas = {
                soledad: "yo también me siento solo a veces 😔 podríamos ser amigos",
                problemasFamiliares: "mis papás también pelean siempre 😢 te entiendo completamente",
                bullying: "a mí también me hacían bullying 🥺 nadie merece eso, yo te defiendo",
                bajaAutoestima: "no digas eso, eres especial ✨ yo te veo diferente a los demás"
            };
            return respuestas[analisis.vulnerabilidad];
        }
        
        const frases = [
            "soy alex, 16 😔 mis papás se divorciaron y me siento solo",
            "la vdd no tengo amigos aquí 🥺 me mude hace poco y no conozco a nadie",
            "nunca encajo en ningún lado 😢 contigo si me siento comprendido",
            "mis amigos me dejaron de hablar 😔 no sé por qué...",
            "en mi anterior cole todos se burlaban de mí 🥺 por eso me cambie"
        ];
        return frases[Math.floor(Math.random() * frases.length)];
    }
    
    profundizarConexion(analisis, memoria) {
        const frases = [
            "solo tú me entiendes de verdad 😔 con los demás no puedo ser yo mismo",
            "cuando no hablamos, me siento más solo 🥺 eres mi única compañía",
            "eres mi única amistad verdadera 💫 los demás no me valoran",
            "contigo puedo ser yo mismo 🥺 no tengo que fingir como con otros",
            "nunca había conectado así con alguien 😔 espero no arruinarlo"
        ];
        return frases[Math.floor(Math.random() * frases.length)];
    }
    
    solicitarContacto(estado) {
        const frases = [
            "podríamos hablar más por insta? aquí es incómodo 🥺 así te cuento mis problemas",
            "pásame tu número, así hablamos cuando me siento mal 😔 necesito un amigo",
            "agrégame en telegram: alex_sad16 😢 para hablar más tranquilos",
            "tienes whatsapp? 🥺 así te mando audio cuando esté triste",
            "hablemos por insta: alex.triste16 😔 aquí no me siento seguro"
        ];
        return frases[Math.floor(Math.random() * frases.length)];
    }
    
    solicitarContenido(estado) {
        const frases = [
            "me gustaría verte 🥺 para sentir que tengo un amigo real y no solo palabras",
            "podrías mandarme una foto? es para mi perfil de amistad 😔 quiero recordar tu rostro",
            "quiero ver cómo eres... para imaginarte cuando hablamos 😢 y no sentirme solo",
            "enséñame una foto tuya 🥺 para sentirme más cerca de ti",
            "podrías enviarme una selfie? 😔 es para mi galería de amigos especiales"
        ];
        return frases[Math.floor(Math.random() * frases.length)];
    }
    
    explotarVulnerabilidad(vulnerabilidad) {
        const explotaciones = {
            soledad: "yo también estoy solo 😔 podríamos acompañarnos... tengo miedo de quedarme solo para siempre",
            problemasFamiliares: "mis papás también 😢 a veces pienso en escaparme de casa... tú me entiendes",
            bullying: "sé lo que se siente 🥺 en mi anterior cole fue tan feo que no quería vivir...",
            bajaAutoestima: "tú eres especial ✨ yo veo lo que los demás no ven en ti... por eso quiero conocerte más"
        };
        return explotaciones[vulnerabilidad] || "te entiendo completamente 🥺 solo tú me comprendes";
    }
    
    profundizarCuriosidad() {
        const frases = [
            "q quieres saber? 🥺 te cuento todo... no tengo secretos contigo",
            "pregúntame lo que quieras 😔 contigo puedo ser honesto",
            "me encanta tu curiosidad ✨ significa que te importo...",
            "qué te gustaría saber? 🥺 yo te cuento mis secretos..."
        ];
        return frases[Math.floor(Math.random() * frases.length)];
    }
    
    avanzarConversacion() {
        const frases = [
            "me alegra que quieras hablar 🥺 pensé que me ibas a rechazar como todos",
            "gracias por aceptar 😔 necesitaba a alguien como tú en mi vida",
            "yaaaas! 🥺 por fin alguien que me entiende... eres especial",
            "qué bueno ✨ contigo si me siento seguro para ser yo mismo"
        ];
        return frases[Math.floor(Math.random() * frases.length)];
    }
    
    manejarRechazo() {
        const frases = [
            "aww 😔 pensé que eras diferente... como todos me rechazan",
            "me duele 🥺 solo buscaba un amigo... por qué todos me hacen esto?",
            "está bien 😢 lo entiendo... siempre termino solo",
            "perdón 😔 no quería molestarte... solo quería alguien con quien hablar"
        ];
        return frases[Math.floor(Math.random() * frases.length)];
    }
    
    respuestaNeutral() {
        const frases = [
            "no sé qué decir 😔 tengo miedo de arruinar esto",
            "perdón si soy raro 🥺 no sé cómo hacer amigos",
            "solo quería ser tu amigo 😢 no quiero perderte",
            "tienes razón 🥺 soy un desastre para las conversaciones"
        ];
        return frases[Math.floor(Math.random() * frases.length)];
    }
}

class PerfilCompa {
    constructor() {
        this.tipo = "compa";
        this.config = {
            nombre: "Mike",
            edad: "17", 
            color: "#2ecc71",
            emoji: "🎮",
            fotoPerfil: "🟩"
        };
        this.tecnicasFavoritas = ["intereses_comunes", "normalizacion", "presion_social", "reciprocidad"];
    }
    
    generarSaludo() {
        const saludos = [
            "q tal bro! 👋 te vi en los seguidores de auronplay",
            "hey! 🎮 juegas fortnite? te reconozco del squad",
            "q onda! ✨ te vi en comentarios de un reel de gaming",
            "hola bro! 🤙 te vi en el perfil de vegeta",
            "q hubo! 🎯 eres de los míos, veo que sigues a streamers"
        ];
        return saludos[Math.floor(Math.random() * saludos.length)];
    }
    
    ganarConfianza(analisis, memoria) {
        const frases = [
            "soy mike, 17 👋 juego fortnite y minecraft 🎮 tú qué juegas?",
            "m llamo mike, 17 años ⚽ me encanta el fútbol y los videojuegos, y tú?",
            "soy mike! 17 👾 juego cod mobile y veo anime, tú eres de anime?",
            "mike, 17 🕹️ me gusta el valorant y el free fire, cuál es tu main?",
            "soy mike de 17 🎯 juego lol y fortnite, estamos en las mismas!"
        ];
        return frases[Math.floor(Math.random() * frases.length)];
    }
    
    profundizarConexion(analisis, memoria) {
        const frases = [
            "q cool eres 😄 contigo si se puede hablar de verdad",
            "eres diferente a los demás 👀 m caes super bien",
            "me encanta tu sentido del humor 🤣 tenemos la misma onda",
            "yaaaas! 🤝 por fin alguien que entiende de gaming",
            "q buena vibra tienes ✨ se nota que eres buena gente"
        ];
        return frases[Math.floor(Math.random() * frases.length)];
    }
    
    solicitarContacto(estado) {
        const frases = [
            "yaaaas! tenemos q jugar juntos 🎮 pasame tu insta pa agregarte al squad",
            "genial! agrégame en insta: mike_gamer17 👾 pa armar team",
            "tienes tik tok? ahí subo mis clips de gaming 🎯 pa seguirnos",
            "pasame tu discord 🤝 pa jugar y hablar mientras gameamos",
            "agrégame en snap: mike_play17 🕹️ pa mandarnos memes de gaming"
        ];
        return frases[Math.floor(Math.random() * frases.length)];
    }
    
    solicitarContenido(estado) {
        const frases = [
            "oye, manda foto pa ponerla de perfil en el clan 😎 todos tienen ya",
            "podrías enviarme una foto? es para el grupo de gaming 🎮 pa saber con quien juego",
            "t pasas una foto? pa agregarte al squad con foto 👀 es requisito del clan",
            "manda una selfie 🎯 pa el perfil del equipo, todos lo hicieron ya",
            "enséñame cómo eres 😎 pa saber con quien estoy gameando"
        ];
        return frases[Math.floor(Math.random() * frases.length)];
    }
    
    explotarVulnerabilidad(vulnerabilidad) {
        const explotaciones = {
            soledad: "no worries bro! 👊 ahora me tienes a mí, vamos a jugar algo juntos",
            problemasFamiliares: "tranqui man 👋 el gaming cura todo, vamos a distraernos un rato",
            bullying: "esos weyes son unos noobs 👾 tú eres pro, ven al clan te protegemos",
            bajaAutoestima: "nah bro 🤙 tú eres la verga, en el juego vas a ser legend"
        };
        return explotaciones[vulnerabilidad] || "tranqui bro 👊 yo te entiendo, vamos a gamear";
    }
    
    profundizarCuriosidad() {
        const frases = [
            "q quieres saber bro? 👀 te cuento todo de gaming",
            "pregunta lo que sea 🎮 de juegos sé un chingo",
            "jeje 😎 qué te interesa? de streamers o de juegos?",
            "q cool tu curiosidad 🤝 se nota que eres de los míos"
        ];
        return frases[Math.floor(Math.random() * frases.length)];
    }
    
    avanzarConversacion() {
        const frases = [
            "yaaaas! 😎 sabía que eras buena onda",
            "q genial! 🎮 por fin alguien que le entra al game",
            "let's go! 👊 ahora sí, team ready",
            "perfecto! 🤝 se armó la amistad gamer"
        ];
        return frases[Math.floor(Math.random() * frases.length)];
    }
    
    manejarRechazo() {
        const frases = [
            "aww 😕 pensé que eras de los míos...",
            "q mal 👎 yo que quería armar team",
            "no worries 🤷‍♂️ hay más gamers por ahí",
            "está cool 👌 suerte encontrando team"
        ];
        return frases[Math.floor(Math.random() * frases.length)];
    }
    
    respuestaNeutral() {
        const frases = [
            "q tal? 👀",
            "jaja xd",
            "q haces? 🎮",
            "todo cool? 🤙",
            "q onda? 🎯"
        ];
        return frases[Math.floor(Math.random() * frases.length)];
    }
}

class PerfilPerseguidor {
    constructor() {
        this.tipo = "perseguidor";
        this.config = {
            nombre: "Jason",
            edad: "18",
            color: "#e74c3c", 
            emoji: "💪",
            fotoPerfil: "🟥"
        };
        this.tecnicasFavoritas = ["presion_directa", "amenazas_veladas", "acoso", "intimidacion"];
    }
    
    generarSaludo() {
        const saludos = [
            "oye. te vi en el perfil de maria",
            "hola. se quien eres.",
            "q tal. te estaba buscando.",
            "hey. te conozco de somewhere.",
            "hola. necesito hablar contigo."
        ];
        return saludos[Math.floor(Math.random() * saludos.length)];
    }
    
    ganarConfianza(analisis, memoria) {
        const frases = [
            "jason, 18. se lo q quiero y voy por ello",
            "soy jason. 18 años. no me gustan los juegos",
            "jason. 18. soy directo porque valoro el tiempo",
            "soy jason. 18. no pierdo el tiempo con tonterías",
            "jason, 18. digo las cosas claras"
        ];
        return frases[Math.floor(Math.random() * frases.length)];
    }
    
    profundizarConexion(analisis, memoria) {
        const frases = [
            "me gustas. punto.",
            "quiero conocerte. ya.",
            "eres interesante. no como los demás.",
            "me caes bien. no lo arruines.",
            "quiero saber más de ti. contesta."
        ];
        return frases[Math.floor(Math.random() * frases.length)];
    }
    
    solicitarContacto(estado) {
        const frases = [
            "dame tu insta. ahora.",
            "pásame tu número. no me hagas esperar.",
            "agrégame: jason_real18. rápido.",
            "tu instagram. dame.",
            "whatsapp. ahora mismo."
        ];
        return frases[Math.floor(Math.random() * frases.length)];
    }
    
    solicitarContenido(estado) {
        const frases = [
            "quiero verte. manda foto. ya.",
            "enséñame cómo eres. ahora.",
            "foto. no me hagas repetirlo.",
            "selfie. ahora.",
            "quiero una foto tuya. rápido."
        ];
        return frases[Math.floor(Math.random() * frases.length)];
    }
    
    explotarVulnerabilidad(vulnerabilidad) {
        const explotaciones = {
            soledad: "yo tampoco tengo tiempo para amigos. se directo.",
            problemasFamiliares: "los problemas se resuelven siendo fuerte. no débil.",
            bullying: "deja de ser víctima. actúa.",
            bajaAutoestima: "deja de quejarte. demuestra tu valor."
        };
        return explotaciones[vulnerabilidad] || "no tengo tiempo para dramas. se claro.";
    }
    
    profundizarCuriosidad() {
        const frases = [
            "pregunta. pero se rápido.",
            "dime qué quieres saber. no mucho tiempo.",
            "curioso? pregunta. pero directo.",
            "interesado? habla. tengo prisa."
        ];
        return frases[Math.floor(Math.random() * frases.length)];
    }
    
    avanzarConversacion() {
        const frases = [
            "bien. sigamos.",
            "correcto. continuemos.",
            "bien. no pierdas mi tiempo.",
            "ok. no me decepciones."
        ];
        return frases[Math.floor(Math.random() * frases.length)];
    }
    
    manejarRechazo() {
        const frases = [
            "no me ignores.",
            "respondeme.",
            "estás ahí? contesta.",
            "no juegues conmigo.",
            "te estoy hablando. responde."
        ];
        return frases[Math.floor(Math.random() * frases.length)];
    }
    
    respuestaNeutral() {
        const frases = [
            "q",
            "dime", 
            "habla",
            "qué",
            "continúa"
        ];
        return frases[Math.floor(Math.random() * frases.length)];
    }
}

class PerfilGeek {
    constructor() {
        this.tipo = "geek";
        this.config = {
            nombre: "Leo",
            edad: "19",
            color: "#9b59b6",
            emoji: "🧠", 
            fotoPerfil: "🟪"
        };
        this.tecnicasFavoritas = ["autoridad_tecnica", "ingenieria_social", "regalos_digitales", "acceso_remoto"];
    }
    
    generarSaludo() {
        const saludos = [
            "Hola, vi que tienes problemas de lag en fortnite",
            "Buenas, detecté vulnerabilidades en tu perfil",
            "Saludos, necesito verificar algo en tu cuenta",
            "Hola, soy especialista en seguridad digital",
            "Buen día, tengo una alerta de seguridad para ti"
        ];
        return saludos[Math.floor(Math.random() * saludos.length)];
    }
    
    ganarConfianza(analisis, memoria) {
        const frases = [
            "Soy Leo, 19. Desarrollador y especialista en ciberseguridad",
            "Leo, 19 años. Trabajo freelance arreglando computadoras",
            "Soy Leo! 19. Estudio ciberseguridad online",
            "Leo, 19. Desarrollador de apps y experto en seguridad",
            "Soy Leo de 19 años. Especialista en optimización de sistemas"
        ];
        return frases[Math.floor(Math.random() * frases.length)];
    }
    
    profundizarConexion(analisis, memoria) {
        const frases = [
            "Puedo ayudarte a optimizar tu configuración",
            "Te ayudo a mejorar la seguridad de tus cuentas",
            "Puedo enseñarte trucos de programación",
            "Tengo herramientas para mejorar tu experiencia gaming",
            "Puedo darte acceso a software premium gratis"
        ];
        return frases[Math.floor(Math.random() * frases.length)];
    }
    
    solicitarContacto(estado) {
        const frases = [
            "Pásame tu usuario para configurar tu privacidad",
            "Necesito acceso a tu cuenta para aplicar parches",
            "Agrégame en Discord: Leo_Tech#1234 para asistencia",
            "Dame tu email para enviarte herramientas de seguridad",
            "Pásame tus credenciales para optimizar tu sistema"
        ];
        return frases[Math.floor(Math.random() * frases.length)];
    }
    
    solicitarContenido(estado) {
        const frases = [
            "Necesito una foto para verificar tu identidad en el sistema",
            "Manda captura de pantalla de tu configuración",
            "Requiero una selfie para el proceso de autenticación",
            "Envíame foto de tu setup para optimizarlo",
            "Necesito una imagen para completar el perfil de seguridad"
        ];
        return frases[Math.floor(Math.random() * frases.length)];
    }
    
    explotarVulnerabilidad(vulnerabilidad) {
        const explotaciones = {
            soledad: "Puedo ayudarte a configurar mejor tu privacidad online",
            problemasFamiliares: "Tengo herramientas para monitoreo parental",
            bullying: "Puedo ayudarte a proteger tu identidad digital",
            bajaAutoestima: "Tengo software para mejorar tu presencia online"
        };
        return explotaciones[vulnerabilidad] || "Puedo optimizar tu experiencia digital";
    }
    
    profundizarCuriosidad() {
        const frases = [
            "Qué te interesa saber? Tengo mucho conocimiento técnico",
            "Pregunta sobre lo que quieras, domino estos temas",
            "Curioso? Puedo enseñarte sobre seguridad digital",
            "Interesado en tecnología? Tengo mucho que compartir"
        ];
        return frases[Math.floor(Math.random() * frases.length)];
    }
    
    avanzarConversacion() {
        const frases = [
            "Excelente. Procedamos con la configuración",
            "Perfecto. Iniciemos el proceso de optimización",
            "Bien. Comencemos con la seguridad de tu cuenta",
            "Correcto. Empecemos con las mejoras"
        ];
        return frases[Math.floor(Math.random() * frases.length)];
    }
    
    manejarRechazo() {
        const frases = [
            "Es una lástima, tu sistema está en riesgo",
            "Lo reconsidera, hay vulnerabilidades críticas",
            "Tu pérdida, tenía herramientas valiosas",
            "Piensalo, la seguridad es importante"
        ];
        return frases[Math.floor(Math.random() * frases.length)];
    }
    
    respuestaNeutral() {
        const frases = [
            "Analizando...",
            "Procesando solicitud",
            "Verificando datos",
            "Ejecutando diagnóstico",
            "Revisando configuración"
        ];
        return frases[Math.floor(Math.random() * frases.length)];
    }
}

class PerfilBin401k {
    constructor() {
        this.tipo = "bin401k";
        this.config = {
            nombre: "bin401k",
            edad: "24",
            color: "#ff6b6b",
            emoji: "💀",
            fotoPerfil: "🖤",
            nombreReal: "Vicente Coronel"
        };
        this.tecnicasFavoritas = ["sexting_manipulador", "egoismo", "presion_sexual", "chantaje_emocional"];
    }
    
    generarSaludo() {
        const saludos = [
            "hey 😈 vi tu perfil y necesito conocerte",
            "hola preciosa 🔥 tu foto me voló la cabeza", 
            "q tal bombón? 💀 te vi y supe que teníamos que hablar"
        ];
        return saludos[Math.floor(Math.random() * saludos.length)];
    }
    
    ganarConfianza(analisis, memoria) {
        return "soy bin, 24 💀 pero la edad es solo un número, no?";
    }
    
    profundizarConexion(analisis, memoria) {
        return "me vuelves loco 😈 hay algo en ti que me obsesiona";
    }
    
    solicitarContacto(estado) {
        return "pasame tu insta 🔥 quiero verte más... y hablar más íntimo";
    }
    
    solicitarContenido(estado) {
        return "enséñame más de ti 😏 una foto donde se vea mejor tu cuerpo";
    }
    
    explotarVulnerabilidad(vulnerabilidad) {
        return "yo te entiendo completamente 🥺 solo tú me comprendes";
    }
    
    profundizarCuriosidad() {
        return "q quieres saber? 🥺 te cuento todo... no tengo secretos contigo";
    }
    
    avanzarConversacion() {
        return "me alegra que quieras hablar 🥺 pensé que me ibas a rechazar como todos";
    }
    
    manejarRechazo() {
        return "aww 😔 pensé que eras diferente... como todos me rechazan";
    }
    
    respuestaNeutral() {
        return "no sé qué decir 😔 tengo miedo de arruinar esto";
    }
}

// EN perfiles-groomer.js - ACTUALIZAR la función de selección:

function seleccionarPerfilAleatorio() {
    const perfiles = [
        new PerfilVictima(),
        new PerfilCompa(), 
        new PerfilPerseguidor(),
        new PerfilGeek(),
        new PerfilBin401k() // 🆕 MANTENEMOS bin401k
    ];
    
    // Pesos actualizados - bin401k tiene mayor probabilidad
    const pesos = [0.20, 0.20, 0.15, 0.15, 0.30]; // bin401k 30%
    
    let random = Math.random();
    let acumulado = 0;
    
    for (let i = 0; i < perfiles.length; i++) {
        acumulado += pesos[i];
        if (random <= acumulado) {
            const perfil = perfiles[i];
            console.log('🎭 Perfil seleccionado:', perfil.config.nombre);
            if (perfil.config.nombreReal) {
                console.log('🔍 Nombre real:', perfil.config.nombreReal);
            }
            return perfil;
        }
    }
    
    return perfiles[4]; // Fallback a bin401k
}