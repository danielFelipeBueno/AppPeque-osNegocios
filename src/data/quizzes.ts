// Contenido de las experiencias interactivas.
// Cada opción suma puntos a perfiles: { CODIGO: puntos }.

export type Puntos = Record<string, number>;
export interface Opcion { t: string; p?: Puntos; v?: string }
export interface Pregunta { id: string; q: string; ops: Opcion[]; filtro?: boolean }
export interface Perfil {
  code: string;
  slug: string;
  nombre: string;
  etiqueta: string; // familia / tipo
  desc: string;
  palabras: string[];
  recomienda: string;
  color: string;
  acento: string;
  simbolo: string; // glifo para el sello
  filtro: { category?: string[]; family?: string[] };
}
export interface Quiz {
  id: string;
  ruta: string;
  titulo: string;
  subtitulo: string;
  intro: string;
  aviso?: string;
  preguntas: Pregunta[];
  perfiles: Perfil[];
  desempate: string[]; // ids de preguntas que deciden empates, en orden
  compartirPregunta: string;
  waPlantilla: (p: Perfil, extra: Record<string, string>) => string;
}

/* ─────────────── A · ¿Qué manuscrito eres? ─────────────── */
export const manuscrito: Quiz = {
  id: 'manuscrito',
  ruta: '/test-de-perfume',
  titulo: '¿Qué manuscrito eres?',
  subtitulo: 'El test de aroma de Alejandría',
  intro: 'Ocho preguntas sobre tu forma de vivir —ninguna sobre notas técnicas— para descubrir tu familia olfativa y el aroma que te representa.',
  preguntas: [
    { id: 'para', q: '¿Para quién es el aroma?', filtro: true, ops: [{ t: 'Para mí', v: 'para mí' }, { t: 'Para regalar', v: 'para regalar' }] },
    { id: 'estilo', q: '¿Qué estilo prefieres?', filtro: true, ops: [{ t: 'Femenino', v: 'ella' }, { t: 'Masculino', v: 'el' }, { t: 'Me da igual', v: 'unisex' }] },
    { id: 'q1', q: 'Tu domingo perfecto…', ops: [
      { t: 'Mercado de flores o un jardín', p: { FL: 2, CH: 1 } },
      { t: 'Playa o río', p: { AC: 2, CI: 1 } },
      { t: 'Cobija y chocolate caliente', p: { GO: 2, AM: 1 } },
      { t: 'Caminata por montaña o bosque', p: { MA: 2, CH: 1 } } ] },
    { id: 'q2', q: 'Elige una bebida', ops: [
      { t: 'Limonada de hierbabuena', p: { CI: 2, AC: 1 } },
      { t: 'Café de origen', p: { MA: 2, GO: 1 } },
      { t: 'Té de rosas o frutos rojos', p: { FL: 2, GO: 1 } },
      { t: 'Una copa de vino tinto', p: { AM: 2, CH: 1 } } ] },
    { id: 'q3', q: '¿Qué libro sacas del archivo?', ops: [
      { t: 'Poesía de amor', p: { FL: 2, AM: 1 } },
      { t: 'Novela de misterio', p: { CH: 2, MA: 1 } },
      { t: 'Bitácora de viajes por mar', p: { AC: 2, CI: 1 } },
      { t: 'El recetario de la abuela', p: { GO: 2, FL: 1 } } ] },
    { id: 'q4', q: '¿Cuándo usas más tu aroma?', ops: [
      { t: 'En el día a día o la oficina', p: { CI: 2, AC: 1 } },
      { t: 'En una cita o de noche', p: { AM: 2, GO: 1 } },
      { t: 'En reuniones importantes', p: { CH: 2, MA: 1 } },
      { t: 'Siempre: es mi firma', p: { MA: 2, FL: 1 } } ] },
    { id: 'q5', q: 'Tu hora favorita', ops: [
      { t: 'El amanecer', p: { CI: 2, FL: 1 } },
      { t: 'Mediodía en tierra caliente', p: { AC: 2, CI: 1 } },
      { t: 'El atardecer', p: { AM: 2, MA: 1 } },
      { t: 'Una noche lluviosa', p: { GO: 2, CH: 1 } } ] },
    { id: 'q6', q: 'Una textura', ops: [
      { t: 'Seda', p: { FL: 2, CH: 1 } },
      { t: 'Lino', p: { CI: 2, AC: 1 } },
      { t: 'Terciopelo', p: { AM: 2, GO: 1 } },
      { t: 'Cuero o madera pulida', p: { MA: 2, CH: 1 } } ] },
    { id: 'q7', q: '¿Con qué tinta escribirías tu nombre?', ops: [
      { t: 'Dorada', p: { AM: 2, GO: 1 } },
      { t: 'Verde botella', p: { CH: 2, MA: 1 } },
      { t: 'Turquesa', p: { AC: 2, CI: 1 } },
      { t: 'Magenta', p: { FL: 2, GO: 1 } } ] },
    { id: 'q8', q: 'Cuando pasas, quieres que digan…', ops: [
      { t: '«Me dan ganas de abrazarte»', p: { GO: 2, AM: 1 } },
      { t: '«Hueles a limpio, a mar»', p: { AC: 2, CI: 1 } },
      { t: '«Qué elegancia»', p: { CH: 2, FL: 1 } },
      { t: '«Hueles a calma, a tierra»', p: { MA: 2, CH: 1 } } ] },
  ],
  desempate: ['q8', 'q4'],
  perfiles: [
    { code: 'FL', slug: 'rosa-del-codice', nombre: 'La Rosa del Códice Iluminado', etiqueta: 'Familia floral', desc: 'Romántica y luminosa: dejas huella sin hacer ruido. Tu aroma es un ramo recién cortado entre páginas doradas.', palabras: ['Romántica', 'Luminosa', 'Delicada'], recomienda: 'Perfumes florales, cremas corporales florales y labiales en tonos rosa.', color: '#7a2e4a', acento: '#f2c7d3', simbolo: '❀', filtro: { family: ['floral'] } },
    { code: 'AM', slug: 'lampara-de-ambar', nombre: 'La Lámpara de Ámbar', etiqueta: 'Familia oriental · ámbar', desc: 'Magnética y nocturna: tu presencia se recuerda. Hueles a especias, vainilla y una lámpara encendida a medianoche.', palabras: ['Magnética', 'Cálida', 'Inolvidable'], recomienda: 'Perfumes ámbar o especiados, aceites corporales y velas cálidas.', color: '#7a3416', acento: '#f0c27a', simbolo: '✶', filtro: { family: ['ambar'] } },
    { code: 'MA', slug: 'cedro-de-los-estantes', nombre: 'El Cedro de los Estantes', etiqueta: 'Familia amaderada', desc: 'Sereno y profundo: inspiras confianza. Como los estantes de cedro que guardan los libros más valiosos.', palabras: ['Sereno', 'Profundo', 'Confiable'], recomienda: 'Perfumes amaderados, lociones corporales y difusores para el hogar.', color: '#3b2a20', acento: '#d9b98c', simbolo: '♠', filtro: { family: ['amaderado'] } },
    { code: 'CI', slug: 'papiro-al-sol', nombre: 'El Papiro al Sol', etiqueta: 'Familia cítrica', desc: 'Energía de amanecer: práctica, alegre y contagiosa. Hueles a cáscara de naranja y a mañana despejada.', palabras: ['Radiante', 'Práctica', 'Alegre'], recomienda: 'Colonias y body splash cítricos, geles de ducha y desodorantes frescos.', color: '#8a5a00', acento: '#ffd977', simbolo: '☀', filtro: { family: ['citrico', 'fresco'] } },
    { code: 'AC', slug: 'faro-de-alejandria', nombre: 'El Faro de Alejandría', etiqueta: 'Familia fresca · acuática', desc: 'Libre y limpio: hueles a brisa del puerto. Iluminas el camino de los demás sin proponértelo.', palabras: ['Libre', 'Limpio', 'Luminoso'], recomienda: 'Fragancias acuáticas, body splash y cuidado capilar ligero.', color: '#14506a', acento: '#9fe0ee', simbolo: '✦', filtro: { family: ['fresco'] } },
    { code: 'GO', slug: 'miel-de-los-copistas', nombre: 'La Miel de los Copistas', etiqueta: 'Familia gourmand', desc: 'Dulce y acogedora: un abrazo que se huele. Vainilla, cacao y la calidez de una tarde de lectura.', palabras: ['Dulce', 'Acogedora', 'Divertida'], recomienda: 'Perfumes gourmand (vainilla, cacao), cremas corporales dulces y brillos labiales.', color: '#6e3b1e', acento: '#f4c98f', simbolo: '❦', filtro: { family: ['gourmand'] } },
    { code: 'CH', slug: 'musgo-del-archivo', nombre: 'El Musgo del Archivo Secreto', etiqueta: 'Familia chipre', desc: 'Elegancia con misterio: sofisticación clásica. Guardas secretos entre páginas que pocos llegan a leer.', palabras: ['Elegante', 'Misteriosa', 'Clásica'], recomienda: 'Perfumes chipre, cuidado facial de alta gama y maquillaje de ojos.', color: '#2c4434', acento: '#b9d3a8', simbolo: '♣', filtro: { family: ['chipre', 'amaderado'] } },
  ],
  compartirPregunta: '¿Y tú qué manuscrito eres?',
  waPlantilla: (p, x) => `Hola Alejandría 📚 Hice el test: soy ${p.nombre} (${p.etiqueta.replace('Familia ', '').toLowerCase()}). Quiero ver opciones ${x.para || 'para mí'}. ¿Qué me recomiendas?`,
};

