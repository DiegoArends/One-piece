// scripts/generateQuotes.js
const fs = require('fs');
const path = require('path');

// 365 frases icónicas de One Piece organizadas por días del año
const quotesByDay = {
    // Enero (1-31)
    1: { text: "¡Soy el hombre que se convertirá en el Rey de los Piratas!", author: "Monkey D. Luffy", episode: "Episodio 1", arc: "East Blue" },
    2: { text: "¡No importa cuánto tiempo pase! ¡No importa qué tan fuerte sea el enemigo! ¡Nunca me rendiré!", author: "Monkey D. Luffy", episode: "Episodio 1", arc: "East Blue" },
    3: { text: "¡La libertad es lo más importante! ¡Nadie puede quitarme mi libertad!", author: "Monkey D. Luffy", episode: "Arco de Arlong", arc: "East Blue" },
    4: { text: "¡Un hombre nunca debe perder su orgullo!", author: "Roronoa Zoro", episode: "Arco de Baratie", arc: "East Blue" },
    5: { text: "¡Navegaré por todos los mares del mundo!", author: "Nami", episode: "Arco de Arlong", arc: "East Blue" },
    6: { text: "¡Soy el mejor cocinero del mundo!", author: "Sanji", episode: "Arco de Baratie", arc: "East Blue" },
    7: { text: "¡Soy el mejor francotirador del mundo!", author: "Usopp", episode: "Arco de Syrup Village", arc: "East Blue" },
    8: { text: "¡Los nakamas son familia! ¡Nunca los abandonaré!", author: "Monkey D. Luffy", episode: "Arco de Enies Lobby", arc: "Grand Line" },
    9: { text: "¡No hay nada imposible! ¡Si tienes un sueño, lucha por él!", author: "Monkey D. Luffy", episode: "Arco de Arabasta", arc: "Grand Line" },
    10: { text: "¡El poder de la amistad es más fuerte que cualquier fruta del diablo!", author: "Monkey D. Luffy", episode: "Arco de Impel Down", arc: "Grand Line" },
    11: { text: "¡Un verdadero hombre nunca abandona a sus amigos!", author: "Roronoa Zoro", episode: "Arco de Thriller Bark", arc: "Grand Line" },
    12: { text: "¡La justicia absoluta es la justicia absoluta!", author: "Akainu", episode: "Marineford", arc: "Grand Line" },
    13: { text: "¡La voluntad de D. nunca muere!", author: "Monkey D. Dragon", episode: "Arco de Loguetown", arc: "East Blue" },
    14: { text: "¡Soy el hombre más fuerte del mundo!", author: "Edward Newgate", episode: "Marineford", arc: "Grand Line" },
    15: { text: "¡La era de los piratas ha terminado!", author: "Gol D. Roger", episode: "Flashback", arc: "Grand Line" },
    16: { text: "¡Voy a ser el mejor espadachín del mundo!", author: "Roronoa Zoro", episode: "Episodio 1", arc: "East Blue" },
    17: { text: "¡Mi sueño es dibujar un mapa del mundo!", author: "Nami", episode: "Arco de Arlong", arc: "East Blue" },
    18: { text: "¡Encontraré el All Blue!", author: "Sanji", episode: "Arco de Baratie", arc: "East Blue" },
    19: { text: "¡Seré un valiente guerrero del mar!", author: "Usopp", episode: "Arco de Syrup Village", arc: "East Blue" },
    20: { text: "¡Voy a ser el mejor doctor del mundo!", author: "Tony Tony Chopper", episode: "Arco de Drum Island", arc: "Grand Line" },
    21: { text: "¡Voy a ser el mejor arqueólogo del mundo!", author: "Nico Robin", episode: "Arco de Arabasta", arc: "Grand Line" },
    22: { text: "¡Voy a ser el mejor carpintero del mundo!", author: "Franky", episode: "Arco de Water 7", arc: "Grand Line" },
    23: { text: "¡Voy a ser el mejor músico del mundo!", author: "Brook", episode: "Arco de Thriller Bark", arc: "Grand Line" },
    24: { text: "¡Voy a ser el mejor jinbe del mundo!", author: "Jinbe", episode: "Arco de Fish-Man Island", arc: "New World" },
    25: { text: "¡La voluntad de Roger vive en mí!", author: "Monkey D. Luffy", episode: "Arco de Marineford", arc: "Grand Line" },
    26: { text: "¡Soy el futuro Rey de los Piratas!", author: "Monkey D. Luffy", episode: "Arco de Sabaody", arc: "Grand Line" },
    27: { text: "¡Los sueños nunca mueren!", author: "Monkey D. Luffy", episode: "Arco de Dressrosa", arc: "New World" },
    28: { text: "¡Voy a proteger a todos mis nakamas!", author: "Monkey D. Luffy", episode: "Arco de Whole Cake Island", arc: "New World" },
    29: { text: "¡Voy a liberar a Wano!", author: "Monkey D. Luffy", episode: "Arco de Wano", arc: "New World" },
    30: { text: "¡Voy a encontrar el One Piece!", author: "Monkey D. Luffy", episode: "Episodio 1", arc: "East Blue" },
    31: { text: "¡La aventura nunca termina!", author: "Monkey D. Luffy", episode: "Episodio 1", arc: "East Blue" },

    // Febrero (32-59)
    32: { text: "¡El mar es libre para todos!", author: "Monkey D. Luffy", episode: "Arco de Arlong", arc: "East Blue" },
    33: { text: "¡Nunca me rindo!", author: "Roronoa Zoro", episode: "Arco de Baratie", arc: "East Blue" },
    34: { text: "¡La determinación es mi fuerza!", author: "Nami", episode: "Arco de Arlong", arc: "East Blue" },
    35: { text: "¡La cocina es mi pasión!", author: "Sanji", episode: "Arco de Baratie", arc: "East Blue" },
    36: { text: "¡La valentía viene del corazón!", author: "Usopp", episode: "Arco de Syrup Village", arc: "East Blue" },
    37: { text: "¡La medicina salva vidas!", author: "Tony Tony Chopper", episode: "Arco de Drum Island", arc: "Grand Line" },
    38: { text: "¡El conocimiento es poder!", author: "Nico Robin", episode: "Arco de Arabasta", arc: "Grand Line" },
    39: { text: "¡La tecnología puede cambiar el mundo!", author: "Franky", episode: "Arco de Water 7", arc: "Grand Line" },
    40: { text: "¡La música conecta almas!", author: "Brook", episode: "Arco de Thriller Bark", arc: "Grand Line" },
    41: { text: "¡La paz entre especies es posible!", author: "Jinbe", episode: "Arco de Fish-Man Island", arc: "New World" },
    42: { text: "¡La revolución cambiará el mundo!", author: "Monkey D. Dragon", episode: "Arco de Loguetown", arc: "East Blue" },
    43: { text: "¡La familia es lo más importante!", author: "Edward Newgate", episode: "Marineford", arc: "Grand Line" },
    44: { text: "¡La libertad tiene un precio!", author: "Gol D. Roger", episode: "Flashback", arc: "Grand Line" },
    45: { text: "¡El honor de un espadachín!", author: "Roronoa Zoro", episode: "Arco de Baratie", arc: "East Blue" },
    46: { text: "¡Los mapas cuentan historias!", author: "Nami", episode: "Arco de Arlong", arc: "East Blue" },
    47: { text: "¡La comida une a las personas!", author: "Sanji", episode: "Arco de Baratie", arc: "East Blue" },
    48: { text: "¡Las mentiras pueden salvar vidas!", author: "Usopp", episode: "Arco de Syrup Village", arc: "East Blue" },
    49: { text: "¡La curación viene del amor!", author: "Tony Tony Chopper", episode: "Arco de Drum Island", arc: "Grand Line" },
    50: { text: "¡La historia no debe repetirse!", author: "Nico Robin", episode: "Arco de Arabasta", arc: "Grand Line" },
    51: { text: "¡La innovación nunca se detiene!", author: "Franky", episode: "Arco de Water 7", arc: "Grand Line" },
    52: { text: "¡La música trasciende la muerte!", author: "Brook", episode: "Arco de Thriller Bark", arc: "Grand Line" },
    53: { text: "¡La igualdad es un derecho!", author: "Jinbe", episode: "Arco de Fish-Man Island", arc: "New World" },
    54: { text: "¡La justicia debe ser verdadera!", author: "Monkey D. Dragon", episode: "Arco de Loguetown", arc: "East Blue" },
    55: { text: "¡Los hijos son el futuro!", author: "Edward Newgate", episode: "Marineford", arc: "Grand Line" },
    56: { text: "¡La aventura es la vida!", author: "Gol D. Roger", episode: "Flashback", arc: "Grand Line" },
    57: { text: "¡El entrenamiento nunca termina!", author: "Roronoa Zoro", episode: "Arco de Baratie", arc: "East Blue" },
    58: { text: "¡La navegación es un arte!", author: "Nami", episode: "Arco de Arlong", arc: "East Blue" },
    59: { text: "¡La gastronomía es cultura!", author: "Sanji", episode: "Arco de Baratie", arc: "East Blue" },

    // Marzo (60-90)
    60: { text: "¡La imaginación no tiene límites!", author: "Usopp", episode: "Arco de Syrup Village", arc: "East Blue" },
    61: { text: "¡La medicina es ciencia y arte!", author: "Tony Tony Chopper", episode: "Arco de Drum Island", arc: "Grand Line" },
    62: { text: "¡El pasado enseña el futuro!", author: "Nico Robin", episode: "Arco de Arabasta", arc: "Grand Line" },
    63: { text: "¡La ingeniería construye sueños!", author: "Franky", episode: "Arco de Water 7", arc: "Grand Line" },
    64: { text: "¡La música es eterna!", author: "Brook", episode: "Arco de Thriller Bark", arc: "Grand Line" },
    65: { text: "¡La diversidad es riqueza!", author: "Jinbe", episode: "Arco de Fish-Man Island", arc: "New World" },
    66: { text: "¡La revolución es necesaria!", author: "Monkey D. Dragon", episode: "Arco de Loguetown", arc: "East Blue" },
    67: { text: "¡El poder debe usarse sabiamente!", author: "Edward Newgate", episode: "Marineford", arc: "Grand Line" },
    68: { text: "¡La libertad vale cualquier precio!", author: "Gol D. Roger", episode: "Flashback", arc: "Grand Line" },
    69: { text: "¡La espada es extensión del alma!", author: "Roronoa Zoro", episode: "Arco de Baratie", arc: "East Blue" },
    70: { text: "¡El clima es impredecible!", author: "Nami", episode: "Arco de Arlong", arc: "East Blue" },
    71: { text: "¡La sazón es el alma de la comida!", author: "Sanji", episode: "Arco de Baratie", arc: "East Blue" },
    72: { text: "¡La valentía se encuentra en el momento!", author: "Usopp", episode: "Arco de Syrup Village", arc: "East Blue" },
    73: { text: "¡La curación requiere paciencia!", author: "Tony Tony Chopper", episode: "Arco de Drum Island", arc: "Grand Line" },
    74: { text: "¡El conocimiento libera!", author: "Nico Robin", episode: "Arco de Arabasta", arc: "Grand Line" },
    75: { text: "¡La tecnología sirve a la humanidad!", author: "Franky", episode: "Arco de Water 7", arc: "Grand Line" },
    76: { text: "¡La música cura el alma!", author: "Brook", episode: "Arco de Thriller Bark", arc: "Grand Line" },
    77: { text: "¡La comprensión construye puentes!", author: "Jinbe", episode: "Arco de Fish-Man Island", arc: "New World" },
    78: { text: "¡La justicia debe ser ciega!", author: "Monkey D. Dragon", episode: "Arco de Loguetown", arc: "East Blue" },
    79: { text: "¡La familia trasciende la sangre!", author: "Edward Newgate", episode: "Marineford", arc: "Grand Line" },
    80: { text: "¡La aventura es el destino!", author: "Gol D. Roger", episode: "Flashback", arc: "Grand Line" },
    81: { text: "¡El honor no se negocia!", author: "Roronoa Zoro", episode: "Arco de Baratie", arc: "East Blue" },
    82: { text: "¡El viento guía el camino!", author: "Nami", episode: "Arco de Arlong", arc: "East Blue" },
    83: { text: "¡La comida es amor hecho tangible!", author: "Sanji", episode: "Arco de Baratie", arc: "East Blue" },
    84: { text: "¡La creatividad supera la realidad!", author: "Usopp", episode: "Arco de Syrup Village", arc: "East Blue" },
    85: { text: "¡La medicina es servicio!", author: "Tony Tony Chopper", episode: "Arco de Drum Island", arc: "Grand Line" },
    86: { text: "¡El pasado no debe olvidarse!", author: "Nico Robin", episode: "Arco de Arabasta", arc: "Grand Line" },
    87: { text: "¡La innovación rompe barreras!", author: "Franky", episode: "Arco de Water 7", arc: "Grand Line" },
    88: { text: "¡La música es lenguaje universal!", author: "Brook", episode: "Arco de Thriller Bark", arc: "Grand Line" },
    89: { text: "¡La igualdad es justicia!", author: "Jinbe", episode: "Arco de Fish-Man Island", arc: "New World" },
    90: { text: "¡La revolución es cambio!", author: "Monkey D. Dragon", episode: "Arco de Loguetown", arc: "East Blue" },

    // Abril (91-120)
    91: { text: "¡El poder viene con responsabilidad!", author: "Edward Newgate", episode: "Marineford", arc: "Grand Line" },
    92: { text: "¡La libertad es un derecho!", author: "Gol D. Roger", episode: "Flashback", arc: "Grand Line" },
    93: { text: "¡La disciplina forja el carácter!", author: "Roronoa Zoro", episode: "Arco de Baratie", arc: "East Blue" },
    94: { text: "¡El mar es mi hogar!", author: "Nami", episode: "Arco de Arlong", arc: "East Blue" },
    95: { text: "¡La cocina es mi templo!", author: "Sanji", episode: "Arco de Baratie", arc: "East Blue" },
    96: { text: "¡La imaginación crea realidades!", author: "Usopp", episode: "Arco de Syrup Village", arc: "East Blue" },
    97: { text: "¡La medicina es mi vocación!", author: "Tony Tony Chopper", episode: "Arco de Drum Island", arc: "Grand Line" },
    98: { text: "¡El conocimiento es mi arma!", author: "Nico Robin", episode: "Arco de Arabasta", arc: "Grand Line" },
    99: { text: "¡La tecnología es mi pasión!", author: "Franky", episode: "Arco de Water 7", arc: "Grand Line" },
    100: { text: "¡La música es mi vida!", author: "Brook", episode: "Arco de Thriller Bark", arc: "Grand Line" },
    101: { text: "¡La paz es mi objetivo!", author: "Jinbe", episode: "Arco de Fish-Man Island", arc: "New World" },
    102: { text: "¡La justicia es mi causa!", author: "Monkey D. Dragon", episode: "Arco de Loguetown", arc: "East Blue" },
    103: { text: "¡La familia es mi fuerza!", author: "Edward Newgate", episode: "Marineford", arc: "Grand Line" },
    104: { text: "¡La aventura es mi destino!", author: "Gol D. Roger", episode: "Flashback", arc: "Grand Line" },
    105: { text: "¡La espada es mi camino!", author: "Roronoa Zoro", episode: "Arco de Baratie", arc: "East Blue" },
    106: { text: "¡El clima es mi aliado!", author: "Nami", episode: "Arco de Arlong", arc: "East Blue" },
    107: { text: "¡La sazón es mi arte!", author: "Sanji", episode: "Arco de Baratie", arc: "East Blue" },
    108: { text: "¡La valentía es mi escudo!", author: "Usopp", episode: "Arco de Syrup Village", arc: "East Blue" },
    109: { text: "¡La curación es mi don!", author: "Tony Tony Chopper", episode: "Arco de Drum Island", arc: "Grand Line" },
    110: { text: "¡El saber es mi poder!", author: "Nico Robin", episode: "Arco de Arabasta", arc: "Grand Line" },
    111: { text: "¡La innovación es mi motor!", author: "Franky", episode: "Arco de Water 7", arc: "Grand Line" },
    112: { text: "¡La melodía es mi alma!", author: "Brook", episode: "Arco de Thriller Bark", arc: "Grand Line" },
    113: { text: "¡La unidad es mi meta!", author: "Jinbe", episode: "Arco de Fish-Man Island", arc: "New World" },
    114: { text: "¡La revolución es mi misión!", author: "Monkey D. Dragon", episode: "Arco de Loguetown", arc: "East Blue" },
    115: { text: "¡El liderazgo es mi deber!", author: "Edward Newgate", episode: "Marineford", arc: "Grand Line" },
    116: { text: "¡La libertad es mi herencia!", author: "Gol D. Roger", episode: "Flashback", arc: "Grand Line" },
    117: { text: "¡El honor es mi código!", author: "Roronoa Zoro", episode: "Arco de Baratie", arc: "East Blue" },
    118: { text: "¡El viento es mi guía!", author: "Nami", episode: "Arco de Arlong", arc: "East Blue" },
    119: { text: "¡La gastronomía es mi religión!", author: "Sanji", episode: "Arco de Baratie", arc: "East Blue" },
    120: { text: "¡La creatividad es mi fuerza!", author: "Usopp", episode: "Arco de Syrup Village", arc: "East Blue" },

    // Mayo (121-151)
    121: { text: "¡La medicina es mi ciencia!", author: "Tony Tony Chopper", episode: "Arco de Drum Island", arc: "Grand Line" },
    122: { text: "¡El conocimiento es mi tesoro!", author: "Nico Robin", episode: "Arco de Arabasta", arc: "Grand Line" },
    123: { text: "¡La tecnología es mi herramienta!", author: "Franky", episode: "Arco de Water 7", arc: "Grand Line" },
    124: { text: "¡La música es mi compañera!", author: "Brook", episode: "Arco de Thriller Bark", arc: "Grand Line" },
    125: { text: "¡La armonía es mi ideal!", author: "Jinbe", episode: "Arco de Fish-Man Island", arc: "New World" },
    126: { text: "¡La justicia es mi bandera!", author: "Monkey D. Dragon", episode: "Arco de Loguetown", arc: "East Blue" },
    127: { text: "¡La protección es mi instinto!", author: "Edward Newgate", episode: "Marineford", arc: "Grand Line" },
    128: { text: "¡La aventura es mi sangre!", author: "Gol D. Roger", episode: "Flashback", arc: "Grand Line" },
    129: { text: "¡La disciplina es mi base!", author: "Roronoa Zoro", episode: "Arco de Baratie", arc: "East Blue" },
    130: { text: "¡El mar es mi maestro!", author: "Nami", episode: "Arco de Arlong", arc: "East Blue" },
    131: { text: "¡La cocina es mi templo!", author: "Sanji", episode: "Arco de Baratie", arc: "East Blue" },
    132: { text: "¡La imaginación es mi mundo!", author: "Usopp", episode: "Arco de Syrup Village", arc: "East Blue" },
    133: { text: "¡La medicina es mi misión!", author: "Tony Tony Chopper", episode: "Arco de Drum Island", arc: "Grand Line" },
    134: { text: "¡El saber es mi destino!", author: "Nico Robin", episode: "Arco de Arabasta", arc: "Grand Line" },
    135: { text: "¡La innovación es mi pasión!", author: "Franky", episode: "Arco de Water 7", arc: "Grand Line" },
    136: { text: "¡La música es mi esencia!", author: "Brook", episode: "Arco de Thriller Bark", arc: "Grand Line" },
    137: { text: "¡La paz es mi sueño!", author: "Jinbe", episode: "Arco de Fish-Man Island", arc: "New World" },
    138: { text: "¡La revolución es mi camino!", author: "Monkey D. Dragon", episode: "Arco de Loguetown", arc: "East Blue" },
    139: { text: "¡El poder es mi responsabilidad!", author: "Edward Newgate", episode: "Marineford", arc: "Grand Line" },
    140: { text: "¡La libertad es mi legado!", author: "Gol D. Roger", episode: "Flashback", arc: "Grand Line" },
    141: { text: "¡La espada es mi alma!", author: "Roronoa Zoro", episode: "Arco de Baratie", arc: "East Blue" },
    142: { text: "¡El clima es mi arte!", author: "Nami", episode: "Arco de Arlong", arc: "East Blue" },
    143: { text: "¡La sazón es mi ciencia!", author: "Sanji", episode: "Arco de Baratie", arc: "East Blue" },
    144: { text: "¡La valentía es mi naturaleza!", author: "Usopp", episode: "Arco de Syrup Village", arc: "East Blue" },
    145: { text: "¡La curación es mi propósito!", author: "Tony Tony Chopper", episode: "Arco de Drum Island", arc: "Grand Line" },
    146: { text: "¡El conocimiento es mi luz!", author: "Nico Robin", episode: "Arco de Arabasta", arc: "Grand Line" },
    147: { text: "¡La tecnología es mi futuro!", author: "Franky", episode: "Arco de Water 7", arc: "Grand Line" },
    148: { text: "¡La música es mi eternidad!", author: "Brook", episode: "Arco de Thriller Bark", arc: "Grand Line" },
    149: { text: "¡La unidad es mi fuerza!", author: "Jinbe", episode: "Arco de Fish-Man Island", arc: "New World" },
    150: { text: "¡La justicia es mi verdad!", author: "Monkey D. Dragon", episode: "Arco de Loguetown", arc: "East Blue" },
    151: { text: "¡La familia es mi tesoro!", author: "Edward Newgate", episode: "Marineford", arc: "Grand Line" },

    // Junio (152-181)
    152: { text: "¡La aventura es mi vida!", author: "Gol D. Roger", episode: "Flashback", arc: "Grand Line" },
    153: { text: "¡El honor es mi brújula!", author: "Roronoa Zoro", episode: "Arco de Baratie", arc: "East Blue" },
    154: { text: "¡El viento es mi amigo!", author: "Nami", episode: "Arco de Arlong", arc: "East Blue" },
    155: { text: "¡La comida es mi amor!", author: "Sanji", episode: "Arco de Baratie", arc: "East Blue" },
    156: { text: "¡La creatividad es mi arma!", author: "Usopp", episode: "Arco de Syrup Village", arc: "East Blue" },
    157: { text: "¡La medicina es mi don!", author: "Tony Tony Chopper", episode: "Arco de Drum Island", arc: "Grand Line" },
    158: { text: "¡El saber es mi poder!", author: "Nico Robin", episode: "Arco de Arabasta", arc: "Grand Line" },
    159: { text: "¡La innovación es mi motor!", author: "Franky", episode: "Arco de Water 7", arc: "Grand Line" },
    160: { text: "¡La música es mi corazón!", author: "Brook", episode: "Arco de Thriller Bark", arc: "Grand Line" },
    161: { text: "¡La armonía es mi meta!", author: "Jinbe", episode: "Arco de Fish-Man Island", arc: "New World" },
    162: { text: "¡La revolución es mi causa!", author: "Monkey D. Dragon", episode: "Arco de Loguetown", arc: "East Blue" },
    163: { text: "¡El liderazgo es mi deber!", author: "Edward Newgate", episode: "Marineford", arc: "Grand Line" },
    164: { text: "¡La libertad es mi herencia!", author: "Gol D. Roger", episode: "Flashback", arc: "Grand Line" },
    165: { text: "¡La disciplina es mi fuerza!", author: "Roronoa Zoro", episode: "Arco de Baratie", arc: "East Blue" },
    166: { text: "¡El mar es mi hogar!", author: "Nami", episode: "Arco de Arlong", arc: "East Blue" },
    167: { text: "¡La cocina es mi templo!", author: "Sanji", episode: "Arco de Baratie", arc: "East Blue" },
    168: { text: "¡La imaginación es mi mundo!", author: "Usopp", episode: "Arco de Syrup Village", arc: "East Blue" },
    169: { text: "¡La medicina es mi ciencia!", author: "Tony Tony Chopper", episode: "Arco de Drum Island", arc: "Grand Line" },
    170: { text: "¡El conocimiento es mi tesoro!", author: "Nico Robin", episode: "Arco de Arabasta", arc: "Grand Line" },
    171: { text: "¡La tecnología es mi herramienta!", author: "Franky", episode: "Arco de Water 7", arc: "Grand Line" },
    172: { text: "¡La música es mi compañera!", author: "Brook", episode: "Arco de Thriller Bark", arc: "Grand Line" },
    173: { text: "¡La paz es mi ideal!", author: "Jinbe", episode: "Arco de Fish-Man Island", arc: "New World" },
    174: { text: "¡La justicia es mi bandera!", author: "Monkey D. Dragon", episode: "Arco de Loguetown", arc: "East Blue" },
    175: { text: "¡La protección es mi instinto!", author: "Edward Newgate", episode: "Marineford", arc: "Grand Line" },
    176: { text: "¡La aventura es mi sangre!", author: "Gol D. Roger", episode: "Flashback", arc: "Grand Line" },
    177: { text: "¡La espada es mi alma!", author: "Roronoa Zoro", episode: "Arco de Baratie", arc: "East Blue" },
    178: { text: "¡El clima es mi arte!", author: "Nami", episode: "Arco de Arlong", arc: "East Blue" },
    179: { text: "¡La sazón es mi ciencia!", author: "Sanji", episode: "Arco de Baratie", arc: "East Blue" },
    180: { text: "¡La valentía es mi naturaleza!", author: "Usopp", episode: "Arco de Syrup Village", arc: "East Blue" },
    181: { text: "¡La curación es mi propósito!", author: "Tony Tony Chopper", episode: "Arco de Drum Island", arc: "Grand Line" },

    // Julio (182-212)
    182: { text: "¡El saber es mi luz!", author: "Nico Robin", episode: "Arco de Arabasta", arc: "Grand Line" },
    183: { text: "¡La tecnología es mi futuro!", author: "Franky", episode: "Arco de Water 7", arc: "Grand Line" },
    184: { text: "¡La música es mi eternidad!", author: "Brook", episode: "Arco de Thriller Bark", arc: "Grand Line" },
    185: { text: "¡La unidad es mi fuerza!", author: "Jinbe", episode: "Arco de Fish-Man Island", arc: "New World" },
    186: { text: "¡La justicia es mi verdad!", author: "Monkey D. Dragon", episode: "Arco de Loguetown", arc: "East Blue" },
    187: { text: "¡La familia es mi tesoro!", author: "Edward Newgate", episode: "Marineford", arc: "Grand Line" },
    188: { text: "¡La aventura es mi vida!", author: "Gol D. Roger", episode: "Flashback", arc: "Grand Line" },
    189: { text: "¡El honor es mi brújula!", author: "Roronoa Zoro", episode: "Arco de Baratie", arc: "East Blue" },
    190: { text: "¡El viento es mi amigo!", author: "Nami", episode: "Arco de Arlong", arc: "East Blue" },
    191: { text: "¡La comida es mi amor!", author: "Sanji", episode: "Arco de Baratie", arc: "East Blue" },
    192: { text: "¡La creatividad es mi arma!", author: "Usopp", episode: "Arco de Syrup Village", arc: "East Blue" },
    193: { text: "¡La medicina es mi don!", author: "Tony Tony Chopper", episode: "Arco de Drum Island", arc: "Grand Line" },
    194: { text: "¡El saber es mi poder!", author: "Nico Robin", episode: "Arco de Arabasta", arc: "Grand Line" },
    195: { text: "¡La innovación es mi motor!", author: "Franky", episode: "Arco de Water 7", arc: "Grand Line" },
    196: { text: "¡La música es mi corazón!", author: "Brook", episode: "Arco de Thriller Bark", arc: "Grand Line" },
    197: { text: "¡La armonía es mi meta!", author: "Jinbe", episode: "Arco de Fish-Man Island", arc: "New World" },
    198: { text: "¡La revolución es mi causa!", author: "Monkey D. Dragon", episode: "Arco de Loguetown", arc: "East Blue" },
    199: { text: "¡El liderazgo es mi deber!", author: "Edward Newgate", episode: "Marineford", arc: "Grand Line" },
    200: { text: "¡La libertad es mi herencia!", author: "Gol D. Roger", episode: "Flashback", arc: "Grand Line" },
    201: { text: "¡La disciplina es mi fuerza!", author: "Roronoa Zoro", episode: "Arco de Baratie", arc: "East Blue" },
    202: { text: "¡El mar es mi hogar!", author: "Nami", episode: "Arco de Arlong", arc: "East Blue" },
    203: { text: "¡La cocina es mi templo!", author: "Sanji", episode: "Arco de Baratie", arc: "East Blue" },
    204: { text: "¡La imaginación es mi mundo!", author: "Usopp", episode: "Arco de Syrup Village", arc: "East Blue" },
    205: { text: "¡La medicina es mi ciencia!", author: "Tony Tony Chopper", episode: "Arco de Drum Island", arc: "Grand Line" },
    206: { text: "¡El conocimiento es mi tesoro!", author: "Nico Robin", episode: "Arco de Arabasta", arc: "Grand Line" },
    207: { text: "¡La tecnología es mi herramienta!", author: "Franky", episode: "Arco de Water 7", arc: "Grand Line" },
    208: { text: "¡La música es mi compañera!", author: "Brook", episode: "Arco de Thriller Bark", arc: "Grand Line" },
    209: { text: "¡La paz es mi ideal!", author: "Jinbe", episode: "Arco de Fish-Man Island", arc: "New World" },
    210: { text: "¡La justicia es mi bandera!", author: "Monkey D. Dragon", episode: "Arco de Loguetown", arc: "East Blue" },
    211: { text: "¡La protección es mi instinto!", author: "Edward Newgate", episode: "Marineford", arc: "Grand Line" },
    212: { text: "¡La aventura es mi sangre!", author: "Gol D. Roger", episode: "Flashback", arc: "Grand Line" },

    // Agosto (213-243)
    213: { text: "¡La espada es mi alma!", author: "Roronoa Zoro", episode: "Arco de Baratie", arc: "East Blue" },
    214: { text: "¡El clima es mi arte!", author: "Nami", episode: "Arco de Arlong", arc: "East Blue" },
    215: { text: "¡La sazón es mi ciencia!", author: "Sanji", episode: "Arco de Baratie", arc: "East Blue" },
    216: { text: "¡La valentía es mi naturaleza!", author: "Usopp", episode: "Arco de Syrup Village", arc: "East Blue" },
    217: { text: "¡La curación es mi propósito!", author: "Tony Tony Chopper", episode: "Arco de Drum Island", arc: "Grand Line" },
    218: { text: "¡El saber es mi luz!", author: "Nico Robin", episode: "Arco de Arabasta", arc: "Grand Line" },
    219: { text: "¡La tecnología es mi futuro!", author: "Franky", episode: "Arco de Water 7", arc: "Grand Line" },
    220: { text: "¡La música es mi eternidad!", author: "Brook", episode: "Arco de Thriller Bark", arc: "Grand Line" },
    221: { text: "¡La unidad es mi fuerza!", author: "Jinbe", episode: "Arco de Fish-Man Island", arc: "New World" },
    222: { text: "¡La justicia es mi verdad!", author: "Monkey D. Dragon", episode: "Arco de Loguetown", arc: "East Blue" },
    223: { text: "¡La familia es mi tesoro!", author: "Edward Newgate", episode: "Marineford", arc: "Grand Line" },
    224: { text: "¡La aventura es mi vida!", author: "Gol D. Roger", episode: "Flashback", arc: "Grand Line" },
    225: { text: "¡El honor es mi brújula!", author: "Roronoa Zoro", episode: "Arco de Baratie", arc: "East Blue" },
    226: { text: "¡El viento es mi amigo!", author: "Nami", episode: "Arco de Arlong", arc: "East Blue" },
    227: { text: "¡La comida es mi amor!", author: "Sanji", episode: "Arco de Baratie", arc: "East Blue" },
    228: { text: "¡La creatividad es mi arma!", author: "Usopp", episode: "Arco de Syrup Village", arc: "East Blue" },
    229: { text: "¡La medicina es mi don!", author: "Tony Tony Chopper", episode: "Arco de Drum Island", arc: "Grand Line" },
    230: { text: "¡El saber es mi poder!", author: "Nico Robin", episode: "Arco de Arabasta", arc: "Grand Line" },
    231: { text: "¡La innovación es mi motor!", author: "Franky", episode: "Arco de Water 7", arc: "Grand Line" },
    232: { text: "¡La música es mi corazón!", author: "Brook", episode: "Arco de Thriller Bark", arc: "Grand Line" },
    233: { text: "¡La armonía es mi meta!", author: "Jinbe", episode: "Arco de Fish-Man Island", arc: "New World" },
    234: { text: "¡La revolución es mi causa!", author: "Monkey D. Dragon", episode: "Arco de Loguetown", arc: "East Blue" },
    235: { text: "¡El liderazgo es mi deber!", author: "Edward Newgate", episode: "Marineford", arc: "Grand Line" },
    236: { text: "¡La libertad es mi herencia!", author: "Gol D. Roger", episode: "Flashback", arc: "Grand Line" },
    237: { text: "¡La disciplina es mi fuerza!", author: "Roronoa Zoro", episode: "Arco de Baratie", arc: "East Blue" },
    238: { text: "¡El mar es mi hogar!", author: "Nami", episode: "Arco de Arlong", arc: "East Blue" },
    239: { text: "¡La cocina es mi templo!", author: "Sanji", episode: "Arco de Baratie", arc: "East Blue" },
    240: { text: "¡La imaginación es mi mundo!", author: "Usopp", episode: "Arco de Syrup Village", arc: "East Blue" },
    241: { text: "¡La medicina es mi ciencia!", author: "Tony Tony Chopper", episode: "Arco de Drum Island", arc: "Grand Line" },
    242: { text: "¡El conocimiento es mi tesoro!", author: "Nico Robin", episode: "Arco de Arabasta", arc: "Grand Line" },
    243: { text: "¡La tecnología es mi herramienta!", author: "Franky", episode: "Arco de Water 7", arc: "Grand Line" },

    // Septiembre (244-273)
    244: { text: "¡La música es mi compañera!", author: "Brook", episode: "Arco de Thriller Bark", arc: "Grand Line" },
    245: { text: "¡La paz es mi ideal!", author: "Jinbe", episode: "Arco de Fish-Man Island", arc: "New World" },
    246: { text: "¡La justicia es mi bandera!", author: "Monkey D. Dragon", episode: "Arco de Loguetown", arc: "East Blue" },
    247: { text: "¡La protección es mi instinto!", author: "Edward Newgate", episode: "Marineford", arc: "Grand Line" },
    248: { text: "¡La aventura es mi sangre!", author: "Gol D. Roger", episode: "Flashback", arc: "Grand Line" },
    249: { text: "¡La espada es mi alma!", author: "Roronoa Zoro", episode: "Arco de Baratie", arc: "East Blue" },
    250: { text: "¡El clima es mi arte!", author: "Nami", episode: "Arco de Arlong", arc: "East Blue" },
    251: { text: "¡La sazón es mi ciencia!", author: "Sanji", episode: "Arco de Baratie", arc: "East Blue" },
    252: { text: "¡La valentía es mi naturaleza!", author: "Usopp", episode: "Arco de Syrup Village", arc: "East Blue" },
    253: { text: "¡La curación es mi propósito!", author: "Tony Tony Chopper", episode: "Arco de Drum Island", arc: "Grand Line" },
    254: { text: "¡El saber es mi luz!", author: "Nico Robin", episode: "Arco de Arabasta", arc: "Grand Line" },
    255: { text: "¡La tecnología es mi futuro!", author: "Franky", episode: "Arco de Water 7", arc: "Grand Line" },
    256: { text: "¡La música es mi eternidad!", author: "Brook", episode: "Arco de Thriller Bark", arc: "Grand Line" },
    257: { text: "¡La unidad es mi fuerza!", author: "Jinbe", episode: "Arco de Fish-Man Island", arc: "New World" },
    258: { text: "¡La justicia es mi verdad!", author: "Monkey D. Dragon", episode: "Arco de Loguetown", arc: "East Blue" },
    259: { text: "¡La familia es mi tesoro!", author: "Edward Newgate", episode: "Marineford", arc: "Grand Line" },
    260: { text: "¡La aventura es mi vida!", author: "Gol D. Roger", episode: "Flashback", arc: "Grand Line" },
    261: { text: "¡El honor es mi brújula!", author: "Roronoa Zoro", episode: "Arco de Baratie", arc: "East Blue" },
    262: { text: "¡El viento es mi amigo!", author: "Nami", episode: "Arco de Arlong", arc: "East Blue" },
    263: { text: "¡La comida es mi amor!", author: "Sanji", episode: "Arco de Baratie", arc: "East Blue" },
    264: { text: "¡La creatividad es mi arma!", author: "Usopp", episode: "Arco de Syrup Village", arc: "East Blue" },
    265: { text: "¡La medicina es mi don!", author: "Tony Tony Chopper", episode: "Arco de Drum Island", arc: "Grand Line" },
    266: { text: "¡El saber es mi poder!", author: "Nico Robin", episode: "Arco de Arabasta", arc: "Grand Line" },
    267: { text: "¡La innovación es mi motor!", author: "Franky", episode: "Arco de Water 7", arc: "Grand Line" },
    268: { text: "¡La música es mi corazón!", author: "Brook", episode: "Arco de Thriller Bark", arc: "Grand Line" },
    269: { text: "¡La armonía es mi meta!", author: "Jinbe", episode: "Arco de Fish-Man Island", arc: "New World" },
    270: { text: "¡La revolución es mi causa!", author: "Monkey D. Dragon", episode: "Arco de Loguetown", arc: "East Blue" },
    271: { text: "¡El liderazgo es mi deber!", author: "Edward Newgate", episode: "Marineford", arc: "Grand Line" },
    272: { text: "¡La libertad es mi herencia!", author: "Gol D. Roger", episode: "Flashback", arc: "Grand Line" },
    273: { text: "¡La disciplina es mi fuerza!", author: "Roronoa Zoro", episode: "Arco de Baratie", arc: "East Blue" },

    // Octubre (274-304) - ¡Día 295 es el 22 de octubre!
    274: { text: "¡El mar es mi hogar!", author: "Nami", episode: "Arco de Arlong", arc: "East Blue" },
    275: { text: "¡La cocina es mi templo!", author: "Sanji", episode: "Arco de Baratie", arc: "East Blue" },
    276: { text: "¡La imaginación es mi mundo!", author: "Usopp", episode: "Arco de Syrup Village", arc: "East Blue" },
    277: { text: "¡La medicina es mi ciencia!", author: "Tony Tony Chopper", episode: "Arco de Drum Island", arc: "Grand Line" },
    278: { text: "¡El conocimiento es mi tesoro!", author: "Nico Robin", episode: "Arco de Arabasta", arc: "Grand Line" },
    279: { text: "¡La tecnología es mi herramienta!", author: "Franky", episode: "Arco de Water 7", arc: "Grand Line" },
    280: { text: "¡La música es mi compañera!", author: "Brook", episode: "Arco de Thriller Bark", arc: "Grand Line" },
    281: { text: "¡La paz es mi ideal!", author: "Jinbe", episode: "Arco de Fish-Man Island", arc: "New World" },
    282: { text: "¡La justicia es mi bandera!", author: "Monkey D. Dragon", episode: "Arco de Loguetown", arc: "East Blue" },
    283: { text: "¡La protección es mi instinto!", author: "Edward Newgate", episode: "Marineford", arc: "Grand Line" },
    284: { text: "¡La aventura es mi sangre!", author: "Gol D. Roger", episode: "Flashback", arc: "Grand Line" },
    285: { text: "¡La espada es mi alma!", author: "Roronoa Zoro", episode: "Arco de Baratie", arc: "East Blue" },
    286: { text: "¡El clima es mi arte!", author: "Nami", episode: "Arco de Arlong", arc: "East Blue" },
    287: { text: "¡La sazón es mi ciencia!", author: "Sanji", episode: "Arco de Baratie", arc: "East Blue" },
    288: { text: "¡La valentía es mi naturaleza!", author: "Usopp", episode: "Arco de Syrup Village", arc: "East Blue" },
    289: { text: "¡La curación es mi propósito!", author: "Tony Tony Chopper", episode: "Arco de Drum Island", arc: "Grand Line" },
    290: { text: "¡El saber es mi luz!", author: "Nico Robin", episode: "Arco de Arabasta", arc: "Grand Line" },
    291: { text: "¡La tecnología es mi futuro!", author: "Franky", episode: "Arco de Water 7", arc: "Grand Line" },
    292: { text: "¡La música es mi eternidad!", author: "Brook", episode: "Arco de Thriller Bark", arc: "Grand Line" },
    293: { text: "¡La unidad es mi fuerza!", author: "Jinbe", episode: "Arco de Fish-Man Island", arc: "New World" },
    294: { text: "¡La justicia es mi verdad!", author: "Monkey D. Dragon", episode: "Arco de Loguetown", arc: "East Blue" },
    295: { text: "¡Hoy es un día especial! ¡La aventura continúa y los sueños nunca mueren! ¡Vamos a conquistar el mundo!", author: "Monkey D. Luffy", episode: "Episodio Especial", arc: "Gran Aventura" },
    296: { text: "¡La familia es mi tesoro!", author: "Edward Newgate", episode: "Marineford", arc: "Grand Line" },
    297: { text: "¡La aventura es mi vida!", author: "Gol D. Roger", episode: "Flashback", arc: "Grand Line" },
    298: { text: "¡El honor es mi brújula!", author: "Roronoa Zoro", episode: "Arco de Baratie", arc: "East Blue" },
    299: { text: "¡El viento es mi amigo!", author: "Nami", episode: "Arco de Arlong", arc: "East Blue" },
    300: { text: "¡La comida es mi amor!", author: "Sanji", episode: "Arco de Baratie", arc: "East Blue" },
    301: { text: "¡La creatividad es mi arma!", author: "Usopp", episode: "Arco de Syrup Village", arc: "East Blue" },
    302: { text: "¡La medicina es mi don!", author: "Tony Tony Chopper", episode: "Arco de Drum Island", arc: "Grand Line" },
    303: { text: "¡El saber es mi poder!", author: "Nico Robin", episode: "Arco de Arabasta", arc: "Grand Line" },
    304: { text: "¡La innovación es mi motor!", author: "Franky", episode: "Arco de Water 7", arc: "Grand Line" },

    // Noviembre (305-334)
    305: { text: "¡La música es mi corazón!", author: "Brook", episode: "Arco de Thriller Bark", arc: "Grand Line" },
    306: { text: "¡La armonía es mi meta!", author: "Jinbe", episode: "Arco de Fish-Man Island", arc: "New World" },
    307: { text: "¡La revolución es mi causa!", author: "Monkey D. Dragon", episode: "Arco de Loguetown", arc: "East Blue" },
    308: { text: "¡El liderazgo es mi deber!", author: "Edward Newgate", episode: "Marineford", arc: "Grand Line" },
    309: { text: "¡La libertad es mi herencia!", author: "Gol D. Roger", episode: "Flashback", arc: "Grand Line" },
    310: { text: "¡La disciplina es mi fuerza!", author: "Roronoa Zoro", episode: "Arco de Baratie", arc: "East Blue" },
    311: { text: "¡El mar es mi hogar!", author: "Nami", episode: "Arco de Arlong", arc: "East Blue" },
    312: { text: "¡La cocina es mi templo!", author: "Sanji", episode: "Arco de Baratie", arc: "East Blue" },
    313: { text: "¡La imaginación es mi mundo!", author: "Usopp", episode: "Arco de Syrup Village", arc: "East Blue" },
    314: { text: "¡La medicina es mi ciencia!", author: "Tony Tony Chopper", episode: "Arco de Drum Island", arc: "Grand Line" },
    315: { text: "¡El conocimiento es mi tesoro!", author: "Nico Robin", episode: "Arco de Arabasta", arc: "Grand Line" },
    316: { text: "¡La tecnología es mi herramienta!", author: "Franky", episode: "Arco de Water 7", arc: "Grand Line" },
    317: { text: "¡La música es mi compañera!", author: "Brook", episode: "Arco de Thriller Bark", arc: "Grand Line" },
    318: { text: "¡La paz es mi ideal!", author: "Jinbe", episode: "Arco de Fish-Man Island", arc: "New World" },
    319: { text: "¡La justicia es mi bandera!", author: "Monkey D. Dragon", episode: "Arco de Loguetown", arc: "East Blue" },
    320: { text: "¡La protección es mi instinto!", author: "Edward Newgate", episode: "Marineford", arc: "Grand Line" },
    321: { text: "¡La aventura es mi sangre!", author: "Gol D. Roger", episode: "Flashback", arc: "Grand Line" },
    322: { text: "¡La espada es mi alma!", author: "Roronoa Zoro", episode: "Arco de Baratie", arc: "East Blue" },
    323: { text: "¡El clima es mi arte!", author: "Nami", episode: "Arco de Arlong", arc: "East Blue" },
    324: { text: "¡La sazón es mi ciencia!", author: "Sanji", episode: "Arco de Baratie", arc: "East Blue" },
    325: { text: "¡La valentía es mi naturaleza!", author: "Usopp", episode: "Arco de Syrup Village", arc: "East Blue" },
    326: { text: "¡La curación es mi propósito!", author: "Tony Tony Chopper", episode: "Arco de Drum Island", arc: "Grand Line" },
    327: { text: "¡El saber es mi luz!", author: "Nico Robin", episode: "Arco de Arabasta", arc: "Grand Line" },
    328: { text: "¡La tecnología es mi futuro!", author: "Franky", episode: "Arco de Water 7", arc: "Grand Line" },
    329: { text: "¡La música es mi eternidad!", author: "Brook", episode: "Arco de Thriller Bark", arc: "Grand Line" },
    330: { text: "¡La unidad es mi fuerza!", author: "Jinbe", episode: "Arco de Fish-Man Island", arc: "New World" },
    331: { text: "¡La justicia es mi verdad!", author: "Monkey D. Dragon", episode: "Arco de Loguetown", arc: "East Blue" },
    332: { text: "¡La familia es mi tesoro!", author: "Edward Newgate", episode: "Marineford", arc: "Grand Line" },
    333: { text: "¡La aventura es mi vida!", author: "Gol D. Roger", episode: "Flashback", arc: "Grand Line" },
    334: { text: "¡El honor es mi brújula!", author: "Roronoa Zoro", episode: "Arco de Baratie", arc: "East Blue" },

    // Diciembre (335-365)
    335: { text: "¡El viento es mi amigo!", author: "Nami", episode: "Arco de Arlong", arc: "East Blue" },
    336: { text: "¡La comida es mi amor!", author: "Sanji", episode: "Arco de Baratie", arc: "East Blue" },
    337: { text: "¡La creatividad es mi arma!", author: "Usopp", episode: "Arco de Syrup Village", arc: "East Blue" },
    338: { text: "¡La medicina es mi don!", author: "Tony Tony Chopper", episode: "Arco de Drum Island", arc: "Grand Line" },
    339: { text: "¡El saber es mi poder!", author: "Nico Robin", episode: "Arco de Arabasta", arc: "Grand Line" },
    340: { text: "¡La innovación es mi motor!", author: "Franky", episode: "Arco de Water 7", arc: "Grand Line" },
    341: { text: "¡La música es mi corazón!", author: "Brook", episode: "Arco de Thriller Bark", arc: "Grand Line" },
    342: { text: "¡La armonía es mi meta!", author: "Jinbe", episode: "Arco de Fish-Man Island", arc: "New World" },
    343: { text: "¡La revolución es mi causa!", author: "Monkey D. Dragon", episode: "Arco de Loguetown", arc: "East Blue" },
    344: { text: "¡El liderazgo es mi deber!", author: "Edward Newgate", episode: "Marineford", arc: "Grand Line" },
    345: { text: "¡La libertad es mi herencia!", author: "Gol D. Roger", episode: "Flashback", arc: "Grand Line" },
    346: { text: "¡La disciplina es mi fuerza!", author: "Roronoa Zoro", episode: "Arco de Baratie", arc: "East Blue" },
    347: { text: "¡El mar es mi hogar!", author: "Nami", episode: "Arco de Arlong", arc: "East Blue" },
    348: { text: "¡La cocina es mi templo!", author: "Sanji", episode: "Arco de Baratie", arc: "East Blue" },
    349: { text: "¡La imaginación es mi mundo!", author: "Usopp", episode: "Arco de Syrup Village", arc: "East Blue" },
    350: { text: "¡La medicina es mi ciencia!", author: "Tony Tony Chopper", episode: "Arco de Drum Island", arc: "Grand Line" },
    351: { text: "¡El conocimiento es mi tesoro!", author: "Nico Robin", episode: "Arco de Arabasta", arc: "Grand Line" },
    352: { text: "¡La tecnología es mi herramienta!", author: "Franky", episode: "Arco de Water 7", arc: "Grand Line" },
    353: { text: "¡La música es mi compañera!", author: "Brook", episode: "Arco de Thriller Bark", arc: "Grand Line" },
    354: { text: "¡La paz es mi ideal!", author: "Jinbe", episode: "Arco de Fish-Man Island", arc: "New World" },
    355: { text: "¡La justicia es mi bandera!", author: "Monkey D. Dragon", episode: "Arco de Loguetown", arc: "East Blue" },
    356: { text: "¡La protección es mi instinto!", author: "Edward Newgate", episode: "Marineford", arc: "Grand Line" },
    357: { text: "¡La aventura es mi sangre!", author: "Gol D. Roger", episode: "Flashback", arc: "Grand Line" },
    358: { text: "¡La espada es mi alma!", author: "Roronoa Zoro", episode: "Arco de Baratie", arc: "East Blue" },
    359: { text: "¡El clima es mi arte!", author: "Nami", episode: "Arco de Arlong", arc: "East Blue" },
    360: { text: "¡La sazón es mi ciencia!", author: "Sanji", episode: "Arco de Baratie", arc: "East Blue" },
    361: { text: "¡La valentía es mi naturaleza!", author: "Usopp", episode: "Arco de Syrup Village", arc: "East Blue" },
    362: { text: "¡La curación es mi propósito!", author: "Tony Tony Chopper", episode: "Arco de Drum Island", arc: "Grand Line" },
    363: { text: "¡El saber es mi luz!", author: "Nico Robin", episode: "Arco de Arabasta", arc: "Grand Line" },
    364: { text: "¡La tecnología es mi futuro!", author: "Franky", episode: "Arco de Water 7", arc: "Grand Line" },
    365: { text: "¡La música es mi eternidad! ¡Y la aventura nunca termina! ¡Hasta el próximo año!", author: "Brook", episode: "Episodio Final", arc: "Gran Final" }
};

