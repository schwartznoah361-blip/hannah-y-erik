export const CONFIG = {
  nombre1: "Hannah",
  nombre2: "Erik",
  iniciales: "H&E",
  dia: "30",
  mes: "Noviembre",
  subtituloHero: "Una pequeña colección de nuestra historia",
  fotosCollage: [
    "/hannah-y-erik/fotos/foto1.png",
    "/hannah-y-erik/fotos/foto2.png",
    "/hannah-y-erik/fotos/foto3.png",
    "/hannah-y-erik/fotos/foto4.png"
  ]
};

// 11 Sobres con clips de películas románticas (incluye Sobre XI dorado) + tus mensajes + PIN diario
export const SOBRES_PELICULAS = [
  {
    id: 1,
    titulo: "Sobre I",
    pelicula: "Un Paseo para Recordar",
    videoUrl: "/hannah-y-erik/videos/paseo-para-recordar.mp4",
    nota: "No puedo prometerte que todos los días serán fáciles, pero sí que nunca tendrás que preguntarte si estoy dispuesto a quedarme.",
    pin: "3026"
  },
  {
    id: 2,
    titulo: "Sobre II",
    pelicula: "10 Things I Hate About You",
    videoUrl: "/hannah-y-erik/videos/10-things-hate.mp4",
    nota: "Podría enumerar todas las razones por las que consigues desesperarme, pero me tomaría demasiado tiempo admitir que, aun así, no cambiaría ni una sola de ellas.",
    pin: "1573"
  },
  {
    id: 3,
    titulo: "Sobre III",
    pelicula: "Orgullo y Prejuicio",
    videoUrl: "/hannah-y-erik/videos/orgullo-prejuicio.mp4",
    nota: "Me he equivocado contigo más veces de las que quisiera admitir. Pero si hay algo de lo que estoy seguro, es que volvería a elegirte incluso después de conocer todos mis errores.",
    pin: "4590"
  },
  {
    id: 4,
    titulo: "Sobre IV",
    pelicula: "My Fair Lady",
    videoUrl: "/hannah-y-erik/videos/my-fair-lady.mp4",
    nota: "No necesito cambiar nada de ti. Me gusta cómo hablas, cómo piensas y hasta esa manera tuya de llevarme la contraria.",
    pin: "3822"
  },
  {
    id: 5,
    titulo: "Sobre V",
    pelicula: "The Notebook",
    videoUrl: "/hannah-y-erik/videos/notebook.mp4",
    nota: "No quiero una parte de ti ni una versión más sencilla de nuestra historia. Te quiero entera, con tus días buenos, tus contradicciones y todo lo que todavía nos queda por vivir.",
    pin: "2370"
  },
  {
    id: 6,
    titulo: "Sobre VI",
    pelicula: "Ghost",
    videoUrl: "/hannah-y-erik/videos/ghost.mp4",
    nota: "Hay cosas que ni el tiempo ni la distancia consiguen llevarse. Tú eres una de ellas. Te encontraría incluso si tuviera que aprender a reconocerte de nuevo.",
    pin: "9113"
  },
  {
    id: 7,
    titulo: "Sobre VII",
    pelicula: "La Bella y la Bestia",
    videoUrl: "/hannah-y-erik/videos/bella-bestia.mp4",
    nota: "Quizá no siempre sepa mostrarte la mejor versión de mí, pero contigo he aprendido que amar también significa dejar que alguien vea aquello que uno suele esconder.",
    pin: "4508"
  },
  {
    id: 8,
    titulo: "Sobre VIII",
    pelicula: "Mientras Dormías",
    videoUrl: "/hannah-y-erik/videos/mientras-dormias.mp4",
    nota: "No sé en qué momento dejaste de ser una casualidad para convertirte en alguien a quien quiero encontrar al final de cada día.",
    pin: "3535"
  },
  {
    id: 9,
    titulo: "Sobre IX",
    pelicula: "Pretty Woman",
    videoUrl: "/hannah-y-erik/videos/pretty-woman.mp4",
    nota: "No soy precisamente un experto en los grandes gestos, pero por ti podría aprender. Aunque, si me lo permites, preferiría empezar por algo más sencillo: quedarme contigo.",
    pin: "2017"
  },
  {
    id: 10,
    titulo: "Sobre X",
    pelicula: "El Diario de Bridget Jones",
    videoUrl: "/hannah-y-erik/videos/bridget-jones.mp4",
    nota: "No tienes que ser distinta, ni más perfecta, ni menos complicada. Me gustas así. Y, por si todavía no te lo he dicho lo suficiente, me gustas muchísimo.",
    pin: "4485"
  },
  {
    id: 11,
    titulo: "Sobre XI",
    pelicula: "Nuestro final favorito",
    videoUrl: "/hannah-y-erik/videos/sobre-dorado.mp4",
    nota: "Este sobre dorado es para recordarte que, sin importar cuántas películas veamos, la mejor historia sigue siendo la nuestra.",
    pin: "9999",
    dorado: true
  }
];

