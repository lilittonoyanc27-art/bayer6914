import { InteractiveText } from "./types";

export const interactiveTextsData: InteractiveText[] = [
  {
    id: 1,
    titleEs: "Texto 1 — Un viaje a España",
    titleHy: "Տեքստ 1 — Ճանապարհորդություն դեպի Իսպանիա",
    descriptionEs: "Viaja con una familia a Madrid y aprende vocabulario de aeropuertos, transporte y comidas.",
    descriptionHy: "Ճանապարհորդեք ընտանիքի հետ դեպի Մադրիդ և սովորեք օդանավակայանի, տրանսպորտի ու սննդի բառապաշարը:",
    difficulty: "A1 (Básico)",
    emoji: "✈️",
    sentences: [
      {
        id: 1,
        es: "Este verano voy a viajar a España con mi familia.",
        hy: "Այս ամառ ես պատրաստվում եմ ճանապարհորդել Իսպանիա ընտանիքիս հետ։"
      },
      {
        id: 2,
        es: "Primero vamos al aeropuerto en taxi.",
        hy: "Սկզբում գնում ենք օդանավակայան տաքսիով։"
      },
      {
        id: 3,
        es: "Llevamos una maleta grande y mucho equipaje.",
        hy: "Մենք վերցնում ենք մեծ ճամպրուկ և շատ ուղեբեռ։"
      },
      {
        id: 4,
        es: "Mi madre tiene el pasaporte y la documentación.",
        hy: "Մայրիկս ունի անձնագիրն ու փաստաթղթերը։"
      },
      {
        id: 5,
        es: "Yo tengo una cámara de fotos, un libro y mi móvil.",
        hy: "Ես ունեմ լուսանկարչական ապարատ, գիրք և բջջային հեռախոս։"
      },
      {
        id: 6,
        es: "Nuestro vuelo sale por la mañana.",
        hy: "Մեր թռիչքը մեկնում է առավոտյան։"
      },
      {
        id: 7,
        es: "En el avión quiero dormir un poco porque estoy cansada.",
        hy: "Ինքնաթիռում ուզում եմ մի քիչ քնել, որովհետև հոգնած եմ։"
      },
      {
        id: 8,
        es: "Cuando llegamos a Madrid, vamos al hotel.",
        hy: "Երբ հասնում ենք Մադրիդ, գնում ենք հյուրանոց։"
      },
      {
        id: 9,
        es: "El hotel está en el centro de la ciudad, al lado de una estación de metro.",
        hy: "Հյուրանոցը քաղաքի կենտրոնում է՝ մետրոյի կայարանի կողքին։"
      },
      {
        id: 10,
        es: "Por la tarde damos un paseo por las calles.",
        hy: "Կեսօրից հետո զբոսնում ենք փողոցներով։"
      },
      {
        id: 11,
        es: "Hace buen tiempo y hay mucho sol.",
        hy: "Եղանակը լավ է, շատ արև կա։"
      },
      {
        id: 12,
        es: "Compramos agua, fruta y un mapa.",
        hy: "Գնում ենք ջուր, միրգ և քարտեզ։"
      },
      {
        id: 13,
        es: "Después cenamos en un restaurante.",
        hy: "Հետո ընթրում ենք ռեստորանում։"
      },
      {
        id: 14,
        es: "De primero como una ensalada y de segundo un filete con patatas fritas.",
        hy: "Որպես առաջին ուտեստ ուտում եմ աղցան, իսկ որպես երկրորդ՝ սթեյք տապակած կարտոֆիլով։"
      },
      {
        id: 15,
        es: "De postre tomo un helado.",
        hy: "Որպես աղանդեր վերցնում եմ պաղպաղակ։"
      },
      {
        id: 16,
        es: "Me gusta mucho viajar porque puedo conocer lugares nuevos, hablar español y hacer muchas fotos.",
        hy: "Ես շատ եմ սիրում ճանապարհորդել, որովհետև կարող եմ ճանաչել նոր վայրեր, խոսել իսպաներեն և շատ լուսանկարներ անել։"
      }
    ],
    quiz: [
      {
        id: 1,
        questionEs: "¿A dónde viaja la familia este verano?",
        questionHy: "Ու՞ր է ճանապարհորդում ընտանիքն այս ամառ։",
        options: ["A Francia", "A España", "A Italia", "A Alemania"],
        optionsHy: ["Ֆրանսիա", "Իսպանիա", "Իտալիա", "Գերմանիա"],
        correctAnswerIdx: 1,
        explanationEs: "El texto dice: 'Este verano voy a viajar a España con mi familia.'",
        explanationHy: "Տեքստում ասվում է. «Այս ամառ ես պատրաստվում եմ ճանապարհորդել Իսպանիա ընտանիքիս հետ։»"
      },
      {
        id: 2,
        questionEs: "¿Cómo van al aeropuerto?",
        questionHy: "Ինչպե՞ս են նրանք գնում օդանավակայան։",
        options: ["En metro", "En autobús", "En taxi", "En coche propio"],
        optionsHy: ["Մետրոյով", "Ավտոբուսով", "Տաքսիով", "Սեփական մեքենայով"],
        correctAnswerIdx: 2,
        explanationEs: "El texto menciona: 'Primero vamos al aeropuerto en taxi.'",
        explanationHy: "Տեքստում նշվում է. «Սկզբում գնում ենք օդանավակայան տաքսիով։»"
      },
      {
        id: 3,
        questionEs: "¿Qué tiene la madre del narrador?",
        questionHy: "Ի՞նչ ունի պատմողի մայրը։",
        options: ["La cámara de fotos y un libro", "El pasaporte y la documentación", "Un mapa de la ciudad", "Mucho equipaje grande"],
        optionsHy: ["Լուսանկարչական ապարատը և գիրքը", "Անձնագիրն ու փաստաթղթերը", "Քաղաքի քարտեզը", "Շատ մեծ ուղեբեռ"],
        correctAnswerIdx: 1,
        explanationEs: "En el texto dice: 'Mi madre tiene el pasaporte y la documentación.'",
        explanationHy: "Տեքստում ասվում է. «Մայրիկս ունի անձնագիրն ու փաստաթղթերը։»"
      },
      {
        id: 4,
        questionEs: "¿Dónde está el hotel en Madrid?",
        questionHy: "Որտե՞ղ է գտնվում հյուրանոցը Մադրիդում։",
        options: ["Lejos de la ciudad", "En el centro, al lado de una estación de metro", "Cerca del aeropuerto", "Detrás de un restaurante antiguo"],
        optionsHy: ["Քաղաքից հեռու", "Կենտրոնում՝ մետրոյի կայարանի կողքին", "Օդանավակայանի մոտ", "Հին ռեստորանի հետևում"],
        correctAnswerIdx: 1,
        explanationEs: "El texto dice: 'El hotel está en el centro de la ciudad, al lado de una estación de metro.'",
        explanationHy: "Տեքստում ասվում է. «Հյուրանոցը քաղաքի կենտրոնում է՝ մետրոյի կայարանի կողքին։»"
      },
      {
        id: 5,
        questionEs: "¿Qué come el narrador de segundo plato?",
        questionHy: "Ի՞նչ է ուտում պատմողը որպես երկրորդ ուտեստ։",
        options: ["Una ensalada deliciosa", "Un helado de vainilla", "Un filete con patatas fritas", "Sopa de verduras"],
        optionsHy: ["Համեղ աղցան", "Վանիլային պաղպաղակ", "Սթեյք տապակած կարտոֆիլով", "Բանջարեղենային ապուր"],
        correctAnswerIdx: 2,
        explanationEs: "El texto dice: 'De primero como una ensalada y de segundo un filete con patatas fritas.'",
        explanationHy: "Տեքստում ասվում է. «Որպես առաջին ուտեստ ուտում եմ աղցան, իսկ որպես երկրորդ՝ սթեյք տապակած կարտոֆիլով։»"
      }
    ]
  },
  {
    id: 2,
    titleEs: "Texto 2 — Mi día normal",
    titleHy: "Տեքստ 2 — Իմ սովորական օրը",
    descriptionEs: "Descubre la rutina diaria de un estudiante: horarios, materias de clases y actividades de tarde.",
    descriptionHy: "Բացահայտեք ուսանողի օրվա ժամանակացույցը, դասի առարկաները և երեկոյան զբաղմունքները:",
    difficulty: "A1 (Básico-Medio)",
    emoji: "🎒",
    sentences: [
      {
        id: 1,
        es: "Normalmente me levanto temprano, a las siete de la mañana.",
        hy: "Սովորաբար ես շուտ եմ արթնանում՝ առավոտյան ժամը յոթին։"
      },
      {
        id: 2,
        es: "Primero me ducho, me visto y preparo el desayuno.",
        hy: "Սկզբում լոգանք եմ ընդունում, հագնվում եմ և պատրաստում նախաճաշը։"
      },
      {
        id: 3,
        es: "Suelo desayunar con mi familia.",
        hy: "Սովորաբար նախաճաշում եմ ընտանիքիս հետ։"
      },
      {
        id: 4,
        es: "Tomo té con tostadas, queso y un poco de mermelada.",
        hy: "Խմում եմ թեյ՝ տոստով, պանրով և մի քիչ մուրաբայով։"
      },
      {
        id: 5,
        es: "Después ordeno mi dormitorio y preparo mi mochila.",
        hy: "Հետո դասավորում եմ ննջասենյակս և պատրաստում պայուսակս։"
      },
      {
        id: 6,
        es: "Voy a clase a pie porque mi escuela está cerca de casa.",
        hy: "Դասի գնում եմ ոտքով, որովհետև դպրոցս տան մոտ է։"
      },
      {
        id: 7,
        es: "En clase estudiamos español, inglés, matemáticas, historia y química.",
        hy: "Դասի ժամանակ սովորում ենք իսպաներեն, անգլերեն, մաթեմատիկա, պատմություն և քիմիա։"
      },
      {
        id: 8,
        es: "Me gusta mucho la clase de español porque aprendemos vocabulario nuevo, hacemos ejercicios y hablamos con los compañeros.",
        hy: "Ես շատ եմ սիրում իսպաներենի դասը, որովհետև սովորում ենք նոր բառապաշար, վարժություններ ենք անում և խոսում ենք դասընկերների հետ։"
      },
      {
        id: 9,
        es: "Al mediodía como en casa.",
        hy: "Կեսօրին ուտում եմ տանը։"
      },
      {
        id: 10,
        es: "Después descanso un poco y hago mis deberes.",
        hy: "Հետո մի քիչ հանգստանում եմ և անում եմ տնային աշխատանքներս։"
      },
      {
        id: 11,
        es: "A veces veo la tele o escucho música, pero no mucho, porque tengo que estudiar.",
        hy: "Երբեմն հեռուստացույց եմ դիտում կամ երաժշտություն եմ լսում, բայց ոչ շատ, որովհետև պետք է սովորեմ։"
      },
      {
        id: 12,
        es: "Por la tarde voy al gimnasio o doy un paseo con mi amiga.",
        hy: "Երեկոյան գնում եմ մարզասրահ կամ զբոսնում եմ ընկերուհուս հետ։"
      },
      {
        id: 13,
        es: "Por la noche ceno con mis padres.",
        hy: "Գիշերը ընթրում եմ ծնողներիս հետ։"
      },
      {
        id: 14,
        es: "Luego leo un libro o chateo un poco por el móvil.",
        hy: "Հետո գիրք եմ կարդում կամ մի քիչ գրում եմ չաթով հեռախոսով։"
      },
      {
        id: 15,
        es: "Me acuesto a las once.",
        hy: "Քնում եմ ժամը տասնմեկին։"
      },
      {
        id: 16,
        es: "Estoy cansada, pero contenta porque el día sale bien.",
        hy: "Հոգնած եմ, բայց գոհ եմ, որովհետև օրը լավ է անցնում։"
      }
    ],
    quiz: [
      {
        id: 1,
        questionEs: "¿A qué hora se levanta normalmente el narrador?",
        questionHy: "Սովորաբար ժամը քանիսի՞ն է արթնանում պատմողը։",
        options: ["A las seis de la mañana", "A las ocho de la mañana", "A las siete de la mañana", "A las nueve de la mañana"],
        optionsHy: ["Առավոտյան ժամը վեցին", "Առավոտյան ժամը ութին", "Առավոտյան ժամը յոթին", "Առավոտյան ժամը իննին"],
        correctAnswerIdx: 2,
        explanationEs: "El texto empieza con: 'Normalmente me levanto temprano, a las siete de la mañana.'",
        explanationHy: "Տեքստը սկսվում է. «Սովորաբար ես շուտ եմ արթնանում՝ առավոտյան ժամը յոթին։»"
      },
      {
        id: 2,
        questionEs: "¿Qué toma para el desayuno con su familia?",
        questionHy: "Ի՞նչ է նա խմում/ուտում նախաճաշին ընտանիքի հետ։",
        options: ["Café con leche y galletas", "Té con tostadas, queso y un poco de mermelada", "Zumo de naranja y cruasanes", "Ensalada de frutas frescas"],
        optionsHy: ["Սուրճ կաթով և թխվածքաբլիթներ", "Թեյ՝ տոստով, պանրով և մի քիչ մուրաբայով", "Նարնջի հյութ և կրուասաններ", "Թարմ մրգերի աղցան"],
        correctAnswerIdx: 1,
        explanationEs: "El texto especifica: 'Tomo té con tostadas, queso y un poco de mermelada.'",
        explanationHy: "Տեքստում նշվում է. «Խմում եմ թեյ՝ տոստով, պանրով և մի քիչ մուրաբայով։»"
      },
      {
        id: 3,
        questionEs: "¿Por qué va a la escuela a pie?",
        questionHy: "Ինչու՞ է նա դպրոց գնում ոտքով։",
        options: ["Porque no tiene dinero para el autobús", "Porque le gusta caminar mucho", "Porque su escuela está cerca de casa", "Porque el taxi es demasiado caro"],
        optionsHy: ["Որովհետև ավտոբուսի համար գումար չունի", "Որովհետև շատ է սիրում քայլել", "Որովհետև իր դպրոցը տան մոտ է", "Որովհետև տաքսին չափազանց թանկ է"],
        correctAnswerIdx: 2,
        explanationEs: "Dice claramente: 'Voy a clase a pie porque mi escuela está cerca de casa.'",
        explanationHy: "Պարզ ասվում է. «Դասի գնում եմ ոտքով, որովհետև դպրոցս տան մոտ է։»"
      },
      {
        id: 4,
        questionEs: "¿Qué materia le gusta mucho en clase?",
        questionHy: "Ի՞նչ առարկա է նա շատ սիրում դասի ժամանակ։",
        options: ["Historia y química", "Inglés y matemáticas", "La clase de español", "Educación física"],
        optionsHy: ["Պատմություն և քիմիա", "Անգլերեն և մաթեմատիկա", "Իսպաներենի դասը", "Ֆիզկուլտուրա"],
        correctAnswerIdx: 2,
        explanationEs: "El narrador indica: 'Me gusta mucho la clase de español porque aprendemos vocabulario nuevo...'",
        explanationHy: "Պատմողը նշում է. «Ես շատ եմ սիրում իսպաներենի դասը, որովհետև սովորում ենք նոր բառապաշար...»"
      },
      {
        id: 5,
        questionEs: "¿Qué hace el narrador por la tarde?",
        questionHy: "Ի՞նչ է անում պատմողը կեսօրից հետո?",
        options: ["Va al gimnasio o da un paseo con su amiga", "Juega a los videojuegos en su habitación", "Va a la biblioteca a estudiar", "Limpia toda la cocina"],
        optionsHy: ["Գնում է մարզասրահ կամ զբոսնում է ընկերուհու հետ", "Տեսախաղեր է խաղում իր սենյակում", "Գնում է գրադարան սովորելու", "Մաքրում է ամբողջ խոհանոցը"],
        correctAnswerIdx: 0,
        explanationEs: "El texto dice: 'Por la tarde voy al gimnasio o doy un paseo con mi amiga.'",
        explanationHy: "Տեքստում ասվում է. «Երեկոյան գնում եմ մարզասրահ կամ զբոսնում եմ ընկերուհուս հետ։»"
      }
    ]
  },
  {
    id: 3,
    titleEs: "Texto 3 — En la ciudad",
    titleHy: "Տեքստ 3 — Քաղաքում",
    descriptionEs: "Acompaña a dos amigas al supermercado, a probarse ropa, escuchar música en la calle y tomar café.",
    descriptionHy: "Ուղեկցեք երկու ընկերուհիների սուպերմարկետ, փորձեք հագուստ, լսեք փողոցային երաժշտություն և սուրճ խմեք:",
    difficulty: "A1-A2 (Esencial)",
    emoji: "🏬",
    sentences: [
      {
        id: 1,
        es: "El sábado no tengo clase, así que quedo con mi amiga en el centro.",
        hy: "Շաբաթ օրը դաս չունեմ, ուստի պայմանավորվում եմ ընկերուհուս հետ կենտրոնում հանդիպել։"
      },
      {
        id: 2,
        es: "Primero vamos al supermercado porque necesitamos comprar algunas cosas: pan, leche, tomates, zanahorias, arroz y una botella de agua sin gas.",
        hy: "Սկզբում գնում ենք սուպերմարկետ, որովհետև պետք է մի քանի բան գնել՝ հաց, կաթ, լոլիկ, գազար, բրինձ և մի շիշ ոչ գազավորված ջուր։"
      },
      {
        id: 3,
        es: "Después vamos de compras.",
        hy: "Հետո գնում ենք շոփինգի։"
      },
      {
        id: 4,
        es: "En una tienda veo una camiseta blanca, unos vaqueros azules y una chaqueta verde.",
        hy: "Մի խանութում տեսնում եմ սպիտակ շապիկ, կապույտ ջինս և կանաչ բաճկոն։"
      },
      {
        id: 5,
        es: "La camiseta es barata, pero la chaqueta es un poco cara.",
        hy: "Շապիկը էժան է, բայց բաճկոնը մի քիչ թանկ է։"
      },
      {
        id: 6,
        es: "Me pruebo la camiseta y me queda bien, así que la compro.",
        hy: "Փորձում եմ շապիկը, և այն ինձ լավ է լինում, այդ պատճառով գնում եմ այն։"
      },
      {
        id: 7,
        es: "Luego caminamos por una calle muy bonita.",
        hy: "Հետո քայլում ենք շատ գեղեցիկ փողոցով։"
      },
      {
        id: 8,
        es: "Hay muchos bares, restaurantes y tiendas.",
        hy: "Այնտեղ կան շատ բարեր, ռեստորաններ և խանութներ։"
      },
      {
        id: 9,
        es: "En una plaza vemos a un cantante que toca la guitarra.",
        hy: "Մի հրապարակում տեսնում ենք մի երգչի, որը կիթառ է նվագում։"
      },
      {
        id: 10,
        es: "La música es alegre y mucha gente se acerca para escuchar.",
        hy: "Երաժշտությունը ուրախ է, և շատ մարդիկ մոտենում են լսելու համար։"
      },
      {
        id: 11,
        es: "Más tarde entramos en una cafetería.",
        hy: "Ավելի ուշ մտնում ենք սրճարան։"
      },
      {
        id: 12,
        es: "Yo tomo un café solo y mi amiga toma un zumo de naranja.",
        hy: "Ես խմում եմ սև սուրճ, իսկ ընկերուհիս՝ նարնջի հյութ։"
      },
      {
        id: 13,
        es: "Charlamos mucho sobre nuestras vacaciones, la universidad y nuestros planes para el año que viene.",
        hy: "Մենք շատ ենք զրուցում մեր արձակուրդների, համալսարանի և հաջորդ տարվա մեր պլանների մասին։"
      },
      {
        id: 14,
        es: "Al final volvemos a casa en autobús.",
        hy: "Վերջում վերադառնում ենք տուն ավտոբուսով։"
      },
      {
        id: 15,
        es: "Estoy muy contenta porque paso un día divertido con mi amiga.",
        hy: "Ես շատ գոհ եմ, որովհետև ընկերուհուս հետ զվարճալի օր եմ անցկացնում։"
      }
    ],
    quiz: [
      {
        id: 1,
        questionEs: "¿Por qué van al supermercado el sábado?",
        questionHy: "Ինչու՞ են նրանք գնում սուպերմարկետ շաբաթ օրը։",
        options: ["Para comprar ropa de verano", "Porque necesitan comprar algunas cosas como comida", "Para trabajar allí como cajeras", "Para encontrarse con un cantante de guitarra"],
        optionsHy: ["Ամառային հագուստ գնելու համար", "Որովհետև պետք է որոշ բաներ գնեն, օրինակ՝ սնունդ", "Այնտեղ որպես գանձապահ աշխատելու համար", "Կիթառով երգչի հետ հանդիպելու համար"],
        correctAnswerIdx: 1,
        explanationEs: "El texto dice: '...vamos al supermercado porque necesitamos comprar algunas cosas: pan, leche...'",
        explanationHy: "Տեքստում ասվում է. «...գնում ենք սուպերմարկետ, որովհետև պետք է մի քանի բան գնել՝ հաց, կաթ...»"
      },
      {
        id: 2,
        questionEs: "¿Qué decide comprar el narrador en la tienda de ropa?",
        questionHy: "Ի՞նչ է որոշում գնել պատմողը հագուստի խանութում։",
        options: ["Una chaqueta verde muy cara", "Unos vaqueros azules elegantes", "Una camiseta blanca barata", "Todas las opciones"],
        optionsHy: ["Շատ թանկ կանաչ բաճկոն", "Նրբագեղ կապույտ ջինսեր", "Էժան սպիտակ շապիկ", "Բոլոր տարբերակները"],
        correctAnswerIdx: 2,
        explanationEs: "El texto dice: 'La camiseta es barata... Me pruebo la camiseta y me queda bien, así que la compro.'",
        explanationHy: "Տեքստում ասվում է. «Շապիկը էժան է... Փորձում եմ շապիկը, և այն ինձ լավ է լինում, այդ պատճառով գնում եմ այն։»"
      },
      {
        id: 3,
        questionEs: "¿A quién ven en la plaza y qué hace?",
        questionHy: "Ու՞մ են տեսնում հրապարակում և ի՞նչ է նա անում։",
        options: ["A un pintor de acuarelas", "A un cantante que toca la guitarra", "A una de sus profesoras", "A un camarero que sirve café"],
        optionsHy: ["Ջրաներկով նկարող նկարչի", "Մի երգչի, որը կիթառ է նվագում", "Իրենց ուսուցիչներից մեկին", "Սուրճ մատուցող մատուցողի"],
        correctAnswerIdx: 1,
        explanationEs: "Se menciona en el texto: 'En una plaza vemos a un cantante que toca la guitarra.'",
        explanationHy: "Տեքստում հիշատակվում է. «Մի հրապարակում տեսնում ենք մի երգչի, որը կիթառ է նվագում։»"
      },
      {
        id: 4,
        questionEs: "¿Qué piden en la cafetería?",
        questionHy: "Ի՞նչ են նրանք պատվիրում սրճարանում։",
        options: ["Helado y pastel de chocolate", "Té verde y batido de fruta", "Un café solo y un zumo de naranja", "Agua mineral para las dos"],
        optionsHy: ["Պաղպաղակ և շոկոլադե տորթ", "Կանաչ թեյ և մրգային կոկտեյլ", "Սև սուրճ և նարնջի հյութ", "Հանքային ջուր երկուսի համար էլ"],
        correctAnswerIdx: 2,
        explanationEs: "En el texto dice: 'Yo tomo un café solo y mi amiga toma un zumo de naranja.'",
        explanationHy: "Տեքստում ասվում է. «Ես խմում եմ սև սուրճ, իսկ ընկերուհիս՝ նարնջի հյութ։»"
      },
      {
        id: 5,
        questionEs: "¿Cómo regresan a casa al final del día?",
        questionHy: "Ինչպե՞ս են նրանք վերադառնում տուն օրվա վերջում։",
        options: ["A pie por el centro", "En un taxi rápido", "En autobús", "En la estación de metro"],
        optionsHy: ["Ոտքով՝ կենտրոնով", "Արագ տաքսիով", "Ավտոբուսով", "Մետրոյի կայարանով"],
        correctAnswerIdx: 2,
        explanationEs: "Dice al final: 'Al final volvemos a casa en autobús.'",
        explanationHy: "Վերջում ասվում է. «Վերջում վերադառնում ենք տուն ավտոբուսով։»"
      }
    ]
  }
];