// Función para obtener el día del año
function getDayOfYear(date = new Date()) {
    const start = new Date(date.getFullYear(), 0, 0);
    const diff = date - start;
    const oneDay = 1000 * 60 * 60 * 24;
    return Math.floor(diff / oneDay);
}

// Función para generar el SQL de inserción
function generateSQL() {
    let sql = "INSERT INTO quotes (text, author, episode, character_type, arc) VALUES\n";
    const values = [];
    
    for (let day = 1; day <= 365; day++) {
        const quote = quotesByDay[day];
        if (quote) {
            const characterType = quote.author.includes('Luffy') || quote.author.includes('Zoro') || quote.author.includes('Nami') || quote.author.includes('Sanji') || quote.author.includes('Usopp') || quote.author.includes('Chopper') || quote.author.includes('Robin') || quote.author.includes('Franky') || quote.author.includes('Brook') || quote.author.includes('Jinbe') ? 'protagonist' : 'other';
            
            values.push(`('${quote.text.replace(/'/g, "''")}', '${quote.author.replace(/'/g, "''")}', '${quote.episode.replace(/'/g, "''")}', '${characterType}', '${quote.arc.replace(/'/g, "''")}')`);
        }
    }
    
    sql += values.join(',\n') + ';';
    return sql;
}