// 5 Vinilos con los colores de tu paleta
export const VINILOS = [
  {
    id: 1,
    titulo: "Canción I",
    artista: "Nuestra melodía",
    audioUrl: "/hannah-y-erik/audios/cancion1.mp3",
    colorEtiqueta: "#04474B"
  },
  {
    id: 2,
    titulo: "Canción II",
    artista: "Para recordarnos",
    audioUrl: "/hannah-y-erik/audios/cancion2.mp3",
    colorEtiqueta: "#DA9832"
  },
  {
    id: 3,
    titulo: "Canción III",
    artista: "Noches tranquilas",
    audioUrl: "/hannah-y-erik/audios/cancion3.mp3",
    colorEtiqueta: "#6D1615"
  },
  {
    id: 4,
    titulo: "Canción IV",
    artista: "Siempre tú",
    audioUrl: "/hannah-y-erik/audios/cancion4.mp3",
    colorEtiqueta: "#739899"
  },
  {
    id: 5,
    titulo: "Canción V",
    artista: "30 de Noviembre",
    audioUrl: "/hannah-y-erik/audios/cancion5.mp3",
    colorEtiqueta: "#E3B3A9"
  }
];

// 60 Notitas automáticas diarias (rotan 1 por día)
export const NOTAS_DIARIAS = [
  "Hoy quería recordarte que eres mi lugar favorito en el mundo.",
  "No importa qué tan largo sea el día, pensar en ti siempre lo mejora.",
  "Gracias por cada risa, cada mirada y cada momento desde nuestro 30 de noviembre.",
  "Si hoy necesitas un motivo para sonreír: recuerda cuánto te quiero.",
  "Contigo hasta los días más simples se sienten como una película bonita.",
  "Eres la coincidencia más hermosa que me ha pasado.",
  "Hoy me levanté agradecido por tenerte en mi vida, Hannah.",
  "Me gusta la paz que siento cuando hablamos, incluso en los silencios.",
  "Hoy te elijo otra vez, igual que el primer día.",
  "Si pudieras verte como te veo yo, entenderías por qué me gustas tanto.",
  "Que este día te trate tan bien como tú mereces que te traten.",
  "A la distancia o cerca, siempre tienes un pedacito de mi pensamiento.",
  "Qué suerte la mía de haber cruzado caminos contigo.",
  "Tu sonrisa tiene el poder de cambiarme el ánimo en segundos.",
  "Hoy es un buen día para recordarte que no estás sola en nada.",
  "Admiro tu forma de ser, de sentir y de iluminar lo que te rodea.",
  "Cada detalle contigo suma a una historia que quiero seguir escribiendo.",
  "Aunque hoy estemos ocupados, sigues siendo mi prioridad favorita.",
  "Ojalá hoy pase algo bonito que te haga pensar en mí.",
  "Eres ese pensamiento suave que acompaña mis mejores momentos.",
  "Gracias por ser tú, sin filtros ni poses, tal como eres.",
  "Si hoy el día pesa un poco, apóyate en mí aunque sea desde lejos.",
  "Me encanta imaginar todo lo que aún nos falta por vivir.",
  "Nuestro 30 de noviembre sigue siendo una de mis fechas más especiales.",
  "Hay personas que pasan y otras que se quedan para hacerlo todo mejor; tú eres de esas.",
  "Hoy quería mandarte un abrazo largo en forma de palabras.",
  "Tu voz, tus historias y tu forma de ver el mundo me encantan.",
  "No hay prisa, pero sí muchas ganas de seguir compartiendo días contigo.",
  "Eres mi calma favorita en medio de cualquier ruido.",
  "Hoy te mando un recordatorio rápido: vales muchísimo.",
  "Qué bonito es poder contar contigo y que sepas que cuentas conmigo.",
  "Hasta los días nublados tienen algo de luz cuando estás tú.",
  "Me gusta cómo encajamos y lo natural que se siente quererte.",
  "Hoy solo quería que supieras que me importas, y mucho.",
  "Cada día contigo me confirma que tomé el mejor camino.",
  "Si hoy te toca trabajar o estudiar duro, que al final del día tengas descanso y calma.",
  "Eres mi historia favorita para contar y para vivir.",
  "Un mensajito corto hoy, pero con todo el cariño del mundo.",
  "Me gusta el equipo que formamos y lo bonito que vamos construyendo.",
  "Hoy es un gran día para cuidarte, respirar hondo y sonreír.",
  "Gracias por darme tantos recuerdos que guardar en la memoria.",
  "A veces no hace falta decir mucho; con saber que estás bien ya respiro tranquilo.",
  "Eres esa casualidad que parece escrita a propósito.",
  "Hoy te pienso con calma, con cariño y con ilusión.",
  "Que nunca te falten motivos para sentirte orgullosa de quien eres.",
  "Me gusta cómo me haces sentir cuando estamos juntos.",
  "Un día más cerquita de vernos o de seguir sumando momentos.",
  "Si hoy te falta energía, aquí tienes un empujoncito de cariño.",
  "Qué lindo es querer a alguien con tanta sinceridad.",
  "Hoy quería recordarte lo especial que eres para mí, Hannah.",
  "Cada risa tuya es un regalo que me quedo guardado.",
  "No importa la rutina, contigo siempre hay algo nuevo que querer.",
  "Hoy te deseo un día tranquilo, bonito y lleno de cosas buenas.",
  "Gracias por acompañarme en este tramo de la vida.",
  "Me encanta cómo se siente quererte: bonito, real y sincero.",
  "Si hoy necesitas un respiro, recuerda que aquí estoy para escucharte.",
  "Hoy me quedo con la alegría de tenerte en mi presente.",
  "Cada momento contigo hace que valga la pena todo.",
  "Hoy te mando un beso y un abrazo bien apretado.",
  "Sesenta notitas y todavía me faltan palabras para decirte todo lo que te quiero."
];