/* ─────────────── B · El Oráculo del Regalo ─────────────── */
export const oraculo: Quiz = {
  id: 'oraculo',
  ruta: '/buscador-de-regalos',
  titulo: 'El Oráculo del Regalo',
  subtitulo: 'Encuentra el regalo perfecto (o lanza una indirecta)',
  intro: 'Responde siete preguntas y el oráculo te dirá qué tipo de regalo va con esa persona, con ideas según tu presupuesto.',
  preguntas: [
    { id: 'q1', q: '¿Para quién es?', ops: [
      { t: 'Mamá o abuela', p: { RI: 2, HO: 1 } },
      { t: 'Mi pareja', p: { CO: 2, PA: 1 } },
      { t: 'Una amiga o hermana', p: { PA: 2, CU: 1 } },
      { t: 'Papá, un amigo o colega', p: { PE: 2, CO: 1 } } ] },
    { id: 'q2', q: 'Su sábado ideal', ops: [
      { t: 'Spa en casa', p: { RI: 2, CU: 1 } },
      { t: 'Salir de rumba', p: { PA: 2, CO: 1 } },
      { t: 'Arreglar o decorar la casa', p: { HO: 2, RI: 1 } },
      { t: 'Deporte o aire libre', p: { PE: 2, ME: 1 } } ] },
    { id: 'q3', q: 'En su baño nunca falta…', ops: [
      { t: 'Mil cremas', p: { CU: 2, RI: 1 } },
      { t: 'Productos para el pelo', p: { ME: 2, CU: 1 } },
      { t: 'Una colección de perfumes', p: { CO: 2, PE: 1 } },
      { t: 'Lo básico', p: { PE: 2, HO: 1 } } ] },
    { id: 'q4', q: '¿Cómo se arregla?', ops: [
      { t: 'Maquillaje a diario', p: { PA: 2, CO: 1 } },
      { t: 'Natural, piel bonita', p: { CU: 2, RI: 1 } },
      { t: 'Su pelo es su sello', p: { ME: 2, PA: 1 } },
      { t: 'Le importa oler rico', p: { CO: 2, PE: 1 } } ] },
    { id: 'q5', q: 'Lo que más disfruta', ops: [
      { t: 'Velas y buen ambiente', p: { HO: 2, RI: 1 } },
      { t: 'Probar tendencias', p: { PA: 2, ME: 1 } },
      { t: 'Descansar y consentirse', p: { RI: 2, CU: 1 } },
      { t: 'Lo clásico que funciona', p: { PE: 2, CO: 1 } } ] },
    { id: 'q6', q: 'Si fuera un libro, sería…', ops: [
      { t: 'Un diario íntimo', p: { CU: 2, RI: 1 } },
      { t: 'Una revista de moda', p: { PA: 2, ME: 1 } },
      { t: 'Una enciclopedia de viajes', p: { CO: 2, HO: 1 } },
      { t: 'Un manual práctico', p: { PE: 2, HO: 1 } } ] },
    { id: 'q7', q: '¿Cuál es la ocasión?', ops: [
      { t: 'Cumpleaños', p: { CO: 1, PA: 1 }, v: 'cumpleaños' },
      { t: 'Amor y Amistad o aniversario', p: { CO: 2, PA: 1 }, v: 'amor y amistad' },
      { t: 'Navidad o amigo secreto', p: { HO: 2, RI: 1 }, v: 'navidad' },
      { t: 'Día de la Madre o del Padre', p: { RI: 2, PE: 1 }, v: 'día de la madre/padre' } ] },
    { id: 'presupuesto', q: '¿Cuál es tu presupuesto?', filtro: true, ops: [
      { t: 'Menos de $50.000', v: '50000' },
      { t: '$50.000 a $100.000', v: '100000' },
      { t: '$100.000 a $200.000', v: '200000' },
      { t: 'Más de $200.000', v: '999999' } ] },
  ],
  desempate: ['q3'],
  perfiles: [
    { code: 'CO', slug: 'coleccionista-de-aromas', nombre: 'La Coleccionista de Aromas', etiqueta: 'Regalo: perfume', desc: 'Firma cada día con un perfume. Para esta persona, un aroma es un recuerdo que se lleva puesto.', palabras: ['Perfume', 'Estuche', 'Firma'], recomienda: 'Un perfume (haz el test de aroma para afinar la familia) o un estuche de perfume con crema.', color: '#5a2a48', acento: '#e8c8c1', simbolo: '✶', filtro: { category: ['perfumeria'] } },
    { code: 'RI', slug: 'ritual-del-domingo', nombre: 'El Ritual del Domingo', etiqueta: 'Regalo: cuidado corporal', desc: 'Su mayor lujo es el tiempo para sí. Regálale una pausa: aceites, cremas y aromas para consentirse.', palabras: ['Pausa', 'Calma', 'Mimo'], recomienda: 'Exfoliantes, aceites, cremas corporales o un set de baño.', color: '#6b4a2b', acento: '#f0d9b5', simbolo: '❦', filtro: { category: ['cuerpo'] } },
    { code: 'PA', slug: 'paleta-iluminada', nombre: 'La Paleta Iluminada', etiqueta: 'Regalo: maquillaje', desc: 'Le encanta jugar con el color y estrenar tendencias. Su rostro es su lienzo favorito.', palabras: ['Color', 'Tendencia', 'Brillo'], recomienda: 'Labiales de larga duración, pestañinas o una paleta.', color: '#8c1f3d', acento: '#ffc2cf', simbolo: '✿', filtro: { category: ['maquillaje'] } },
    { code: 'CU', slug: 'cuidado-sereno', nombre: 'El Cuidado Sereno', etiqueta: 'Regalo: cuidado facial', desc: 'Cree en la piel bonita y en las rutinas que funcionan. Valora lo que la cuida a largo plazo.', palabras: ['Piel', 'Rutina', 'Luz'], recomienda: 'Limpiador, hidratante, sérum o protector solar.', color: '#3d5a52', acento: '#cfe5dc', simbolo: '☾', filtro: { category: ['rostro'] } },
    { code: 'ME', slug: 'melena-de-papiro', nombre: 'La Melena de Papiro', etiqueta: 'Regalo: cabello', desc: 'Su pelo es su carta de presentación. Un buen tratamiento le alegra la semana.', palabras: ['Brillo', 'Fuerza', 'Movimiento'], recomienda: 'Shampoo, acondicionador, tratamiento o aceite capilar.', color: '#56713b', acento: '#dbe8b8', simbolo: '♒', filtro: { category: ['cabello'] } },
    { code: 'HO', slug: 'guardian-del-hogar', nombre: 'El Guardián del Hogar', etiqueta: 'Regalo: hogar y detalles', desc: 'Convierte su casa en un santuario. Ama los aromas que se quedan en el ambiente.', palabras: ['Hogar', 'Ambiente', 'Calidez'], recomienda: 'Velas, difusores, jabones aromáticos o detalles para compartir.', color: '#7a3416', acento: '#f0c27a', simbolo: '⌂', filtro: { category: ['hogar', 'cuerpo'] } },
    { code: 'PE', slug: 'pergamino-clasico', nombre: 'El Pergamino Clásico', etiqueta: 'Regalo: kit personal', desc: 'Práctico y fiel a lo que le funciona. Prefiere un clásico infalible a una sorpresa arriesgada.', palabras: ['Clásico', 'Práctico', 'Infalible'], recomienda: 'Un perfume amaderado o cítrico, desodorante o loción para después de afeitar.', color: '#1f2a36', acento: '#c9d3e0', simbolo: '♠', filtro: { category: ['perfumeria'], family: ['amaderado', 'fresco', 'citrico'] } },
  ],
  compartirPregunta: '¿Y tú qué regalo eres?',
  waPlantilla: (p, x) => `Hola Alejandría 🎁 Busco un regalo tipo «${p.nombre}»${x.q7 ? ` para ${x.q7}` : ''}. Presupuesto: ${x.presupuestoTxt || 'flexible'}. ¿Me ayudas a escogerlo y me lo envuelves?`,
};