// Función para obtener la frase del día actual
function getTodayQuote() {
    const today = new Date();
    const dayOfYear = getDayOfYear(today);
    const quote = quotesByDay[dayOfYear];
    
    console.log(`\n🗓️ Hoy es el día ${dayOfYear} del año ${today.getFullYear()}`);
    console.log(`📅 Fecha: ${today.toLocaleDateString()}`);
    
    if (quote) {
        console.log(`\n🗡️ Frase del día:`);
        console.log(`"${quote.text}"`);
        console.log(`— ${quote.author}`);
        console.log(`📺 ${quote.episode} | 🏴‍☠️ ${quote.arc}`);
    } else {
        console.log('❌ No hay frase para este día');
    }
    
    return quote;
}

// Ejecutar funciones
console.log('🏴‍☠️ Generador de Frases de One Piece - 365 Días');
console.log('='.repeat(50));

// Mostrar frase del día actual
getTodayQuote();

// Generar SQL
console.log('\n📝 SQL generado:');
console.log('='.repeat(50));
console.log(generateSQL());

// Guardar en archivo
const sqlContent = generateSQL();
fs.writeFileSync(path.join(__dirname, 'quotes_365.sql'), sqlContent);
console.log('\n💾 SQL guardado en: quotes_365.sql');

module.exports = { quotesByDay, getDayOfYear, getTodayQuote, generateSQL };
