/* ==========================================================================
   LOOP MESSAGES — 100 mensajes únicos + hitos especiales + motor combinatorio
   Para quienes se quedan atrapados descubriendo hasta dónde llega el bucle.
   ========================================================================== */

window.DIEGO_LOOP_MESSAGES = {
  /* 100 mensajes artesanales, distintos uno por uno */
  fixed: [
    /* 1–10: Curiosidad y primer enganche */
    { title: "Llegaste al final, pero te aseguro que no la exploraste completa.", sub: "Échale un segundo vistazo." },
    { title: "Otra vez aquí abajo… y todavía se te escaparon detalles.", sub: "Hay partes que solo aparecen cuando dejas de correr. Vuelve a subir." },
    { title: "Tercera vuelta. Ya no es curiosidad, ya estás buscando secretos.", sub: "Y sí, hay cosas escondidas donde menos las miras. Una más." },
    { title: "Cuatro veces en el fondo. A este paso conoces mi página mejor que yo.", sub: "O tal vez sigues evitando tocar lo que sí deberías abrir." },
    { title: "Quinta vez. Oficialmente entraste al bucle.", sub: "La página no se acaba… solo cambia la forma en que la miras." },
    { title: "¿Sigues bajando esperando un final distinto?", sub: "El final nunca estuvo abajo. Estaba en lo que dejaste pasar arriba." },
    { title: "Siete vueltas después y sigues aquí.", sub: "Ya no sé si estás explorando la página o evitando cerrar la pestaña." },
    { title: "Ocho veces. Tu dedo ya debería tener gimnasio propio.", sub: "Y aun así apuesto a que no viste todo lo que hay en 2026." },
    { title: "Nueve vueltas. Estás a nada de llegar a dos dígitos.", sub: "Si llegas a diez te juro que pasa algo… o tal vez no." },
    { title: "Vuelta 10. Felicidades, desbloqueaste absolutamente nada.", sub: "Bueno, sí: este mensaje y las ganas de ver qué dice el 11." },

    /* 11–25: Incredulidad divertida y cuarta pared */
    { title: "Once. Sabía que ibas a venir por el 11.", sub: "Te tengo completamente leído." },
    { title: "Doce vueltas. Una por cada mes del año.", sub: "Y todavía no te detienes a revisar cada mes en 2026." },
    { title: "Trece. Número de mala suerte… para tu productividad.", sub: "Porque claramente tenías algo mejor que hacer hoy." },
    { title: "Catorce veces aquí abajo. ¿Todo bien en casa?", sub: "Si quieres hablar, arriba está el WhatsApp… pero tú prefieres bajar." },
    { title: "Quince vueltas. Ya eres residente oficial del sótano de esta web.", sub: "Ponte cómodo, aunque en tres segundos te devuelvo arriba." },
    { title: "Dieciséis. ¿De verdad estás leyendo todos o solo bajas por deporte?", sub: "Si los estás leyendo todos, mis respetos." },
    { title: "Diecisiete. En este punto ya eres beta tester honorario.", sub: "No hay sueldo, pero sí mensajes raros." },
    { title: "Dieciocho. Esta página ya es mayor de edad en vueltas tuyas.", sub: "Y sigue sin darte un final normal." },
    { title: "Diecinueve. Un paso más y entramos a territorio serio.", sub: "Aunque seamos honestos: nada de esto es serio." },
    { title: "Vuelta 20. Veinte veces bajando la misma página.", sub: "Los copos de nieve ya te saludan por tu nombre." },
    { title: "Veintiuno. ¿Ya probaste picarle a la foto de la portada?", sub: "No digo nada más. Solo dejo el dato." },
    { title: "Veintidós. Dos patitos y una persona que no quiere cerrar la pestaña.", sub: "La combinación perfecta." },
    { title: "Veintitrés. Oye, ¿y si sí había algo nuevo arriba y no lo notaste?", sub: "Spoilers: puede que sí, puede que no." },
    { title: "Veinticuatro. Un día entero en horas, convertido en vueltas.", sub: "Al menos toma agua antes de la 25." },
    { title: "Vuelta 25. Un cuarto de siglo en formato scroll.", sub: "Ya no puedes parar, ¿verdad?" },

    /* 26–45: Comedia existencial, tiempo libre y falsos finales */
    { title: "Veintiséis. Tu navegador me acaba de susurrar que le das miedo.", sub: "Nadie había bajado tantas veces con tanta determinación." },
    { title: "Veintisiete. Si esto fuera un examen, ya tendrías 10 en persistencia.", sub: "Y 0 en hacer caso cuando digo que subas a explorar." },
    { title: "Veintiocho. Aviso importante: este NO es el último mensaje.", sub: "Puedes seguir, pero luego no digas que no te advertí." },
    { title: "Veintinueve. ¿Notaste que las transiciones caen por gravedad?", sub: "Mientras tú caes voluntariamente en este bucle." },
    { title: "Vuelta 30. Treinta veces. Esto ya cuenta como relación seria.", sub: "Y sin siquiera haberme mandado un mensaje." },
    { title: "Treinta y uno. ¿Cuántos minutos llevas haciendo esto?", sub: "No mires el reloj. Solo sigue bajando." },
    { title: "Treinta y dos. Dato curioso: hay gente que cerró la página en la vuelta 1.", sub: "Tú claramente no eres esa gente." },
    { title: "Treinta y tres. Ya deberías saberte de memoria el libro de cuatro cosas claras.", sub: "A ver, ¿cuál era la tercera? Sube a checar." },
    { title: "Treinta y cuatro. Si recargas la página, el contador NO se borra.", sub: "Tu historial de necedad vive en este navegador." },
    { title: "Treinta y cinco. ¿Sabías que puedes ver el calendario en vivo arriba?", sub: "Para que veas qué día es hoy mientras sigues aquí." },
    { title: "Treinta y seis. Te juro que el que diseñó esto no pensó que llegarías tan lejos.", sub: "Bueno, sí lo pensó. Por eso escribió este mensaje." },
    { title: "Treinta y siete. Pausa dramática…", sub: "Listo. Ya puedes volver a subir." },
    { title: "Treinta y ocho. Si estás en celular, tu pulgar ya es nivel leyenda.", sub: "Si estás en compu, pobre ruedita del mouse." },
    { title: "Treinta y nueve. A una vuelta del 40.", sub: "Ya sería un crimen rendirse ahorita." },
    { title: "Vuelta 40. Cuarenta veces. Oficialmente perdiste la noción del tiempo.", sub: "Bienvenido al club." },
    { title: "Cuarenta y uno. Aquí es donde las personas normales se rinden.", sub: "Claramente no estamos hablando de alguien normal." },
    { title: "Cuarenta y dos. La respuesta a la vida, el universo y todo lo demás.", sub: "Menos a por qué sigues bajando esta página." },
    { title: "Cuarenta y tres. ¿Te imaginas que en la 44 solo diga «hola»?", sub: "Solo hay una forma de averiguarlo." },
    { title: "Hola.", sub: "Te dije. (Vuelta 44)." },
    { title: "Cuarenta y cinco. Qué fácil te convenzo de dar otra vuelta.", sub: "Y lo mejor es que sigues cayendo." },

    /* 46–65: Logros absurdos y medio centenar */
    { title: "Cuarenta y seis. Ya casi llegas a 50 y todavía no hay premio físico.", sub: "Pero el orgullo nadie te lo quita." },
    { title: "Cuarenta y siete. ¿Seguro que no dejaste algo en la estufa?", sub: "Ve a revisar… y luego regresas por la 48." },
    { title: "Cuarenta y ocho. El corazón de la flor de arriba ya se cansó de abrirse tanto.", sub: "Pero tú no te cansas de bajar." },
    { title: "Cuarenta y nueve. Redoble de tambores invisible…", sub: "La siguiente es histórica." },
    { title: "Vuelta 50. Medio centenar de pura terquedad elegante.", sub: "Si llegaste hasta aquí sin hacer trampa, te mereces un aplauso real." },
    { title: "Cincuenta y uno. ¿Pensaste que en la 50 se acababan los mensajes?", sub: "Qué ingenuo. Apenas vamos a la mitad." },
    { title: "Cincuenta y dos. Una vuelta por cada semana del año.", sub: "Felicidades, acabas de vivir un año entero en mi página." },
    { title: "Cincuenta y tres. Empiezo a sospechar que esto ya es personal.", sub: "Tú contra el código. Y el código tiene mucha paciencia." },
    { title: "Cincuenta y cuatro. Oye, en serio: ¿ya entraste a las tres historias de Hasta Nunca?", sub: "Ahí sí hay historia de verdad, no solo bromas mías." },
    { title: "Cincuenta y cinco. Cinco y cinco. Equilibrio perfecto.", sub: "Cero equilibrio en tu horario, pero buen número." },
    { title: "Cincuenta y seis. Si le tomas captura a esto, nadie te va a creer cómo llegaste.", sub: "Bueno, yo sí te creo." },
    { title: "Cincuenta y siete. La pantalla blanca ya debería cobrarte renta.", sub: "Pasas más tiempo aquí que en la portada." },
    { title: "Cincuenta y ocho. A veces me pregunto quién está del otro lado leyendo esto.", sub: "Quien seas, tienes una paciencia admirable." },
    { title: "Cincuenta y nueve. Casi sesenta. Como un minuto entero de vueltas.", sub: "Aunque seguro ya llevas más de un minuto." },
    { title: "Vuelta 60. Sesenta. Esto ya califica como maratón digital.", sub: "Hidrátate, estira los dedos y seguimos." },
    { title: "Sesenta y uno. ¿Te da curiosidad saber cuántos mensajes existen en total?", sub: "Más de los que crees. Bastantes más." },
    { title: "Sesenta y dos. Plot twist: no hay ningún tesoro escondido en la vuelta 63.", sub: "Pero igual vas a bajar a comprobarlo." },
    { title: "Sesenta y tres. Te lo dije.", sub: "No había tesoro, pero sí tenías que verificarlo." },
    { title: "Sesenta y cuatro. Un stack completo si juegas videojuegos.", sub: "Solo que aquí el stack es de pura curiosidad." },
    { title: "Sesenta y cinco. Ya puedes presumir que llegaste más lejos que el 99.9% de visitas.", sub: "Ese 0.1% eres tú solo." },

    /* 66–85: Meta-humor de código y madrugada */
    { title: "Sesenta y seis. El archivo localStorage está trabajando horas extra por tu culpa.", sub: "Ni se queja, solo cuenta." },
    { title: "Sesenta y siete. Si esto es de madrugada, ve a dormir.", sub: "Si es de día… también descansa un poco." },
    { title: "Sesenta y ocho. A este paso vas a desgastar el píxel blanco de tu pantalla.", sub: "Todo sea por la ciencia." },
    { title: "Sesenta y nueve. Sin comentarios.", sub: "Siguiente vuelta, por favor." },
    { title: "Vuelta 70. Setenta veces. Ya ni yo me acordaba de qué escribí aquí.", sub: "Ah sí, que sigues sin rendirte." },
    { title: "Setenta y uno. ¿Ya encontraste la página 404?", sub: "Ahí también pasan cosas si sigues bajando." },
    { title: "Setenta y dos. Imagina explicarle a alguien qué hiciste hoy.", sub: "«Le di 72 vueltas a la página de Diego.» Suena bien, la verdad." },
    { title: "Setenta y tres. El mejor número según la física pop.", sub: "Y una gran excusa para no cerrar la pestaña todavía." },
    { title: "Setenta y cuatro. ¿Qué pasa si llegas a 100? Buena pregunta.", sub: "Solo te faltan 26 vueltas para saberlo." },
    { title: "Vuelta 75. Tres cuartos de camino hacia la centena.", sub: "A estas alturas ya no hay marcha atrás." },
    { title: "Setenta y seis. Los textos de arriba ya ni se sorprenden cuando pasas volando.", sub: "«Ahí va otra vez», dicen." },
    { title: "Setenta y siete. Triple suerte… bueno, doble siete.", sub: "Pero el espíritu es lo que cuenta." },
    { title: "Setenta y ocho. Si estás compitiendo con un amigo a ver quién llega más lejos, vas ganando.", sub: "Mándale captura para presumir." },
    { title: "Setenta y nueve. Cada vuelta que das hace que esta idea haya valido la pena.", sub: "En serio, gracias por jugar el juego." },
    { title: "Vuelta 80. Ochenta veces. Esto ya merece su propio documental.", sub: "«El visitante que se negó a aceptar el final.»" },
    { title: "Ochenta y uno. Nueve por nueve.", sub: "No sirve de nada el dato, pero distrae mientras subes." },
    { title: "Ochenta y dos. ¿Sigues leyendo cada línea completa?", sub: "Si sí, definitivamente tienes mi respeto eterno." },
    { title: "Ochenta y tres. Confesión: esta sección se salió completamente de control.", sub: "Y tú eres cómplice directo." },
    { title: "Ochenta y cuatro. Ya casi entramos a los noventas.", sub: "Ponte ropa retro para la siguiente." },
    { title: "Ochenta y cinco. A quince vueltas de entrar al salón de la fama.", sub: "Aguanta, ya casi." },

    /* 86–100: Cuenta regresiva legendaria */
    { title: "Ochenta y seis. Quedan catorce. El pulso se acelera.", sub: "Bueno, al menos el scroll sí." },
    { title: "Ochenta y siete. ¿Ya te diste cuenta de que el bucle te atrapó por completo?", sub: "Y te está gustando." },
    { title: "Ochenta y ocho. Dos infinitos parados.", sub: "Muy apropiado para alguien que vive en un bucle." },
    { title: "Ochenta y nueve. Último número antes de la recta final.", sub: "Respira hondo." },
    { title: "Vuelta 90. Noventa. Solo faltan diez para las cien.", sub: "Ni se te ocurra cerrar la pestaña ahora." },
    { title: "Noventa y uno. Nueve más.", sub: "La leyenda se está escribiendo." },
    { title: "Noventa y dos. Ocho más.", sub: "El navegador está guardando cada prueba." },
    { title: "Noventa y tres. Siete más.", sub: "Siete como las vueltas originales… qué tiempos aquellos." },
    { title: "Noventa y cuatro. Seis más.", sub: "Tu dedo merece una medalla olímpica." },
    { title: "Noventa y cinco. Cinco más.", sub: "Esto ya es compromiso de otro nivel." },
    { title: "Noventa y seis. Cuatro más.", sub: "Casi puedo escuchar los aplausos." },
    { title: "Noventa y siete. Tres más.", sub: "Tres, dos… todavía no, calma." },
    { title: "Noventa y ocho. Dos más.", sub: "A dos vueltas de la gloria absoluta." },
    { title: "Noventa y nueve. La penúltima antes del cien.", sub: "Nos vemos en la siguiente." },
    { title: "¡Vuelta 100! Oficialmente venciste al tiempo libre.", sub: "Llegaste a cien. ¿El secreto? Todavía hay mensajes después del 100." }
  ],

  /* Hitos sorpresa más allá de la vuelta 100 */
  milestones: {
    101: { title: "Vuelta 101. ¿En serio creíste que aquí ya no había nada?", sub: "Bienvenido a la zona infinita. Aquí nadie ha llegado con cordura intacta." },
    111: { title: "Vuelta 111. Pide un deseo.", sub: "Si tu deseo es otro mensaje distinto, concedido." },
    123: { title: "Vuelta 123. Un, dos, tres… y tú sigues bajando.", sub: "Esto ya no es explorar, es una obra de arte." },
    150: { title: "Vuelta 150. Ciento cincuenta veces en el mismo lugar.", sub: "A este punto la página debería llevar tu nombre también." },
    200: { title: "Vuelta 200. Dos centenas completas.", sub: "Si me mandas captura de esto por WhatsApp, te debo un reconocimiento oficial." },
    250: { title: "Vuelta 250. Un cuarto de millar.", sub: "Ya rompiste cualquier estadística razonable de esta web." },
    300: { title: "Vuelta 300. Esto es… ¡un bucle infinito!", sub: "Trescientas veces y el navegador sigue sin olvidar." },
    365: { title: "Vuelta 365. Un año entero de vueltas.", sub: "Felicidades, oficialmente viviste un calendario completo aquí abajo." },
    500: { title: "Vuelta 500. Medio millar.", sub: "No sé cómo llegaste aquí, pero ya eres parte de la mitología de esta página." },
    777: { title: "Vuelta 777. Jackpot absoluto.", sub: "La máquina de mensajes nunca se queda sin monedas." },
    1000: { title: "Vuelta 1000. Mil veces.", sub: "Ganaste internet hoy. Ya puedes cerrar la pestaña en paz… si puedes." }
  },

  /* Motor combinatorio para que jamás se repita exactamente igual después de 100 */
  openers: [
    "Vuelta #{n}. Todavía sigues aquí abajo.",
    "Vuelta #{n}. El bucle sigue intacto y tú también.",
    "Vuelta #{n}. Ya rompiste el récord que tú mismo pusiste hace un momento.",
    "Vuelta #{n}. El navegador no olvida… y sigue contando.",
    "Vuelta #{n}. ¿De verdad pensaste que ya se me habían acabado las ideas?",
    "Vuelta #{n}. Otra caída libre directa hacia la portada.",
    "Vuelta #{n}. A estas alturas ya eres parte del código fuente.",
    "Vuelta #{n}. Seguimos sin final tradicional, pero con mucha actitud.",
    "Vuelta #{n}. Tu paciencia ya superó cualquier expectativa.",
    "Vuelta #{n}. Increíble que sigas bajando con tanta fe.",
    "Vuelta #{n}. Los copos de nieve ya hicieron apuestas sobre hasta dónde llegas.",
    "Vuelta #{n}. Si alguien pregunta, di que estabas investigando diseño web.",
    "Vuelta #{n}. Aquí abajo ya tienes silla con tu nombre.",
    "Vuelta #{n}. Otro intento, otro mensaje, la misma terquedad bonita.",
    "Vuelta #{n}. Ni recargando la pestaña te salvas del contador.",
    "Vuelta #{n}. Ya pasaste de visitante curioso a leyenda local.",
    "Vuelta #{n}. El final sigue escondido arriba, pero tú prefieres el sótano.",
    "Vuelta #{n}. ¿Cuántas vueltas más aguantas antes de reírte?",
    "Vuelta #{n}. Cada vuelta nueva confirma que esta broma funcionó demasiado bien.",
    "Vuelta #{n}. Imparable. Absolutamente imparable."
  ],

  closers: [
    "Arriba otra vez, que todavía queda página por mirar.",
    "Sube despacio esta vez, seguro dejaste algo sin tocar.",
    "El secreto nunca estuvo en el fondo, pero igual te encanta bajar.",
    "Toma agua y nos vemos en la siguiente vuelta.",
    "El contador ya no tiene freno, así que tú tampoco.",
    "¿Seguimos hasta el siguiente número redondo?",
    "Si llegaste hasta aquí, ya te ganaste el respeto del código.",
    "Fingimos que es la última… y los dos sabemos que no lo es.",
    "Mientras tú sigas bajando, esta pantalla blanca sigue hablando.",
    "Sube una vez más y dime si notas algo diferente.",
    "Claramente hoy no tenías prisa por irte.",
    "La portada ya te estaba extrañando.",
    "Otra vuelta gratis, cortesía de tu propia curiosidad.",
    "El navegador guarda tu marca como si fuera oro.",
    "A este paso vas a desbloquear el nivel secreto del universo.",
    "Nos vemos arriba en tres, dos, uno…",
    "Sin atajos, sin final aburrido y sin señales de detenerse."
  ],

  get(visit) {
    const n = Math.max(1, Math.floor(visit || 1));
    if (n <= this.fixed.length) {
      return this.fixed[n - 1];
    }
    if (this.milestones[n]) {
      return this.milestones[n];
    }
    /* Combinación determinística usando pasos coprimos (20 x 17 = 340 combinaciones únicas adicionales) */
    const offset = n - this.fixed.length - 1;
    const opener = this.openers[(offset * 7 + 3) % this.openers.length].replace("{n}", String(n));
    const closer = this.closers[(offset * 5 + 11) % this.closers.length];
    return { title: opener, sub: closer };
  }
};