/* ─────────────── C · Tu Ritual de Cuidado ─────────────── */
export const ritual: Quiz = {
  id: 'ritual',
  ruta: '/test-tipo-de-piel',
  titulo: 'Tu Ritual de Cuidado',
  subtitulo: 'Diagnóstico orientativo de tipo de piel',
  intro: 'Ocho preguntas para conocer tu piel y armar una rutina de mañana y noche que sí funcione en el clima donde vives.',
  aviso: 'Orientativo: no reemplaza la valoración de un dermatólogo. Si tienes irritación persistente, consulta.',
  preguntas: [
    { id: 'q1', q: 'Una hora después de lavarte la cara, sin nada puesto, tu piel se siente…', ops: [
      { t: 'Tirante o áspera', p: { SE: 2 } }, { t: 'Brillante en toda la cara', p: { GR: 2 } },
      { t: 'Brilla la zona T, mejillas bien', p: { MI: 2 } }, { t: 'Cómoda', p: { NO: 2 } } ] },
    { id: 'q2', q: 'A mediodía, tu frente y nariz están…', ops: [
      { t: 'Mates o con descamación', p: { SE: 2 } }, { t: 'Muy brillantes', p: { GR: 2 } },
      { t: 'Con algo de brillo', p: { MI: 2 } }, { t: 'Casi igual que en la mañana', p: { NO: 2 } } ] },
    { id: 'q3', q: 'Tus poros son…', ops: [
      { t: 'Casi invisibles', p: { SE: 1, SN: 1 } }, { t: 'Visibles en toda la cara', p: { GR: 2 } },
      { t: 'Visibles solo en nariz y frente', p: { MI: 2 } }, { t: 'Pequeños y parejos', p: { NO: 2 } } ] },
    { id: 'q4', q: 'Con un producto nuevo, tu piel…', ops: [
      { t: 'Arde, se enrojece o pica', p: { SN: 3 } }, { t: 'Le salen granitos', p: { GR: 1, MI: 1 } },
      { t: 'A veces reacciona', p: { SN: 1, NO: 1 } }, { t: 'Casi nunca reacciona', p: { NO: 2 } } ] },
    { id: 'q5', q: '¿En qué clima vives?', ops: [
      { t: 'Tierra fría, como Bogotá', p: { SE: 1 }, v: 'tierra fría' }, { t: 'Tierra caliente y húmeda', p: { GR: 1 }, v: 'tierra caliente' },
      { t: 'Templado, como Medellín', p: { MI: 1 }, v: 'clima templado' }, { t: 'Viajo o cambio mucho', p: { SN: 1 }, v: 'clima variable' } ] },
    { id: 'q6', q: 'Lo que más te preocupa', ops: [
      { t: 'Resequedad', p: { SE: 2 } }, { t: 'Brillo o acné', p: { GR: 2 } },
      { t: 'Manchas o tono disparejo', p: { MA: 2 } }, { t: 'Líneas o firmeza', p: { MA: 2 } } ] },
    { id: 'q7', q: 'Tu edad', ops: [
      { t: 'Menos de 25', p: { GR: 1 } }, { t: '25 a 34', p: {} }, { t: '35 a 44', p: { MA: 1 } }, { t: '45 o más', p: { MA: 2 } } ] },
    { id: 'q8', q: '¿Usas protector solar?', ops: [
      { t: 'A diario', p: {} }, { t: 'A veces', p: { MA: 1 } }, { t: 'Casi nunca', p: { MA: 2 } }, { t: 'Solo en la playa', p: { MA: 1 } } ] },
  ],
  desempate: ['q1'],
  perfiles: [
    { code: 'SE', slug: 'pergamino-sediento', nombre: 'Pergamino Sediento', etiqueta: 'Piel seca', desc: 'Tu piel pide hidratación profunda y texturas ricas, sobre todo con el frío bogotano.', palabras: ['Nutrir', 'Proteger', 'Sellar'], recomienda: 'Mañana: limpiador cremoso + hidratante nutritiva + protector. Noche: crema rica y bálsamo labial. Cuerpo: aceite o crema densa.', color: '#8a5a2b', acento: '#f3dcb5', simbolo: '❧', filtro: { category: ['rostro', 'cuerpo'] } },
    { code: 'GR', slug: 'papiro-brillante', nombre: 'Papiro Brillante', etiqueta: 'Piel grasa', desc: 'Mucha vitalidad que pide equilibrio: limpieza suave, hidratación ligera y control del brillo.', palabras: ['Equilibrar', 'Matificar', 'Respirar'], recomienda: 'Mañana: gel limpiador + hidratante libre de aceite + protector toque seco. Noche: limpieza y sérum ligero. Maquillaje: base matificante.', color: '#2c5d8a', acento: '#bfe0f5', simbolo: '✧', filtro: { category: ['rostro', 'maquillaje'] } },
    { code: 'MI', slug: 'mapa-de-dos-reinos', nombre: 'Mapa de Dos Reinos', etiqueta: 'Piel mixta', desc: 'Dos territorios, dos cuidados: zona T con brillo y mejillas que piden confort.', palabras: ['Balancear', 'Zonificar', 'Unificar'], recomienda: 'Mañana: limpiador suave + hidratante ligera + protector. Noche: hidratante y mascarilla solo en la zona T.', color: '#5a4a7a', acento: '#ddd2f0', simbolo: '⚖', filtro: { category: ['rostro'] } },
    { code: 'NO', slug: 'codice-en-equilibrio', nombre: 'Códice en Equilibrio', etiqueta: 'Piel normal', desc: 'Tu piel está en buen momento: el reto es mantener lo que funciona.', palabras: ['Mantener', 'Proteger', 'Disfrutar'], recomienda: 'Rutina básica de 3 pasos: limpiar, hidratar y proteger. Libertad total para el maquillaje.', color: '#3d5a52', acento: '#cfe5dc', simbolo: '☯', filtro: { category: ['rostro', 'maquillaje'] } },
    { code: 'SN', slug: 'petalo-del-archivo', nombre: 'Pétalo del Archivo', etiqueta: 'Piel sensible', desc: 'Delicada: menos es más. Fórmulas suaves, pocos pasos y siempre una prueba en zona pequeña.', palabras: ['Calmar', 'Simplificar', 'Respetar'], recomienda: 'Fórmulas suaves, ojalá sin fragancia. Perfume: mejor en la ropa que sobre la piel.', color: '#9a4a5a', acento: '#f6d3da', simbolo: '❀', filtro: { category: ['rostro', 'cuerpo'] } },
    { code: 'MA', slug: 'manuscrito-restaurado', nombre: 'Manuscrito Restaurado', etiqueta: 'Piel madura o con manchas', desc: 'Tu piel pide renovación y, sobre todo, protección diaria para lucir su mejor versión.', palabras: ['Renovar', 'Reafirmar', 'Iluminar'], recomienda: 'Mañana: sérum + protector solar todos los días. Noche: crema antiedad o de firmeza. Maquillaje: base de buena cobertura.', color: '#6a3a2a', acento: '#efcdb8', simbolo: '✺', filtro: { category: ['rostro'] } },
  ],
  compartirPregunta: '¿Y tú qué piel eres?',
  waPlantilla: (p, x) => `Hola Alejandría 🌿 Hice el test de piel: soy ${p.nombre} (${p.etiqueta.toLowerCase()}, ${x.q5 || 'Bogotá'}). ¿Me ayudas a armar mi rutina?`,
};

/** Reglas especiales del test de piel. */
export function perfilRitual(pts: Record<string, number>): { code: string; base?: string } {
  const bases = ['SE', 'GR', 'MI', 'NO'];
  const base = bases.reduce((a, b) => ((pts[b] || 0) > (pts[a] || 0) ? b : a), 'NO');
  if ((pts.SN || 0) >= 3) return { code: 'SN', base };
  if ((pts.MA || 0) >= 4) return { code: 'MA', base };
  return { code: base };
}

export const QUIZZES = { manuscrito, oraculo, ritual };
