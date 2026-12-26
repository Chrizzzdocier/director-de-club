/* R15.4 · Núcleo competitivo real: Champions (36 clubes) / North Champions (27) / Fronteras (18v18) + Mundial real de 32 selecciones jugables en cancha */
(function(g){
'use strict';

const esc = v => String(v ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
const hash = (str, seed = 42) => {
  let h = (2166136261 ^ (seed >>> 0)) >>> 0;
  const s = String(str);
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0;
  h = Math.imul(h ^ (h >>> 16), 0x7feb352d) >>> 0;
  return (h ^ (h >>> 15)) >>> 0;
};
const rng = (str, seed) => (hash(str, seed) % 100000) / 100000;
const SLOTS = ['GK','LB','CB','CB','RB','DM','CM','AM','LW','ST','RW'];
const ROLES23 = ['GK','GK','GK','LB','CB','CB','CB','CB','RB','RB','DM','DM','CM','CM','CM','AM','AM','LW','LW','RW','RW','ST','ST'];

// ============================================================================
// 1. 32 SELECCIONES REALES + 32 BANDERAS SVG INLINE (0 emojis, 0 URLs externas)
// ============================================================================
const WORLD_TEAMS = [
  // UEFA (13)
  { code:'ESP', name:'España', conf:'UEFA', rating:87, color:'#c8102e', away:'#f4f6fa', nat:['ESP','ES','Spain','España'] },
  { code:'FRA', name:'Francia', conf:'UEFA', rating:88, color:'#002395', away:'#f4f6fa', nat:['FRA','FR','France','Francia'] },
  { code:'ENG', name:'Inglaterra', conf:'UEFA', rating:86, color:'#f1f5f9', away:'#1d4ed8', nat:['GB-ENG','ENG','England','Inglaterra','UK'] },
  { code:'GER', name:'Alemania', conf:'UEFA', rating:85, color:'#e2e8f0', away:'#111827', nat:['GER','DE','DEU','Germany','Alemania'] },
  { code:'POR', name:'Portugal', conf:'UEFA', rating:85, color:'#046a38', away:'#f4f6fa', nat:['POR','PT','PRT','Portugal'] },
  { code:'NED', name:'Países Bajos', conf:'UEFA', rating:84, color:'#f97316', away:'#1e3a8a', nat:['NED','NL','NLD','Netherlands','Países Bajos'] },
  { code:'ITA', name:'Italia', conf:'UEFA', rating:83, color:'#0055a4', away:'#f4f6fa', nat:['ITA','IT','Italy','Italia'] },
  { code:'BEL', name:'Bélgica', conf:'UEFA', rating:82, color:'#d90429', away:'#fef08a', nat:['BEL','BE','Belgium','Bélgica'] },
  { code:'CRO', name:'Croacia', conf:'UEFA', rating:81, color:'#dc2626', away:'#1e3a8a', nat:['CRO','HR','HRV','Croatia','Croacia'] },
  { code:'SUI', name:'Suiza', conf:'UEFA', rating:79, color:'#d52b1e', away:'#f8fafc', nat:['SUI','CH','CHE','Switzerland','Suiza'] },
  { code:'DEN', name:'Dinamarca', conf:'UEFA', rating:79, color:'#c60c30', away:'#f8fafc', nat:['DEN','DK','DNK','Denmark','Dinamarca'] },
  { code:'AUT', name:'Austria', conf:'UEFA', rating:78, color:'#ed2939', away:'#0f172a', nat:['AUT','AT','Austria'] },
  { code:'POL', name:'Polonia', conf:'UEFA', rating:77, color:'#dc143c', away:'#f8fafc', nat:['POL','PL','Poland','Polonia'] },
  // CONMEBOL (6)
  { code:'ARG', name:'Argentina', conf:'CONMEBOL', rating:88, color:'#38bdf8', away:'#1e3a8a', nat:['ARG','AR','Argentina'] },
  { code:'BRA', name:'Brasil', conf:'CONMEBOL', rating:86, color:'#facc15', away:'#1d4ed8', nat:['BRA','BR','Brazil','Brasil'] },
  { code:'URU', name:'Uruguay', conf:'CONMEBOL', rating:83, color:'#38bdf8', away:'#f8fafc', nat:['URU','UY','URY','Uruguay'] },
  { code:'COL', name:'Colombia', conf:'CONMEBOL', rating:82, color:'#facc15', away:'#1e293b', nat:['COL','CO','Colombia'] },
  { code:'ECU', name:'Ecuador', conf:'CONMEBOL', rating:78, color:'#eab308', away:'#1e3a8a', nat:['ECU','EC','Ecuador'] },
  { code:'CHI', name:'Chile', conf:'CONMEBOL', rating:76, color:'#dc2626', away:'#f8fafc', nat:['CHI','CL','CHL','Chile'] },
  // NORTE (4)
  { code:'MEX', name:'México', conf:'NORTE', rating:80, color:'#006847', away:'#f8fafc', nat:['MEX','MX','Mexico','México'] },
  { code:'USA', name:'Estados Unidos', conf:'NORTE', rating:79, color:'#1d4ed8', away:'#f8fafc', nat:['USA','US','United States','Estados Unidos'] },
  { code:'CAN', name:'Canadá', conf:'NORTE', rating:77, color:'#dc2626', away:'#f8fafc', nat:['CAN','CA','Canada','Canadá'] },
  { code:'CRC', name:'Costa Rica', conf:'NORTE', rating:73, color:'#ce1126', away:'#f8fafc', nat:['CRC','CR','CRI','Costa Rica'] },
  // CAF (5)
  { code:'MAR', name:'Marruecos', conf:'CAF', rating:81, color:'#c1272d', away:'#f8fafc', nat:['MAR','MA','Morocco','Marruecos'] },
  { code:'SEN', name:'Senegal', conf:'CAF', rating:79, color:'#00853f', away:'#f8fafc', nat:['SEN','SN','Senegal'] },
  { code:'NGA', name:'Nigeria', conf:'CAF', rating:78, color:'#008751', away:'#f8fafc', nat:['NGA','NG','Nigeria'] },
  { code:'EGY', name:'Egipto', conf:'CAF', rating:77, color:'#ce1126', away:'#f8fafc', nat:['EGY','EG','Egypt','Egipto'] },
  { code:'CMR', name:'Camerún', conf:'CAF', rating:76, color:'#007a5e', away:'#facc15', nat:['CMR','CM','Cameroon','Camerún'] },
  // AFC (3)
  { code:'JPN', name:'Japón', conf:'AFC', rating:80, color:'#1d4ed8', away:'#f8fafc', nat:['JPN','JP','Japan','Japón'] },
  { code:'KOR', name:'Corea del Sur', conf:'AFC', rating:78, color:'#cd2e3a', away:'#f8fafc', nat:['KOR','KR','South Korea','Corea del Sur'] },
  { code:'AUS', name:'Australia', conf:'AFC', rating:75, color:'#facc15', away:'#065f46', nat:['AUS','AU','Australia'] },
  // OFC (1)
  { code:'NZL', name:'Nueva Zelanda', conf:'OFC', rating:71, color:'#e2e8f0', away:'#0f172a', nat:['NZL','NZ','New Zealand','Nueva Zelanda'] }
];
const WORLD_BY_CODE = Object.fromEntries(WORLD_TEAMS.map(t => [t.code, t]));

function wcFlagSvg(code, cls = 'ct154-flag'){
  const H = (a,b,c) => '<rect width="24" height="5.34" fill="'+a+'"/><rect y="5.33" width="24" height="5.34" fill="'+b+'"/><rect y="10.66" width="24" height="5.34" fill="'+c+'"/>';
  const V = (a,b,c) => '<rect width="8" height="16" fill="'+a+'"/><rect x="8" width="8" height="16" fill="'+b+'"/><rect x="16" width="8" height="16" fill="'+c+'"/>';
  const shapes = {
    ESP: '<rect width="24" height="4" fill="#c60b1e"/><rect y="4" width="24" height="8" fill="#ffc400"/><rect y="12" width="24" height="4" fill="#c60b1e"/><circle cx="7" cy="8" r="1.8" fill="#ad1519"/>',
    FRA: V('#002395','#ffffff','#ed2939'),
    ENG: '<rect width="24" height="16" fill="#ffffff"/><rect x="10.4" width="3.2" height="16" fill="#cf142b"/><rect y="6.4" width="24" height="3.2" fill="#cf142b"/>',
    GER: H('#111827','#dd0000','#ffce00'),
    POR: '<rect width="9.5" height="16" fill="#006600"/><rect x="9.5" width="14.5" height="16" fill="#ff0000"/><circle cx="9.5" cy="8" r="2.6" fill="#ffcc00"/>',
    NED: H('#ae1c28','#ffffff','#21468b'),
    ITA: V('#009246','#ffffff','#ce2b37'),
    BEL: V('#111827','#fae042','#ed2939'),
    CRO: H('#ff0000','#ffffff','#171796') + '<rect x="10" y="5.5" width="4" height="5" fill="#d90429" stroke="#ffffff" stroke-width=".6"/>',
    SUI: '<rect width="24" height="16" fill="#d52b1e"/><rect x="10.5" y="3.5" width="3" height="9" fill="#ffffff"/><rect x="7.5" y="6.5" width="9" height="3" fill="#ffffff"/>',
    DEN: '<rect width="24" height="16" fill="#c60c30"/><rect x="7.5" width="2.6" height="16" fill="#ffffff"/><rect y="6.7" width="24" height="2.6" fill="#ffffff"/>',
    AUT: H('#ed2939','#ffffff','#ed2939'),
    POL: '<rect width="24" height="8" fill="#ffffff"/><rect y="8" width="24" height="8" fill="#dc143c"/>',
    ARG: H('#74acdf','#ffffff','#74acdf') + '<circle cx="12" cy="8" r="1.9" fill="#f6b40e"/>',
    BRA: '<rect width="24" height="16" fill="#009c3b"/><polygon points="12,2 22,8 12,14 2,8" fill="#ffdf00"/><circle cx="12" cy="8" r="3" fill="#002776"/>',
    URU: '<rect width="24" height="16" fill="#ffffff"/><rect y="2" width="24" height="2" fill="#0038a8"/><rect y="6" width="24" height="2" fill="#0038a8"/><rect y="10" width="24" height="2" fill="#0038a8"/><rect y="14" width="24" height="2" fill="#0038a8"/><rect width="9" height="8" fill="#ffffff"/><circle cx="4.5" cy="4" r="2.2" fill="#fcd116"/>',
    COL: '<rect width="24" height="8" fill="#fcd116"/><rect y="8" width="24" height="4" fill="#003893"/><rect y="12" width="24" height="4" fill="#ce1126"/>',
    ECU: '<rect width="24" height="8" fill="#ffd100"/><rect y="8" width="24" height="4" fill="#0033a0"/><rect y="12" width="24" height="4" fill="#ef3340"/><circle cx="12" cy="8" r="1.8" fill="#7c2d12"/>',
    CHI: '<rect width="24" height="8" fill="#ffffff"/><rect y="8" width="24" height="8" fill="#d52b1e"/><rect width="8" height="8" fill="#0039a6"/><circle cx="4" cy="4" r="1.6" fill="#ffffff"/>',
    MEX: V('#006847','#ffffff','#ce1126') + '<circle cx="12" cy="8" r="1.8" fill="#78350f"/>',
    USA: '<rect width="24" height="16" fill="#ffffff"/><rect y="0" width="24" height="2.2" fill="#b22234"/><rect y="4.5" width="24" height="2.2" fill="#b22234"/><rect y="9" width="24" height="2.2" fill="#b22234"/><rect y="13.5" width="24" height="2.5" fill="#b22234"/><rect width="10" height="8.5" fill="#3c3b6e"/>',
    CAN: '<rect width="6" height="16" fill="#ff0000"/><rect x="6" width="12" height="16" fill="#ffffff"/><rect x="18" width="6" height="16" fill="#ff0000"/><polygon points="12,4 13.4,7.5 16,7.5 14,9.5 14.8,12.5 12,10.8 9.2,12.5 10,9.5 8,7.5 10.6,7.5" fill="#ff0000"/>',
    CRC: '<rect width="24" height="2.6" fill="#002b7f"/><rect y="2.6" width="24" height="2.6" fill="#ffffff"/><rect y="5.2" width="24" height="5.6" fill="#ce1126"/><rect y="10.8" width="24" height="2.6" fill="#ffffff"/><rect y="13.4" width="24" height="2.6" fill="#002b7f"/>',
    MAR: '<rect width="24" height="16" fill="#c1272d"/><circle cx="12" cy="8" r="2.7" fill="none" stroke="#006233" stroke-width="1.3"/>',
    SEN: V('#00853f','#fdef42','#e31b23') + '<circle cx="12" cy="8" r="1.6" fill="#00853f"/>',
    NGA: V('#008751','#ffffff','#008751'),
    EGY: H('#ce1126','#ffffff','#111827') + '<circle cx="12" cy="8" r="1.5" fill="#c09300"/>',
    CMR: V('#007a5e','#ce1126','#fcd116') + '<circle cx="12" cy="8" r="1.6" fill="#fcd116"/>',
    JPN: '<rect width="24" height="16" fill="#ffffff"/><circle cx="12" cy="8" r="4.4" fill="#bc002d"/>',
    KOR: '<rect width="24" height="16" fill="#ffffff"/><circle cx="12" cy="8" r="3.6" fill="#cd2e3a"/><path d="M8.4 8a3.6 3.6 0 0 0 7.2 0z" fill="#0047a0"/>',
    AUS: '<rect width="24" height="16" fill="#00008b"/><rect width="10" height="7" fill="#012169"/><path d="M0 0L10 7M10 0L0 7" stroke="#ffffff" stroke-width="1.1"/><path d="M5 0V7M0 3.5H10" stroke="#cf142b" stroke-width="1.4"/><circle cx="18" cy="5" r="1.1" fill="#ffffff"/><circle cx="20" cy="9" r="1" fill="#ffffff"/><circle cx="17" cy="12" r="1.2" fill="#ffffff"/>',
    NZL: '<rect width="24" height="16" fill="#00247d"/><rect width="10" height="7" fill="#012169"/><path d="M0 0L10 7M10 0L0 7" stroke="#ffffff" stroke-width="1.1"/><path d="M5 0V7M0 3.5H10" stroke="#cc142b" stroke-width="1.4"/><circle cx="18" cy="4.5" r="1.1" fill="#cc142b" stroke="#ffffff" stroke-width=".4"/><circle cx="20.5" cy="8.5" r="1.1" fill="#cc142b" stroke="#ffffff" stroke-width=".4"/><circle cx="17.5" cy="12" r="1.1" fill="#cc142b" stroke="#ffffff" stroke-width=".4"/>'
  };
  return '<svg class="'+cls+'" viewBox="0 0 24 16" width="24" height="16" aria-hidden="true">'+(shapes[code]||'<rect width="24" height="16" fill="#334155"/>')+'<rect x=".35" y=".35" width="23.3" height="15.3" rx="1.6" fill="none" stroke="rgba(255,255,255,.28)" stroke-width=".7"/></svg>';
}

function clubBadgeSvg(name, color = '#d4af37'){
  const ini = String(name || 'CL').replace(/[^A-Za-zÁÉÍÓÚÑ0-9 ]/g,'').trim().split(/s+/).map(w=>w[0]).join('').slice(0,3).toUpperCase() || 'FC';
  return '<svg class="ct154-crest" viewBox="0 0 28 28" width="24" height="24" aria-hidden="true"><path d="M14 2 24 6v8c0 6.5-4.3 10.7-10 12.6C8.3 24.7 4 20.5 4 14V6Z" fill="'+esc(color)+'" stroke="rgba(255,255,255,.45)" stroke-width="1.2"/><text x="14" y="17.5" text-anchor="middle" font-size="8.2" font-weight="900" fill="#0f172a">'+esc(ini)+'</text></svg>';
}

// ============================================================================
// 2. GENERADOR DETERMINISTA DE PLANTILLAS (CLUBES EXTRANJEROS Y SELECCIONES)
// ============================================================================
const NAMES_BY_CONF = {
  UEFA: [['Lucas','Mateo','Hugo','Leo','Noah','Liam','Marco','Luka','Nico','Julian','Viktor','Stefan'],['Valois','Silva','Romano','Weber','Nowak','Vidal','Bauer','Lind','Kovac','Reyes','Hansen','Dupont']],
  CONMEBOL: [['Albor','Matías','Enzo','Julián','Gabriel','Lautaro','Diego','Santiago','Nicolás','Facundo'],['Gómez','Bramley','Rojas','Delacroix','Mendoza','Silva','Castro','Acosta','Estepa','Navarro']],
  NORTE: [['Diego','Carlos','Luis','César','Santiago','Tyler','Owen','Devon','Jonathan','Sebastián'],['Hernández','Vega','Reyes','Fenwick','Morales','Miller','Sánchez','Soto','Gálvez','Ortega']],
  CAF: [['Amine','Idrissa','Samuel','Youssef','Karim','Moussa','Ibrahim','Tarek','Oumar','Bilal'],['Diop','Harlow','Bamba','Keita','Ibarra','Mensah','Toure','Cissé','Kone','Sylla']],
  AFC: [['Haruto','Ren','Min-Seo','Sora','Daiki','Ji-Hoon','Callum','Lachlan','Kento','Yuto'],['Sato','Takahashi','Watanabe','Yamamoto','Nakamura','Park','Choi','Kang','Kralj','Reid']],
  OFC: [['Liam','Noah','Ethan','Jack','Finn','Toby','Max','Ben','Sam','Luke'],['Barton','Fraser','Holloway','Kerr','Madden','Nolan','Parker','Quinn','Sutton','Walsh']]
};

// R15.4 · Colores de camiseta por selección: [titular, segundo color distintivo]
const NATION_KITS = {
  ESP:['#c60b1e','#ffc400'], FRA:['#1e3a8a','#ffffff'], ENG:['#f8fafc','#cf142b'], GER:['#f4f4f5','#111111'],
  POR:['#c8102e','#046a38'], NED:['#f36c21','#1d3f8f'], ITA:['#1560bd','#ffffff'], BEL:['#c8102e','#fdda24'],
  CRO:['#e31b23','#ffffff'], SUI:['#d52b1e','#ffffff'], DEN:['#c60c30','#ffffff'], AUT:['#ed2939','#ffffff'],
  POL:['#f8fafc','#dc143c'], ARG:['#75aadb','#ffffff'], BRA:['#ffdf00','#009c3b'], URU:['#5dade2','#111827'],
  COL:['#fcd116','#003893'], ECU:['#ffd100','#0033a0'], CHI:['#d52b1e','#0039a6'], MEX:['#006847','#ffffff'],
  USA:['#f8fafc','#1e3a8a'], CAN:['#d80621','#ffffff'], CRC:['#ce1126','#002b7f'], MAR:['#c1272d','#006233'],
  SEN:['#00853f','#fdef42'], NGA:['#008751','#ffffff'], EGY:['#ce1126','#ffffff'], CMR:['#007a5e','#fcd116'],
  JPN:['#1d2f6f','#ffffff'], KOR:['#e03c4a','#1d3f8f'], AUS:['#ffcd00','#00843d'], NZL:['#f4f4f5','#111111']
};

// R15.4 · Nombres coherentes por selección (relleno sintético y goleadores simulados)
const NAMES_BY_NATION = {
  ESP:[['Álvaro','Sergio','Pablo','Iker','Unai','Marcos','Dani','Hugo','Adrián','Rodrigo'],['García','Fernández','Martínez','Serrano','Iglesias','Romero','Navarro','Cabrera','Herrera','Molina']],
  FRA:[['Lucas','Hugo','Théo','Jules','Adrien','Mathis','Enzo','Clément','Romain','Bastien'],['Dubois','Lefèvre','Girard','Fontaine','Chevalier','Renard','Lacerda','Perrin','Garnier','Laurent']],
  ENG:[['Harry','Jack','Owen','Callum','Marcus','Ben','Sam','Luke','Oliver','Marlow'],['Barton','Fletcher','Houghton','Mercer','Preston','Redwood','Sheppard','Thornton','Whitaker','Aldridge']],
  GER:[['Jonas','Lukas','Florian','Kai','Niklas','Leon','Felix','Timo','Moritz','Tobias'],['Müller','Schneider','Fischer','Wagner','Olvera','Hoffmann','Schulz','Koch','Richter','Neumann']],
  POR:[['João','Rúben','Diogo','Gonçalo','Bernardo','Rafael','Nuno','Pedro','Francisco','Tiago'],['Silva','Santos','Ferreira','Pemberton','Oliveira','Costa','Rodrigues','Martins','Sousa','Teixeira']],
  NED:[['Bram','Daan','Sem','Luuk','Milan','Jesse','Thijs','Ruben','Stijn','Sander'],['de Vries','Bakker','Visser','Smit','Meijer','de Boer','Mulder','Bos','Vos','Hendriks']],
  ITA:[['Federico','Lorenzo','Alessandro','Matteo','Davide','Luca','Marco','Andrea','Simone','Gabriele'],['Romano','Conti','Marino','Greco','Bruno','Gallo','Rizzo','Lombardi','Moretti','Barbieri']],
  BEL:[['Rinaldi','Louis','Noah','Sloane','Liam','Jules','Thomas','Nathan','Simon','Maxime'],['Peeters','Janssens','Maes','Jacobs','Mertens','Willems','Claes','Goossens','Wouters','De Smet']],
  CRO:[['Luka','Mateo','Ivan','Marko','Josip','Filip','Nikola','Ante','Lovro','Borna'],['Horvat','Kovačević','Babić','Marić','Jurić','Novak','Telford','Knežević','Vuković','Marković']],
  SUI:[['Noah','Liam','Matteo','Luca','Leon','Elias','Julian','Fabian','Silvan','Nico'],['Meier','Schmid','Keller','Weber','Huber','Meyer','Steiner','Frei','Moser','Widmer']],
  DEN:[['Mikkel','Kasper','Jonas','Mads','Frederik','Anders','Rasmus','Emil','Viktor','Magnus'],['Nielsen','Valdivia','Hansen','Pedersen','Weston','Christensen','Ashworth','Sørensen','Rasmussen','Jørgensen']],
  AUT:[['Lukas','Tobias','Maximilian','Felix','David','Jakob','Florian','Moritz','Paul','Simon'],['Gruber','Huber','Bauer','Wagner','Müller','Pichler','Moser','Mayer','Hofer','Leitner']],
  POL:[['Jakub','Kacper','Filip','Szymon','Jan','Piotr','Michał','Mateusz','Bartosz','Kamil'],['Nowak','Kowalski','Wiśniewski','Wójcik','Kowalczyk','Kamiński','Bramwell','Zieliński','Szymański','Woźniak']],
  ARG:[['Mateo','Caldwell','Juan','Felipe','Bruno','Tomás','Benjamín','Joaquín','Lautaro','Valentín'],['González','Rodríguez','Gómez','Fernández','López','Díaz','Martínez','Pérez','Sánchez','Romero']],
  BRA:[['Gabriel','Lucas','Matheus','Pedro','Guilherme','Rafael','Bruno','Felipe','Gustavo','Vinícius'],['Silva','Santos','Oliveira','Souza','Rodrigues','Ferreira','Alves','Doyle','Lima','Gomes']],
  URU:[['Santiago','Mateo','Joaquín','Agustín','Facundo','Nicolás','Sebastián','Ignacio','Furrer','Diego'],['Rodríguez','González','Martínez','Fernández','Pérez','Silva','García','López','Sosa','Gartner']],
  COL:[['Santiago','Sebastián','Alejandro','Daniel','Mateo','Nicolás','Samuel','David','Andrés','Camilo'],['Rodríguez','Martínez','García','Gómez','López','González','Hernández','Sánchez','Ramírez','Torres']],
  ECU:[['Mateo','Sebastián','Nicolás','Alejandro','Diego','Gabriel','Andrés','Carlos','Daniel','Luis'],['Zambrano','Mendoza','Cedeño','Vera','Paredes','Salazar','Cevallos','Andrade','Herrera','Morales']],
  CHI:[['Mateo','Agustín','Benjamín','Lucas','Vicente','Hargreaves','Tomás','Joaquín','Gaspar','Alonso'],['González','Muñoz','Rojas','Díaz','Pérez','Soto','Kaczmarek','Silva','Martínez','Sepúlveda']],
  MEX:[['Santiago','Mateo','Sebastián','Leonardo','Matías','Emiliano','Diego','Daniel','Alejandro','Gael'],['Hernández','García','Martínez','López','González','Pérez','Rodríguez','Sánchez','Ramírez','Cruz']],
  USA:[['Liam','Noah','Oliver','Elijah','James','William','Benjamin','Lucas','Henry','Theodore'],['Smith','Lemaire','Williams','Brown','Jones','Miller','Davis','Mancuso','Nowicki','Taylor']],
  CAN:[['Liam','Noah','Oliver','Lucas','Benjamin','Ethan','Leo','Jack','Owen','Nathan'],['Tremblay','Gagnon','Roy','Côté','Bouchard','Pauwels','Morin','Lavoie','Fortin','Gagné']],
  CRC:[['Santiago','Mateo','Sebastián','Samuel','Matías','Lucas','Gabriel','Daniel','Alejandro','Diego'],['Rodríguez','Rousseau','Jiménez','Mora','Rojas','Hernández','Araya','Salgado','Chacón','Salas']],
  MAR:[['Youssef','Amine','Adam','Rayan','Omar','Hamza','Mehdi','Anas','Bilal','Karim'],['Alaoui','Bennani','Thibault','Tazi','Berrada','Chraibi','Fassi','Kettani','Lahlou','Mansouri']],
  SEN:[['Mamadou','Ibrahima','Ousmane','Moussa','Abdoulaye','Cheikh','Modou','Pape','Lamine','Babacar'],['Ueda','Diop','Fall','Faye','Villacís','Ba','Sarr','Gueye','Seck','Thiam']],
  NGA:[['Chinedu','Emeka','Tunde','Babatunde','Sadiq','Ibrahim','Yusuf','Chukwu','Segun','Femi'],['Wainwright','Adeyemi','Balogun','Ogunleye','Nwosu','Eze','Okonkwo','Abubakar','Bello','Danjuma']],
  EGY:[['Mohamed','Ahmed','Omar','Youssef','Mostafa','Mahmoud','Karim','Tarek','Hassan','Khaled'],['El-Sayed','Hassan','Ibrahim','Mahmoud','Ali','Mansour','Farouk','Nabil','Samir','Tawfik']],
  CMR:[['Jean','Paul','Samuel','Eric','Patrick','Alain','Brice','Stéphane','Christian','Serge'],['Mbarga','Nkolo','Atangana','Essomba','Fokou','Kamga','Mballa','Ndi','Onguéné','Tchoupo']],
  JPN:[['Haruto','Ren','Yuto','Sota','Minato','Riku','Itsuki','Aoi','Kento','Daiki'],['Sato','Suzuki','Takahashi','Zając','Watanabe','Ito','Yamamoto','Nakamura','Kobayashi','Kato']],
  KOR:[['Min-Jun','Seo-Jun','Do-Yun','Ye-Jun','Si-Woo','Ha-Jun','Ju-Won','Ji-Ho','Jun-Seo','Geon-Woo'],['Kim','Lee','Park','Choi','Jung','Kang','Cho','Yoon','Jang','Lim']],
  AUS:[['Oliver','Noah','Jack','William','Leo','Lucas','Thomas','Henry','Charlie','Lachlan'],['Smith','Jones','Williams','Brown','Abarca','Taylor','Berrada','White','Chakir','Fournier']],
  NZL:[['Oliver','Noah','Leo','Jack','Luca','Theodore','Gervais','Charlie','Hudson','Finn'],['Smith','Williams','Brown','Hoshino','Taylor','Jones','Kikuchi','Thompson','White','Clark']]
};
function namePoolForNation(code, conf){
  return NAMES_BY_NATION[code] || NAMES_BY_CONF[conf] || NAMES_BY_CONF.UEFA;
}
function nationKit(code){
  const meta = WORLD_BY_CODE[code] || WORLD_TEAMS[0];
  return NATION_KITS[code] || [meta.color, meta.away];
}

function makeSynthPlayer(id, name, role, rating, age, nat, seed){
  const jitter = k => Math.round((rng(id + ':' + k, seed) - 0.5) * 10);
  const clamp = v => Math.max(38, Math.min(95, Math.round(v)));
  const isGK = role === 'GK';
  const isDef = ['CB','LB','RB'].includes(role);
  const isMid = ['DM','CM','AM'].includes(role);
  const isAtt = ['LW','RW','ST'].includes(role);
  const attrs = {
    pace: clamp(rating + (isAtt ? 4 : isGK ? -16 : 0) + jitter('p')),
    passing: clamp(rating + (isMid ? 4 : isGK ? -8 : 0) + jitter('pa')),
    vision: clamp(rating + (isMid ? 4 : isAtt ? 1 : -4) + jitter('v')),
    defence: clamp(rating + (isDef ? 6 : isAtt ? -22 : isGK ? -18 : -2) + jitter('d')),
    finishing: clamp(rating + (isAtt ? 6 : isDef ? -20 : isGK ? -30 : -4) + jitter('f')),
    stamina: clamp(rating + 2 + jitter('s')),
    keeping: clamp(isGK ? rating + 4 + jitter('k') : 18 + Math.abs(jitter('k')))
  };
  return { id, name, role, age, number: 1, nationality: nat, ovr: rating, attrs, positions: [] };
}

function buildNationalSquad(s, code){
  const meta = WORLD_BY_CODE[code] || WORLD_TEAMS[0];
  const seed = (s.seed || 42) ^ hash('wc154:' + code, 911);
  const found = [];
  const seenIds = new Set();
  const matchNat = nat => {
    const n = String(nat || '').trim();
    if (!n) return false;
    return meta.nat.some(x => x.toLowerCase() === n.toLowerCase());
  };
  // 1) Gather real players from s.world40.people + foundation43 + CTCatalog05
  const reg = {};
  for (const c of Object.values(s.foundation43 || {})) {
    for (const p of (c.players || [])) reg[p.id] = p;
  }
  for (const p of Object.values(s.world40?.people || {})) {
    if (!p || p.retiredAt != null || seenIds.has(p.id)) continue;
    if (matchNat(p.biography?.country || p.nationality)) {
      const base = reg[p.id] || p;
      if (base.attrs) {
        seenIds.add(p.id);
        found.push({
          id: 'wc_' + code + '_' + p.id,
          globalId: p.id,
          name: p.name,
          role: p.role || base.role || 'CM',
          age: s.care?.[p.id]?.age ?? p.age ?? 25,
          ovr: Math.round(p.ovr || 74),
          attrs: { ...base.attrs },
          nationality: code,
          positions: base.positions || []
        });
      }
    }
  }
  if (g.CTCatalog05?.clubs) {
    for (const cl of g.CTCatalog05.clubs) {
      for (const p of (cl.players || [])) {
        if (found.length >= 36 || seenIds.has(p.id)) continue;
        if (matchNat(p.listedNationality)) {
          seenIds.add(p.id);
          const roleMap = { POR:'GK', GK:'GK', DFC:'CB', CB:'CB', LD:'RB', RB:'RB', LI:'LB', LB:'LB', MCD:'DM', DM:'DM', MC:'CM', CM:'CM', MCO:'AM', AM:'AM', EI:'LW', LW:'LW', ED:'RW', RW:'RW', DC:'ST', ST:'ST', CF:'ST' };
          const role = roleMap[p.position] || 'CM';
          const r = Math.round(p.rating || meta.rating - 2);
          const a = p.attributes || {};
          found.push({
            id: 'wc_' + code + '_' + p.id,
            globalId: p.id,
            name: p.name,
            role,
            age: p.ageAtCutoff || 25,
            ovr: r,
            attrs: {
              pace: a.pace ?? r, passing: a.passing ?? r, vision: a.vision ?? r,
              defence: a.defence ?? (role==='CB'||role==='LB'||role==='RB'?r:r-12),
              finishing: a.finishing ?? (role==='ST'||role==='LW'||role==='RW'?r:r-12),
              stamina: a.stamina ?? r, keeping: a.keeping ?? (role==='GK'?r:20)
            },
            nationality: code,
            positions: []
          });
        }
      }
    }
  }
  found.sort((a,b) => (b.ovr || 70) - (a.ovr || 70));
  const pool = namePoolForNation(code, meta.conf);
  const players = [];
  const usedReal = new Set();
  for (let i = 0; i < ROLES23.length; i++) {
    const role = ROLES23[i];
    const pick = found.find(p => !usedReal.has(p.id) && (p.role === role || (role !== 'GK' && p.role !== 'GK' && i > 10)));
    if (pick) {
      usedReal.add(pick.id);
      players.push({ ...pick, number: i + 1 });
    } else {
      const fn = pool[0][hash(code + ':f:' + i, seed) % pool[0].length];
      const ln = pool[1][hash(code + ':l:' + i, seed) % pool[1].length];
      const age = 20 + (hash(code + ':a:' + i, seed) % 13);
      const pRating = Math.max(64, Math.min(91, meta.rating - (i > 10 ? 3 : 0) + (hash(code + ':r:' + i, seed) % 7) - 3));
      const sp = makeSynthPlayer('wc_' + code + '_s' + i, fn + ' ' + ln, role, pRating, age, code, seed);
      sp.number = i + 1;
      players.push(sp);
    }
  }
  return {
    id: 'wc:' + code,
    code,
    name: meta.name,
    abbr: code,
    palette: 'cauce',
    style: 'balanced',
    color: nationKit(code)[0],
    awayColor: nationKit(code)[1],
    kitSecondary154: nationKit(code)[1],
    nationCode154: code,
    communitySlots05: SLOTS,
    slots43: SLOTS.map(role => ({ role })),
    players
  };
}

function buildClubTeamForMatch(s, clubEntry){
  // If club is in foundation43, use the real live roster!
  if (s.foundation43?.[clubEntry.id]) {
    const base = s.foundation43[clubEntry.id];
    const w = s.world40;
    const reg = Object.fromEntries((base.players || []).map(p => [p.id, p]));
    const livePlayers = [];
    for (const [pid, person] of Object.entries(w?.people || {})) {
      const aff = person.affiliations?.some(a => a.clubId === clubEntry.id && a.from <= w.day && (a.until == null || a.until > w.day));
      if (!aff) continue;
      const raw = reg[pid] || w.generation41?.registry?.[pid];
      if (!raw?.attrs) continue;
      livePlayers.push({ ...raw, age: s.care?.[pid]?.age ?? person.age ?? raw.age ?? 25 });
    }
    if (livePlayers.length >= 11) {
      return { ...base, players: livePlayers, communitySlots05: SLOTS, slots43: SLOTS.map(role => ({ role })) };
    }
    return { ...base, communitySlots05: SLOTS, slots43: SLOTS.map(role => ({ role })) };
  }
  // Check CTCatalog05 real clubs
  const catClub = g.CTCatalog05?.clubs?.find(c => c.id === clubEntry.id);
  if (catClub && Array.isArray(catClub.players) && catClub.players.length >= 11) {
    const roleMap = { POR:'GK', GK:'GK', DFC:'CB', CB:'CB', LD:'RB', RB:'RB', LI:'LB', LB:'LB', MCD:'DM', DM:'DM', MC:'CM', CM:'CM', MCO:'AM', AM:'AM', EI:'LW', LW:'LW', ED:'RW', RW:'RW', DC:'ST', ST:'ST', CF:'ST' };
    const players = catClub.players.slice(0, 23).map((p, i) => {
      const role = roleMap[p.position] || (i === 0 ? 'GK' : 'CM');
      const r = Math.round(p.rating || clubEntry.rating || 74);
      const a = p.attributes || {};
      return {
        id: p.id || (clubEntry.id + '_p' + i),
        name: p.name,
        role,
        age: p.ageAtCutoff || 25,
        number: p.shirtNumber || (i + 1),
        nationality: p.listedNationality || clubEntry.assoc || 'INT',
        ovr: r,
        attrs: {
          pace: a.pace ?? r, passing: a.passing ?? r, vision: a.vision ?? r,
          defence: a.defence ?? (role==='CB'||role==='LB'||role==='RB'?r:r-12),
          finishing: a.finishing ?? (role==='ST'||role==='LW'||role==='RW'?r:r-12),
          stamina: a.stamina ?? r, keeping: a.keeping ?? (role==='GK'?r:20)
        },
        positions: []
      };
    });
    if (!players.some(p => p.role === 'GK')) players[0].role = 'GK';
    return {
      id: clubEntry.id, name: clubEntry.name, abbr: clubEntry.abbr || clubEntry.name.slice(0,3).toUpperCase(),
      palette: 'cauce', style: 'balanced', color: clubEntry.color || '#38bdf8', awayColor: '#f8fafc',
      communitySlots05: SLOTS, slots43: SLOTS.map(role => ({ role })), players
    };
  }
  // Deterministic synthetic club squad
  const seed = (s.seed || 42) ^ hash('club154:' + clubEntry.id, 733);
  const conf = ['MX','US','CA','CR','HN','JM'].includes(clubEntry.assoc) ? 'NORTE' : 'UEFA';
  const pool = NAMES_BY_CONF[conf];
  const players = ROLES23.map((role, i) => {
    const fn = pool[0][hash(clubEntry.id + ':f:' + i, seed) % pool[0].length];
    const ln = pool[1][hash(clubEntry.id + ':l:' + i, seed) % pool[1].length];
    const age = 19 + (hash(clubEntry.id + ':a:' + i, seed) % 14);
    const r = Math.max(64, Math.min(89, (clubEntry.rating || 74) - (i > 10 ? 3 : 0) + (hash(clubEntry.id + ':r:' + i, seed) % 7) - 3));
    const sp = makeSynthPlayer(clubEntry.id + '_p' + i, fn + ' ' + ln, role, r, age, clubEntry.assoc || 'INT', seed);
    sp.number = i + 1;
    return sp;
  });
  return {
    id: clubEntry.id, name: clubEntry.name, abbr: clubEntry.abbr || clubEntry.name.slice(0,3).toUpperCase(),
    palette: 'cauce', style: 'balanced', color: clubEntry.color || '#38bdf8', awayColor: '#f8fafc',
    communitySlots05: SLOTS, slots43: SLOTS.map(role => ({ role })), players
  };
}

// Deterministic realistic match simulator for non-user fixtures (or simulated rounds)
function simFixtureScore(seed, fid, homeRating, awayRating, { neutral = false, allowDraw = true, directPenalties = false, firstLeg = null } = {}){
  const h = hash(fid, seed);
  const adv = neutral ? 0 : 2.2;
  const diff = (homeRating - awayRating + adv) / 14;
  const u1 = ((h % 1000) / 1000), u2 = (((h >>> 10) % 1000) / 1000);
  const lamH = Math.max(0.35, Math.min(3.4, 1.32 + diff * 0.48));
  const lamA = Math.max(0.30, Math.min(3.2, 1.18 - diff * 0.42));
  const pois = (lam, u) => {
    let p = Math.exp(-lam), s = p, k = 0;
    while (u > s && k < 6) { k++; p *= lam / k; s += p; }
    return k;
  };
  let hg = pois(lamH, u1), ag = pois(lamA, u2);
  let extraTime = false, homePenalties, awayPenalties;
  const aggH = hg + (firstLeg ? firstLeg.awayGoals : 0);
  const aggA = ag + (firstLeg ? firstLeg.homeGoals : 0);
  if ((!allowDraw || directPenalties) && aggH === aggA) {
    if (!directPenalties) {
      extraTime = true;
      const u3 = (((h >>> 20) % 100) / 100);
      if (u3 < 0.24) hg++;
      else if (u3 < 0.46) ag++;
    }
    if ((hg + (firstLeg ? firstLeg.awayGoals : 0)) === (ag + (firstLeg ? firstLeg.homeGoals : 0))) {
      const ph = hash(fid + ':pen', seed);
      const base = 3 + (ph % 3);
      if ((ph >>> 4) & 1) { homePenalties = base + 1; awayPenalties = base; }
      else { homePenalties = base; awayPenalties = base + 1; }
    }
  }
  return { homeGoals: hg, awayGoals: ag, extraTime, ...(homePenalties != null ? { homePenalties, awayPenalties } : {}) };
}

// ============================================================================
// 3. TORNEOS CONTINENTALES REALES R15.4
//    - europe-a / europe-b / europe-c: 36 clubes, 8/8/6 jornadas con restricción asociación,
//      top 8 directo, 9-24 playoff ida/vuelta, Octavos/Cuartos/Semis ida/vuelta, Final neutral
//    - north-champions: 27 clubes, 11 cruces repesca + 5 byes, Octavos/Cuartos/Semis ida/vuelta, Final neutral
//    - north-crossborder: 18 MX vs 18 US/CA, 3 jornadas (3/2/1/0 pts penales), Cuartos 4v4, Semis, Final + 3.º
// ============================================================================
const CONT_SPECS = {
  'europe-a': { id:'europe-a', region:'europe', name:'Champions de Europa', short:'Champions', format:'swiss36', leagueRounds:8, teams:36, color:'#38bdf8', prizeQual:0.08, prizeChamp:0.24 },
  'europe-b': { id:'europe-b', region:'europe', name:'Copa de Europa', short:'Europa League', format:'swiss36', leagueRounds:8, teams:36, color:'#f59e0b', prizeQual:0.05, prizeChamp:0.15 },
  'europe-c': { id:'europe-c', region:'europe', name:'Copa de Conferencias', short:'Conference', format:'swiss36', leagueRounds:6, teams:36, color:'#34d399', prizeQual:0.03, prizeChamp:0.10 },
  'north-champions': { id:'north-champions', region:'north', name:'Copa de Campeones de Norteamérica', short:'Concachampions', format:'north27', teams:27, color:'#f59e0b', prizeQual:0.07, prizeChamp:0.20 },
  'north-crossborder': { id:'north-crossborder', region:'north', name:'Copa de Fronteras (MX vs MLS)', short:'Fronteras', format:'cross18', leagueRounds:3, teams:36, color:'#38bdf8', prizeQual:0.05, prizeChamp:0.14 }
};

const EXTRA_EURO_CLUBS = [
  ['eu-psg','Sena Azul FC','FRA',85,'#1d4ed8'],['eu-bay','Baviera Rojo FC','GER',86,'#dc2626'],['eu-dor','Ruhr Dorado SC','GER',82,'#facc15'],
  ['eu-int','Lombardía Azul FC','ITA',85,'#1e40af'],['eu-mil','Lombardía Roja FC','ITA',82,'#b91c1c'],['eu-juv','Piamonte Blanco FC','ITA',82,'#e2e8f0'],
  ['eu-nap','Vesubio Celeste SC','ITA',81,'#38bdf8'],['eu-ben','Tajo Carmesí SC','POR',81,'#dc2626'],['eu-por','Duero Azul FC','POR',80,'#2563eb'],
  ['eu-spo','Lisboa Verde SC','POR',81,'#16a34a'],['eu-aja','Amstel Rojo FC','NED',79,'#dc2626'],['eu-psv','Brabante Rojo FC','NED',80,'#ef4444'],
  ['eu-fey','Mosa Sur FC','NED',78,'#dc2626'],['eu-cel','Clyde Verde FC','SCO',77,'#16a34a'],['eu-ran','Clyde Azul FC','SCO',76,'#2563eb'],
  ['eu-bru','Flandes Azul FC','BEL',77,'#1d4ed8'],['eu-sal','Alpes Norte FC','AUT',76,'#dc2626'],['eu-sha','Estepa Naranja SC','UKR',76,'#f97316'],
  ['eu-gal','Bósforo Rojo SC','TUR',78,'#dc2626'],['eu-fen','Anatolia Oro SC','TUR',77,'#facc15'],['eu-oly','Ática Puerto FC','GRE',76,'#dc2626'],
  ['eu-cop','Øresund Blanco FC','DEN',75,'#f8fafc'],['eu-pra','Moldava Rojo AC','CZE',75,'#b91c1c'],['eu-zag','Sava Azul FC','CRO',75,'#2563eb'],
  ['eu-bas','Rin Rojo FC','SUI',74,'#dc2626'],['eu-mon','Costa Blanca FC','FRA',80,'#ef4444'],['eu-lil','Norte Carmesí FC','FRA',79,'#dc2626'],
  ['eu-mar','Provenza Celeste FC','FRA',79,'#38bdf8'],['eu-lev','Renania Rojo FC','GER',84,'#dc2626'],['eu-lei','Sajonia Blanco FC','GER',82,'#f8fafc'],
  ['eu-ata','Orobia Azul FC','ITA',82,'#1d4ed8'],['eu-rom','Tíber Granate FC','ITA',80,'#991b1b'],['eu-vil','Plana Amarilla FC','ESP',80,'#facc15'],
  ['eu-soc','Cantabria Azul FC','ESP',79,'#2563eb'],['eu-bet','Guadalquivir Verde FC','ESP',78,'#16a34a'],['eu-bil','Nervión Rojo FC','ESP',80,'#dc2626']
];

const EXTRA_NORTH_CLUBS = [
  ['na-mia','Bahía Rosa FC','US',79,'#f472b6'],['na-lafc','Ángeles Dorados FC','US',78,'#facc15'],['na-clb','Ohio Atlético','US',78,'#eab308'],
  ['na-cin','Río Azul FC','US',77,'#2563eb'],['na-sea','Puget Verde FC','US',76,'#16a34a'],['na-lag','Pacífico Azul FC','US',77,'#1e3a8a'],
  ['na-nyr','Hudson Rojo FC','US',75,'#dc2626'],['na-nyc','Bahía Este FC','US',75,'#38bdf8'],['na-phi','Delaware Azul FC','US',76,'#1e40af'],
  ['na-orl','Florida Púrpura FC','US',75,'#7c3aed'],['na-atl','Georgia Rojo FC','US',75,'#b91c1c'],['na-hou','Golfo Naranja FC','US',74,'#f97316'],
  ['na-dal','Pradera Roja FC','US',74,'#dc2626'],['na-por','Oregón Pinos FC','US',74,'#15803d'],['na-aus','Colorado Verde FC','US',73,'#22c55e'],
  ['na-stl','Misuri Carmesí FC','US',74,'#e11d48'],['na-van','Cascadia Azul FC','CA',74,'#38bdf8'],['na-tor','Ontario Rojo FC','CA',74,'#dc2626'],
  ['na-mtl','San Lorenzo FC','CA',73,'#1d4ed8'],['na-sap','Valle Central SC','CR',73,'#7e22ce'],['na-ala','Alajuela Rojo SC','CR',72,'#dc2626'],
  ['na-oli','Tegucigalpa Azul FC','HN',72,'#1e40af'],['na-mot','Valle Norte FC','HN',71,'#1d4ed8'],['na-com','Altiplano Blanco FC','GT',70,'#f8fafc'],
  ['na-her','Meseta Oro SC','CR',71,'#eab308'],['na-rea','Segovia Rojo FC','NI',69,'#dc2626']
];

function getDomesticTable(s, tt){
  const ts = tt?.status?.tournaments || {};
  const main = ts.league || (ts.clausura?.regularPlayed > 0 ? ts.clausura : ts.apertura) || ts.second;
  if (main?.table?.length) return main.table;
  return Object.keys(s.foundation43 || {}).map((id, i) => ({ id, rank: i + 1, points: 0 }));
}

function getContinentalCompsForState(s){
  return s.profile === 'mx' ? ['north-champions', 'north-crossborder'] : ['europe-a', 'europe-b', 'europe-c'];
}

function buildClubPool(s, tt, compId){
  const spec = CONT_SPECS[compId];
  const tbl = getDomesticTable(s, tt);
  const assocOfLeague = lid => ({ "premier":"ENG", "laliga":"ESP", "seriea":"ITA", "bundesliga":"GER", "ligue1":"FRA", "ligamx":"MX", "mls":"US" }[lid] || (s.profile === 'mx' ? 'MX' : 'ENG'));
  const myAssoc = assocOfLeague(s.leagueId150 || (s.profile === 'mx' ? 'ligamx' : 'premier'));
  const clubs = [];
  const seen = new Set();
  const pushClub = c => { if (!seen.has(c.id)) { seen.add(c.id); clubs.push(c); } };

  // 1) Domestic clubs according to competition berths
  if (compId === 'north-crossborder') {
    for (const r of tbl.slice(0, 18)) {
      const f = s.foundation43?.[r.id];
      pushClub({ id: r.id, name: f?.name || s.world40?.clubs?.[r.id]?.name || r.id, assoc: 'MX', side: 'MX', rating: Math.round(s.world40?.clubs?.[r.id]?.foundationSquadRating || s.world40?.clubs?.[r.id]?.reputation || 74), color: f?.communityKits05?.home?.shirt || '#16a34a' });
    }
    const usPool = [];
    if (g.CTCatalog05?.clubs && !s.original14) {
      for (const c of g.CTCatalog05.clubs.filter(x => x.leagueId === 'mls')) {
        usPool.push({ id: c.id, name: c.name, assoc: 'US', side: 'USCA', rating: Math.round((c.players || []).slice(0,11).reduce((a,p)=>a+(p.rating||73),0)/Math.max(1,Math.min(11,(c.players||[]).length))), color: '#38bdf8' });
      }
    }
    for (const [id, name, assoc, rating, color] of EXTRA_NORTH_CLUBS.filter(x => x[2] === 'US' || x[2] === 'CA')) {
      usPool.push({ id, name, assoc, side: 'USCA', rating, color });
    }
    for (const c of usPool) { if (clubs.filter(x => x.side === 'USCA').length < 18) pushClub(c); }
    return clubs;
  }

  if (compId === 'north-champions') {
    // Top 6 MX clubs (always include user club if top 8 or first edition so user can experience it if qualified)
    const domSlots = tbl.slice(0, 6);
    for (const r of domSlots) {
      const f = s.foundation43?.[r.id];
      pushClub({ id: r.id, name: f?.name || s.world40?.clubs?.[r.id]?.name || r.id, assoc: 'MX', rating: Math.round(s.world40?.clubs?.[r.id]?.foundationSquadRating || 75), color: f?.communityKits05?.home?.shirt || '#f59e0b' });
    }
    if (g.CTCatalog05?.clubs && !s.original14) {
      for (const c of g.CTCatalog05.clubs.filter(x => x.leagueId === 'mls').slice(0, 10)) {
        pushClub({ id: c.id, name: c.name, assoc: 'US', rating: Math.round((c.players || []).slice(0,11).reduce((a,p)=>a+(p.rating||73),0)/Math.max(1,Math.min(11,(c.players||[]).length))), color: '#38bdf8' });
      }
    }
    for (const [id, name, assoc, rating, color] of EXTRA_NORTH_CLUBS) {
      if (clubs.length >= 27) break;
      pushClub({ id, name, assoc, rating, color });
    }
    return clubs.slice(0, 27);
  }

  // European 36-club competitions (europe-a: 1-4, europe-b: 5-6, europe-c: 7)
  const sliceRange = compId === 'europe-a' ? [0, 4] : compId === 'europe-b' ? [4, 6] : [6, 8];
  for (const r of tbl.slice(sliceRange[0], sliceRange[1])) {
    const f = s.foundation43?.[r.id];
    pushClub({ id: r.id, name: f?.name || s.world40?.clubs?.[r.id]?.name || r.id, assoc: myAssoc, rating: Math.round(s.world40?.clubs?.[r.id]?.foundationSquadRating || 78), color: f?.communityKits05?.home?.shirt || '#38bdf8' });
  }
  // Real clubs from other European leagues in CTCatalog05
  if (g.CTCatalog05?.clubs && !s.original14) {
    const otherLeagues = ["premier","laliga","seriea","bundesliga","ligue1"].filter(l => l !== (s.leagueId150 || 'premier'));
    for (const lid of otherLeagues) {
      const lClubs = g.CTCatalog05.clubs.filter(c => c.leagueId === lid)
        .map(c => ({ id: c.id, name: c.name, assoc: assocOfLeague(lid), rating: Math.round((c.players||[]).slice(0,11).reduce((a,p)=>a+(p.rating||75),0)/Math.max(1,Math.min(11,(c.players||[]).length))), color: '#38bdf8' }))
        .sort((a,b) => b.rating - a.rating);
      for (const c of lClubs.slice(sliceRange[0], sliceRange[1] + 1)) {
        if (clubs.length < 36) pushClub(c);
      }
    }
  }
  for (const [id, name, assoc, rating, color] of EXTRA_EURO_CLUBS) {
    if (clubs.length >= 36) break;
    if (assoc === myAssoc && clubs.filter(x => x.assoc === myAssoc).length >= 5) continue;
    pushClub({ id, name, assoc, rating, color });
  }
  return clubs.slice(0, 36);
}

// Generate 36-club Swiss/League phase schedule with association restriction (no same-assoc, no duplicate rival)
function generateSwiss36Rounds(clubs, numRounds, seed, compId){
  const n = clubs.length;
  const rounds = [];
  const playedPairs = new Set();
  for (let r = 0; r < numRounds; r++) {
    const order = [...clubs].sort((a,b) => hash(compId + ':r' + r + ':' + a.id, seed) - hash(compId + ':r' + r + ':' + b.id, seed));
    const used = new Set();
    const matches = [];
    for (let i = 0; i < order.length; i++) {
      const a = order[i];
      if (used.has(a.id)) continue;
      let pick = -1;
      // Pass 1: different association & not yet played
      for (let j = i + 1; j < order.length; j++) {
        const b = order[j];
        if (used.has(b.id)) continue;
        const pk = a.id < b.id ? a.id + '|' + b.id : b.id + '|' + a.id;
        if (a.assoc !== b.assoc && !playedPairs.has(pk)) { pick = j; break; }
      }
      // Pass 2: not yet played
      if (pick < 0) {
        for (let j = i + 1; j < order.length; j++) {
          const b = order[j];
          if (used.has(b.id)) continue;
          const pk = a.id < b.id ? a.id + '|' + b.id : b.id + '|' + a.id;
          if (!playedPairs.has(pk)) { pick = j; break; }
        }
      }
      // Pass 3: any remaining
      if (pick < 0) {
        for (let j = i + 1; j < order.length; j++) { if (!used.has(order[j].id)) { pick = j; break; } }
      }
      if (pick >= 0) {
        const b = order[pick];
        used.add(a.id); used.add(b.id);
        const pk = a.id < b.id ? a.id + '|' + b.id : b.id + '|' + a.id;
        playedPairs.add(pk);
        const flip = (r + i) % 2 === 1;
        matches.push({
          id: compId + ':L' + (r + 1) + ':' + matches.length,
          tournamentId: compId,
          stage: 'regular',
          round: r + 1,
          home: flip ? b.id : a.id,
          away: flip ? a.id : b.id,
          result: null
        });
      }
    }
    rounds.push(matches);
  }
  return rounds;
}

function computeSwissTable(clubs, rounds){
  const map = Object.fromEntries(clubs.map(c => [c.id, { id:c.id, name:c.name, assoc:c.assoc, rating:c.rating, p:0, w:0, d:0, l:0, gf:0, ga:0, gd:0, points:0 }]));
  for (const r of rounds) {
    for (const m of r) {
      if (!m.result) continue;
      const h = map[m.home], a = map[m.away];
      if (!h || !a) continue;
      const hg = m.result.homeGoals, ag = m.result.awayGoals;
      h.p++; a.p++; h.gf += hg; h.ga += ag; a.gf += ag; a.ga += hg;
      if (hg > ag) { h.w++; h.points += 3; a.l++; }
      else if (ag > hg) { a.w++; a.points += 3; h.l++; }
      else { h.d++; a.d++; h.points += 1; a.points += 1; }
    }
  }
  const rows = Object.values(map);
  for (const r of rows) r.gd = r.gf - r.ga;
  rows.sort((a,b) => b.points - a.points || b.gd - a.gd || b.gf - a.gf || b.w - a.w || (a.id < b.id ? -1 : 1));
  rows.forEach((r, i) => { r.rank = i + 1; });
  return rows;
}

function computeCrossTables(clubs, rounds){
  const map = Object.fromEntries(clubs.map(c => [c.id, { id:c.id, name:c.name, side:c.side, assoc:c.assoc, rating:c.rating, p:0, w:0, wp:0, lp:0, l:0, gf:0, ga:0, gd:0, points:0 }]));
  for (const r of rounds) {
    for (const m of r) {
      if (!m.result) continue;
      const h = map[m.home], a = map[m.away];
      if (!h || !a) continue;
      const hg = m.result.homeGoals, ag = m.result.awayGoals;
      h.p++; a.p++; h.gf += hg; h.ga += ag; a.gf += ag; a.ga += hg;
      if (hg > ag) { h.w++; h.points += 3; a.l++; }
      else if (ag > hg) { a.w++; a.points += 3; h.l++; }
      else {
        const hp = m.result.homePenalties ?? 4, ap = m.result.awayPenalties ?? 3;
        if (hp > ap) { h.wp++; h.points += 2; a.lp++; a.points += 1; }
        else { a.wp++; a.points += 2; h.lp++; h.points += 1; }
      }
    }
  }
  const sortFn = (a,b) => b.points - a.points || b.gd - a.gd || b.gf - a.gf || (a.id < b.id ? -1 : 1);
  const mx = Object.values(map).filter(x => x.side === 'MX').sort(sortFn);
  const us = Object.values(map).filter(x => x.side === 'USCA').sort(sortFn);
  mx.forEach((r, i) => { r.rank = i + 1; });
  us.forEach((r, i) => { r.rank = i + 1; });
  return { mx, us };
}

function tieWinner(tie){
  if (tie.single) {
    const r = tie.leg1?.result;
    if (!r) return null;
    if (r.homeGoals !== r.awayGoals) return r.homeGoals > r.awayGoals ? tie.leg1.home : tie.leg1.away;
    return (r.homePenalties ?? 0) > (r.awayPenalties ?? 0) ? tie.leg1.home : tie.leg1.away;
  }
  const r1 = tie.leg1?.result, r2 = tie.leg2?.result;
  if (!r1 || !r2) return null;
  const aGoals = r1.homeGoals + r2.awayGoals;
  const bGoals = r1.awayGoals + r2.homeGoals;
  if (aGoals !== bGoals) return aGoals > bGoals ? tie.leg1.home : tie.leg1.away;
  return (r2.homePenalties ?? 0) > (r2.awayPenalties ?? 0) ? tie.leg2.home : tie.leg2.away;
}

function makeTwoLegTie(compId, stage, slot, aId, bId){
  return {
    id: compId + ':' + stage + ':' + slot,
    single: false,
    leg1: { id: compId + ':' + stage + ':' + slot + ':1', tournamentId: compId, stage, round: 1, leg: 1, home: aId, away: bId, result: null },
    leg2: { id: compId + ':' + stage + ':' + slot + ':2', tournamentId: compId, stage, round: 2, leg: 2, home: bId, away: aId, result: null },
    winner: null
  };
}
function makeSingleTie(compId, stage, slot, aId, bId, neutral = true){
  return {
    id: compId + ':' + stage + ':' + slot,
    single: true,
    leg1: { id: compId + ':' + stage + ':' + slot + ':1', tournamentId: compId, stage, round: 1, leg: 1, home: aId, away: bId, neutral50: neutral, result: null },
    winner: null
  };
}

function ensureContinental(s, tt, compId){
  s.continental154 ??= {};
  const key = compId + ':' + s.year;
  if (s.continental154[key]) return s.continental154[key];
  const spec = CONT_SPECS[compId];
  if (!spec) return null;
  const clubs = buildClubPool(s, tt, compId);
  const seed = (s.seed || 42) ^ (s.year * 131);
  let ed;
  if (spec.format === 'swiss36') {
    const rounds = generateSwiss36Rounds(clubs, spec.leagueRounds, seed, compId);
    ed = { key, compId, year: s.year, format: 'swiss36', phase: 'league', leagueRound: 0, clubs, rounds, ko: {}, champion: null, runnerUp: null, thirdPlace: null };
  } else if (spec.format === 'north27') {
    const byes = clubs.slice(0, 5).map(c => c.id);
    const rest = clubs.slice(5, 27);
    const repTies = [];
    for (let i = 0; i < 11; i++) repTies.push(makeTwoLegTie(compId, 'repesca', i, rest[i].id, rest[21 - i].id));
    ed = { key, compId, year: s.year, format: 'north27', phase: 'repesca', clubs, byes, ko: { repesca: repTies }, champion: null, runnerUp: null };
  } else {
    // north-crossborder: 18 MX vs 18 US/CA, 3 cross rounds
    const mx = clubs.filter(c => c.side === 'MX'), us = clubs.filter(c => c.side === 'USCA');
    const rounds = [0, 1, 2].map(r => mx.map((mClub, i) => {
      const uClub = us[(i + r * 5) % us.length];
      return { id: compId + ':G' + (r + 1) + ':' + i, tournamentId: compId, stage: 'regular', round: r + 1, home: r % 2 === 0 ? mClub.id : uClub.id, away: r % 2 === 0 ? uClub.id : mClub.id, directPenalties: true, result: null };
    }));
    ed = { key, compId, year: s.year, format: 'cross18', phase: 'league', leagueRound: 0, clubs, rounds, ko: {}, champion: null, runnerUp: null, thirdPlace: null };
  }
  s.continental154[key] = ed;
  return ed;
}

function getActiveContinentalFixtures(ed){
  if (!ed || ed.champion) return [];
  if (ed.phase === 'league') return ed.rounds[ed.leagueRound] || [];
  const ties = ed.ko[ed.phase] || [];
  const out = [];
  for (const t of ties) {
    if (!t.leg1.result) out.push({ match: t.leg1, tie: t, leg: 1 });
    else if (!t.single && !t.leg2.result) out.push({ match: t.leg2, tie: t, leg: 2 });
  }
  return out;
}

function findUserPendingContinental(ed, clubId){
  if (!ed || ed.champion) return null;
  if (ed.phase === 'league') {
    const m = (ed.rounds[ed.leagueRound] || []).find(x => !x.result && (x.home === clubId || x.away === clubId));
    return m ? { match: m, tie: null, leg: 1, stage: 'Fase de liga · J' + (ed.leagueRound + 1) } : null;
  }
  const list = getActiveContinentalFixtures(ed);
  const hit = list.find(x => x.match.home === clubId || x.match.away === clubId);
  if (!hit) return null;
  const stageNames = { playoff:'Playoff', repesca:'Primera ronda', r16:'Octavos de final', qf:'Cuartos de final', sf:'Semifinales', final:'Final', third:'3.er puesto' };
  const legTxt = hit.tie.single ? 'Partido único' : (hit.leg === 1 ? 'Ida' : 'Vuelta');
  return { ...hit, stage: (stageNames[ed.phase] || ed.phase) + ' · ' + legTxt };
}

function advanceContinentalPhaseIfReady(ed, s){
  if (!ed || ed.champion) return;
  if (ed.phase === 'league') {
    const cur = ed.rounds[ed.leagueRound] || [];
    if (cur.some(m => !m.result)) return;
    if (ed.leagueRound + 1 < ed.rounds.length) { ed.leagueRound++; return; }
    if (ed.format === 'swiss36') {
      const tbl = computeSwissTable(ed.clubs, ed.rounds);
      ed.top8 = tbl.slice(0, 8).map(x => x.id);
      const po = tbl.slice(8, 24).map(x => x.id);
      ed.ko.playoff = [];
      for (let i = 0; i < 8; i++) ed.ko.playoff.push(makeTwoLegTie(ed.compId, 'playoff', i, po[15 - i], po[i]));
      ed.phase = 'playoff';
    } else if (ed.format === 'cross18') {
      const { mx, us } = computeCrossTables(ed.clubs, ed.rounds);
      ed.ko.qf = [0,1,2,3].map(i => makeSingleTie(ed.compId, 'qf', i, mx[i].id, us[3 - i].id, true));
      ed.phase = 'qf';
    }
    return;
  }
  const ties = ed.ko[ed.phase] || [];
  for (const t of ties) if (!t.winner) t.winner = tieWinner(t);
  if (ties.some(t => !t.winner)) return;
  const winners = ties.map(t => t.winner);
  const losers = ties.map(t => t.winner === t.leg1.home ? t.leg1.away : t.leg1.home);
  if (ed.phase === 'playoff') {
    ed.ko.r16 = [0,1,2,3,4,5,6,7].map(i => makeTwoLegTie(ed.compId, 'r16', i, winners[i], ed.top8[i]));
    ed.phase = 'r16';
  } else if (ed.phase === 'repesca') {
    const r16Teams = [...ed.byes, ...winners];
    ed.ko.r16 = [0,1,2,3,4,5,6,7].map(i => makeTwoLegTie(ed.compId, 'r16', i, r16Teams[15 - i], r16Teams[i]));
    ed.phase = 'r16';
  } else if (ed.phase === 'r16') {
    ed.ko.qf = [0,1,2,3].map(i => makeTwoLegTie(ed.compId, 'qf', i, winners[i * 2], winners[i * 2 + 1]));
    ed.phase = 'qf';
  } else if (ed.phase === 'qf') {
    const single = ed.format === 'cross18';
    ed.ko.sf = [0,1].map(i => single ? makeSingleTie(ed.compId, 'sf', i, winners[i * 2], winners[i * 2 + 1], true) : makeTwoLegTie(ed.compId, 'sf', i, winners[i * 2], winners[i * 2 + 1]));
    ed.phase = 'sf';
  } else if (ed.phase === 'sf') {
    ed.ko.final = [makeSingleTie(ed.compId, 'final', 0, winners[0], winners[1], true)];
    if (ed.format === 'cross18') ed.ko.third = [makeSingleTie(ed.compId, 'third', 0, losers[0], losers[1], true)];
    ed.phase = 'final';
  } else if (ed.phase === 'final') {
    if (ed.ko.third?.[0] && !ed.ko.third[0].winner) {
      const m3 = ed.ko.third[0].leg1;
      const byId = Object.fromEntries(ed.clubs.map(c => [c.id, c]));
      m3.result = simFixtureScore(s.seed + 77, m3.id, byId[m3.home]?.rating || 74, byId[m3.away]?.rating || 74, { neutral: true, allowDraw: false });
      ed.ko.third[0].winner = tieWinner(ed.ko.third[0]);
      ed.thirdPlace = ed.ko.third[0].winner;
    }
    ed.champion = winners[0];
    ed.runnerUp = losers[0];
    s.intlArchive151 ??= [];
    const champClub = ed.clubs.find(c => c.id === ed.champion);
    if (!s.intlArchive151.some(x => x.key === ed.key)) {
      s.intlArchive151.push({ key: ed.key, competition: ed.compId, year: ed.year, champion: ed.champion, championName: champClub?.name || ed.champion });
    }
  }
}

function simulateRestOfContinentalRound(ed, s){
  if (!ed || ed.champion) return;
  const byId = Object.fromEntries(ed.clubs.map(c => [c.id, c]));
  if (ed.phase === 'league') {
    const cur = ed.rounds[ed.leagueRound] || [];
    for (const m of cur) {
      if (m.result) continue;
      m.result = simFixtureScore(s.seed + ed.year * 17, m.id, byId[m.home]?.rating || 74, byId[m.away]?.rating || 74, {
        neutral: false, allowDraw: !m.directPenalties, directPenalties: !!m.directPenalties
      });
    }
  } else {
    const active = getActiveContinentalFixtures(ed);
    for (const item of active) {
      const m = item.match;
      if (m.result) continue;
      const isSecond = !item.tie.single && item.leg === 2;
      const isSingle = item.tie.single;
      m.result = simFixtureScore(s.seed + ed.year * 31, m.id, byId[m.home]?.rating || 74, byId[m.away]?.rating || 74, {
        neutral: !!m.neutral50,
        allowDraw: !(isSingle || isSecond),
        firstLeg: isSecond ? item.tie.leg1.result : null
      });
    }
  }
  advanceContinentalPhaseIfReady(ed, s);
}

// ============================================================================
// 4. MUNDIAL REAL DE 32 SELECCIONES (8 GRUPOS A-H + OCTAVOS FIJOS → FINAL + 3.º)
// ============================================================================
const GROUP_LETTERS = ['A','B','C','D','E','F','G','H'];
const GROUP_PAIRINGS = [[[0,1],[2,3]], [[0,2],[1,3]], [[0,3],[1,2]]];

function createWorldCupEdition(s, userCode){
  const editionYear = s.year >= 2026 ? s.year : 2026;
  const seed = (s.seed || 42) ^ (editionYear * 4099);
  // Seeded pots (4 pots of 8 by rating)
  const sorted = [...WORLD_TEAMS].sort((a,b) => b.rating - a.rating || (a.code < b.code ? -1 : 1));
  const pots = [0,1,2,3].map(pi => sorted.slice(pi * 8, pi * 8 + 8).sort((a,b) => hash('pot:' + pi + ':' + a.code, seed) - hash('pot:' + pi + ':' + b.code, seed)));
  const groups = {};
  GROUP_LETTERS.forEach((L, gi) => {
    const teams = pots.map(p => p[gi].code);
    const rounds = GROUP_PAIRINGS.map((pairs, ri) => pairs.map(([a, b], mi) => ({
      id: 'wc:' + editionYear + ':' + L + ':R' + (ri + 1) + ':' + mi,
      tournamentId: 'world-cup',
      stage: 'group',
      group: L,
      round: ri + 1,
      home: teams[a],
      away: teams[b],
      neutral50: true,
      result: null
    })));
    groups[L] = { letter: L, teams, rounds };
  });
  return {
    edition: editionYear,
    userCode: WORLD_BY_CODE[userCode] ? userCode : (s.profile === 'mx' ? 'MEX' : 'ENG'),
    phase: 'groups', // groups -> r16 -> qf -> sf -> finals -> done
    groupRound: 0,
    groups,
    ko: { r16: [], qf: [], sf: [], third: null, final: null },
    scorers: {},
    champion: null,
    runnerUp: null,
    thirdPlace: null,
    topScorer: null
  };
}

function computeGroupTable(grp){
  const rows = Object.fromEntries(grp.teams.map(code => [code, { code, p:0, w:0, d:0, l:0, gf:0, ga:0, gd:0, points:0 }]));
  const h2h = {};
  for (const r of grp.rounds) {
    for (const m of r) {
      if (!m.result) continue;
      const h = rows[m.home], a = rows[m.away];
      const hg = m.result.homeGoals, ag = m.result.awayGoals;
      h.p++; a.p++; h.gf += hg; h.ga += ag; a.gf += ag; a.ga += hg;
      if (hg > ag) { h.w++; h.points += 3; a.l++; h2h[m.home + '|' + m.away] = 1; h2h[m.away + '|' + m.home] = -1; }
      else if (ag > hg) { a.w++; a.points += 3; h.l++; h2h[m.home + '|' + m.away] = -1; h2h[m.away + '|' + m.home] = 1; }
      else { h.d++; a.d++; h.points += 1; a.points += 1; h2h[m.home + '|' + m.away] = 0; h2h[m.away + '|' + m.home] = 0; }
    }
  }
  const list = Object.values(rows);
  for (const r of list) r.gd = r.gf - r.ga;
  // Tie-break: points -> GD -> GF -> head-to-head -> code
  list.sort((a,b) => b.points - a.points || b.gd - a.gd || b.gf - a.gf || (h2h[b.code + '|' + a.code] || 0) || (a.code < b.code ? -1 : 1));
  return list;
}

function wcWinner(m){
  if (!m?.result) return null;
  const r = m.result;
  if (r.homeGoals !== r.awayGoals) return r.homeGoals > r.awayGoals ? m.home : m.away;
  return (r.homePenalties ?? 0) > (r.awayPenalties ?? 0) ? m.home : m.away;
}

function wcLoser(m){
  const w = wcWinner(m);
  return w ? (w === m.home ? m.away : m.home) : null;
}

function findUserPendingWorldCup(wc){
  if (!wc || wc.phase === 'done') return null;
  const u = wc.userCode;
  if (wc.phase === 'groups') {
    for (const L of GROUP_LETTERS) {
      const m = (wc.groups[L].rounds[wc.groupRound] || []).find(x => !x.result && (x.home === u || x.away === u));
      if (m) return { match: m, stage: 'Grupo ' + L + ' · J' + (wc.groupRound + 1), knockout: false };
    }
    return null;
  }
  if (wc.phase === 'finals') {
    if (wc.ko.third && !wc.ko.third.result && (wc.ko.third.home === u || wc.ko.third.away === u)) return { match: wc.ko.third, stage: '3.er puesto', knockout: true };
    if (wc.ko.final && !wc.ko.final.result && (wc.ko.final.home === u || wc.ko.final.away === u)) return { match: wc.ko.final, stage: 'Gran Final', knockout: true };
    return null;
  }
  const m = (wc.ko[wc.phase] || []).find(x => !x.result && (x.home === u || x.away === u));
  const labels = { r16:'Octavos de final', qf:'Cuartos de final', sf:'Semifinales' };
  return m ? { match: m, stage: labels[wc.phase] || wc.phase, knockout: true } : null;
}

function recordWorldCupScorers(wc, match, s){
  if (!match.result) return;
  if (Array.isArray(match.result.scorers) && match.result.scorers.length) {
    for (const sc of match.result.scorers) {
      const key = sc.playerName + ' (' + (sc.clubId || '').replace(/^wc:/,'') + ')';
      wc.scorers[key] = (wc.scorers[key] || 0) + 1;
    }
    return;
  }
  // R15.4 · Goleadores simulados tomados de la convocatoria real de la selección (nombres coherentes con el país)
  for (const [code, gCount] of [[match.home, match.result.homeGoals], [match.away, match.result.awayGoals]]) {
    if (!gCount) continue;
    const meta = WORLD_BY_CODE[code] || WORLD_TEAMS[0];
    const pool = namePoolForNation(code, meta.conf);
    let squadNames = [];
    try {
      const sq = buildNationalSquad(s, code);
      squadNames = (sq.players || []).filter(p => p.role !== 'GK' && ['ST','LW','RW','AM','CM'].includes(p.role)).map(p => p.name).filter(Boolean);
      if (squadNames.length < 3) squadNames = (sq.players || []).filter(p => p.role !== 'GK').map(p => p.name).filter(Boolean);
    } catch (_) { squadNames = []; }
    for (let i = 0; i < gCount; i++) {
      const h = hash(match.id + ':' + code + ':' + i, s.seed || 42);
      let pname;
      if (squadNames.length) {
        const span = Math.max(1, Math.min(squadNames.length, 6));
        const idx = (h % 10) < 7 ? h % Math.max(1, Math.ceil(span / 2)) : h % span;
        pname = squadNames[idx];
      } else {
        const idx = h % pool[0].length;
        pname = pool[0][idx] + ' ' + pool[1][(idx + hash(code, 7)) % pool[1].length];
      }
      const key = pname + ' (' + code + ')';
      wc.scorers[key] = (wc.scorers[key] || 0) + 1;
    }
  }
}

function advanceWorldCupIfReady(wc, s){
  if (!wc || wc.phase === 'done') return;
  if (wc.phase === 'groups') {
    const pending = GROUP_LETTERS.some(L => (wc.groups[L].rounds[wc.groupRound] || []).some(m => !m.result));
    if (pending) return;
    if (wc.groupRound < 2) { wc.groupRound++; return; }
    // Fixed Round of 16 bracket: 1A-2B, 1B-2A, 1C-2D, 1D-2C, 1E-2F, 1F-2E, 1G-2H, 1H-2G
    const top = {};
    for (const L of GROUP_LETTERS) top[L] = computeGroupTable(wc.groups[L]);
    const pairs = [
      [top.A[0].code, top.B[1].code], [top.C[0].code, top.D[1].code],
      [top.E[0].code, top.F[1].code], [top.G[0].code, top.H[1].code],
      [top.B[0].code, top.A[1].code], [top.D[0].code, top.C[1].code],
      [top.F[0].code, top.E[1].code], [top.H[0].code, top.G[1].code]
    ];
    wc.ko.r16 = pairs.map(([h, a], i) => ({ id:'wc:'+wc.edition+':R16:'+i, tournamentId:'world-cup', stage:'r16', round:1, home:h, away:a, neutral50:true, result:null }));
    wc.phase = 'r16';
    return;
  }
  if (wc.phase === 'r16') {
    if (wc.ko.r16.some(m => !m.result)) return;
    const w = wc.ko.r16.map(wcWinner);
    wc.ko.qf = [0,1,2,3].map(i => ({ id:'wc:'+wc.edition+':QF:'+i, tournamentId:'world-cup', stage:'qf', round:2, home:w[i*2], away:w[i*2+1], neutral50:true, result:null }));
    wc.phase = 'qf';
    return;
  }
  if (wc.phase === 'qf') {
    if (wc.ko.qf.some(m => !m.result)) return;
    const w = wc.ko.qf.map(wcWinner);
    wc.ko.sf = [0,1].map(i => ({ id:'wc:'+wc.edition+':SF:'+i, tournamentId:'world-cup', stage:'sf', round:3, home:w[i*2], away:w[i*2+1], neutral50:true, result:null }));
    wc.phase = 'sf';
    return;
  }
  if (wc.phase === 'sf') {
    if (wc.ko.sf.some(m => !m.result)) return;
    const w = wc.ko.sf.map(wcWinner), l = wc.ko.sf.map(wcLoser);
    wc.ko.third = { id:'wc:'+wc.edition+':3RD:0', tournamentId:'world-cup', stage:'third', round:4, home:l[0], away:l[1], neutral50:true, result:null };
    wc.ko.final = { id:'wc:'+wc.edition+':FIN:0', tournamentId:'world-cup', stage:'final', round:4, home:w[0], away:w[1], neutral50:true, result:null };
    wc.phase = 'finals';
    return;
  }
  if (wc.phase === 'finals') {
    if (!wc.ko.third?.result || !wc.ko.final?.result) return;
    wc.champion = wcWinner(wc.ko.final);
    wc.runnerUp = wcLoser(wc.ko.final);
    wc.thirdPlace = wcWinner(wc.ko.third);
    const scList = Object.entries(wc.scorers || {}).sort((a,b) => b[1] - a[1]);
    wc.topScorer = scList[0] ? { name: scList[0][0], goals: scList[0][1] } : null;
    wc.phase = 'done';
    s.worldCupArchive154 ??= [];
    if (!s.worldCupArchive154.some(x => x.edition === wc.edition)) {
      s.worldCupArchive154.push({
        edition: wc.edition,
        champion: wc.champion,
        runnerUp: wc.runnerUp,
        thirdPlace: wc.thirdPlace,
        topScorer: wc.topScorer,
        userCode: wc.userCode
      });
    }
    if (wc.champion === wc.userCode) {
      s.intlArchive151 ??= [];
      const k = 'world-cup:' + wc.edition;
      if (!s.intlArchive151.some(x => x.key === k)) {
        s.intlArchive151.push({ key: k, competition: 'nations141', year: wc.edition, champion: s.clubId, championName: WORLD_BY_CODE[wc.champion]?.name || wc.champion });
      }
    }
  }
}

function simulateRestOfWorldCupRound(wc, s){
  if (!wc || wc.phase === 'done') return;
  const ratingOf = code => WORLD_BY_CODE[code]?.rating || 75;
  if (wc.phase === 'groups') {
    for (const L of GROUP_LETTERS) {
      for (const m of (wc.groups[L].rounds[wc.groupRound] || [])) {
        if (m.result) continue;
        m.result = simFixtureScore((s.seed || 42) + wc.edition * 13, m.id, ratingOf(m.home), ratingOf(m.away), { neutral: true, allowDraw: true });
        recordWorldCupScorers(wc, m, s);
      }
    }
  } else if (wc.phase === 'finals') {
    for (const m of [wc.ko.third, wc.ko.final]) {
      if (!m || m.result) continue;
      m.result = simFixtureScore((s.seed || 42) + wc.edition * 29, m.id, ratingOf(m.home), ratingOf(m.away), { neutral: true, allowDraw: false });
      recordWorldCupScorers(wc, m, s);
    }
  } else {
    for (const m of (wc.ko[wc.phase] || [])) {
      if (m.result) continue;
      m.result = simFixtureScore((s.seed || 42) + wc.edition * 23, m.id, ratingOf(m.home), ratingOf(m.away), { neutral: true, allowDraw: false });
      recordWorldCupScorers(wc, m, s);
    }
  }
  advanceWorldCupIfReady(wc, s);
}

// ============================================================================
// 5. RENDER UI (DISEÑO UNIFORME KAISER OSCURO / TINTA / DORADO, 390px + 1366px)
// ============================================================================
function fmtScore(res){
  if (!res) return 'vs';
  const pen = res.homePenalties != null ? ' (' + res.homePenalties + '–' + res.awayPenalties + ' p.)' : (res.extraTime ? ' (t.e.)' : '');
  return res.homeGoals + '–' + res.awayGoals + pen;
}

function renderTieCard(t, nameOf, myId){
  const a = t.leg1.home, b = t.leg1.away;
  const mine = a === myId || b === myId;
  const w = t.winner;
  if (t.single) {
    return '<div class="ct154-tie'+(mine?' is-mine':'')+'">'
      + '<div class="ct154-tie-row'+(w===a?' is-win':'')+'"><span>'+esc(nameOf(a))+'</span><b>'+(t.leg1.result?t.leg1.result.homeGoals:'—')+'</b></div>'
      + '<div class="ct154-tie-row'+(w===b?' is-win':'')+'"><span>'+esc(nameOf(b))+'</span><b>'+(t.leg1.result?t.leg1.result.awayGoals:'—')+'</b></div>'
      + (t.leg1.result?.homePenalties!=null?'<small class="ct154-pen">Penales '+t.leg1.result.homePenalties+'–'+t.leg1.result.awayPenalties+'</small>':(t.leg1.result?.extraTime?'<small class="ct154-pen">Prórroga 120′</small>':''))
      + '</div>';
  }
  const r1 = t.leg1.result, r2 = t.leg2?.result;
  const gA = (r1 ? r1.homeGoals : 0) + (r2 ? r2.awayGoals : 0);
  const gB = (r1 ? r1.awayGoals : 0) + (r2 ? r2.homeGoals : 0);
  const legsTxt = (r1 ? 'Ida ' + r1.homeGoals + '–' + r1.awayGoals : 'Ida pend.') + ' · ' + (r2 ? 'Vta ' + r2.homeGoals + '–' + r2.awayGoals : 'Vta pend.');
  return '<div class="ct154-tie'+(mine?' is-mine':'')+'">'
    + '<div class="ct154-tie-row'+(w===a?' is-win':'')+'"><span>'+esc(nameOf(a))+'</span><b>'+(r1||r2?gA:'—')+'</b></div>'
    + '<div class="ct154-tie-row'+(w===b?' is-win':'')+'"><span>'+esc(nameOf(b))+'</span><b>'+(r1||r2?gB:'—')+'</b></div>'
    + '<small class="ct154-pen">'+esc(legsTxt)+(r2?.homePenalties!=null?' · Pen '+r2.homePenalties+'–'+r2.awayPenalties:'')+'</small>'
    + '</div>';
}

function renderContinentalSection(s, tt, locale = 'es'){
  const comps = getContinentalCompsForState(s);
  const activeId = comps.includes(s.activeCont154) ? s.activeCont154 : comps[0];
  const ed = ensureContinental(s, tt, activeId);
  const spec = CONT_SPECS[activeId];
  const byId = Object.fromEntries(ed.clubs.map(c => [c.id, c]));
  const nameOf = id => byId[id]?.name || s.foundation43?.[id]?.name || id;
  const inTournament = ed.clubs.some(c => c.id === s.clubId);
  const pendingUser = findUserPendingContinental(ed, s.clubId);

  const tabs = '<div class="ct154-tabs" role="tablist">' + comps.map(cid => {
    const sp = CONT_SPECS[cid];
    return '<button type="button" class="ct154-tab'+(cid===activeId?' is-active':'')+'" data-ct154-cont-tab="'+esc(cid)+'">'+esc(sp.short)+'</button>';
  }).join('') + '</div>';

  // Action bar
  let actionBar = '';
  if (ed.champion) {
    actionBar = '<div class="ct154-champ-banner"><span>🏆 CAMPEÓN '+ed.year+'</span><strong>'+esc(nameOf(ed.champion))+'</strong><small>Subcampeón: '+esc(nameOf(ed.runnerUp))+(ed.thirdPlace?' · 3.º: '+esc(nameOf(ed.thirdPlace)):'')+'</small></div>';
  } else {
    const phaseMap = { league:'Fase de liga · Jornada '+(ed.leagueRound+1)+'/'+(ed.rounds?.length||1), playoff:'Playoff ida/vuelta (9.º–24.º)', repesca:'Primera ronda (ida/vuelta)', r16:'Octavos de final', qf:'Cuartos de final', sf:'Semifinales', final:'Final única (sede neutral)' };
    const playBtn = pendingUser
      ? '<button type="button" class="ct154-btn is-gold" data-ct154-cont-play="'+esc(activeId)+'">⚽ Jugar en cancha · '+esc(nameOf(pendingUser.match.home))+' vs '+esc(nameOf(pendingUser.match.away))+'</button>'
      : '';
    const simBtn = '<button type="button" class="ct154-btn" data-ct154-cont-sim="'+esc(activeId)+'">Simular jornada actual</button>';
    actionBar = '<div class="ct154-action-bar"><div><small>'+esc(spec.name)+' · '+ed.year+'</small><h4>'+esc(phaseMap[ed.phase]||ed.phase)+'</h4><p>'+(inTournament ? 'Tu club compite en el cuadro real.' : 'Tu club no clasificó esta edición · puedes seguir y consultar todo el cuadro real.')+'</p></div><div class="ct154-actions">'+playBtn+simBtn+'</div></div>';
  }

  // Content body
  let body = '';
  if (ed.format === 'swiss36') {
    const tbl = computeSwissTable(ed.clubs, ed.rounds);
    body += '<div class="ct154-legend"><span class="is-green">1.º–8.º Octavos directo</span><span class="is-amber">9.º–24.º Playoff ida/vuelta</span><span class="is-muted">25.º–36.º Eliminados</span></div>';
    body += '<div class="ct154-table-wrap"><table class="ct154-table"><thead><tr><th>#</th><th>Club</th><th>Asoc.</th><th>PJ</th><th>G</th><th>E</th><th>P</th><th>DG</th><th>Pts</th></tr></thead><tbody>'
      + tbl.map(r => {
        const zone = r.rank <= 8 ? 'is-green' : r.rank <= 24 ? 'is-amber' : 'is-out';
        const mine = r.id === s.clubId ? ' is-mine' : '';
        return '<tr class="'+zone+mine+'"><td><b>'+r.rank+'</b></td><td>'+clubBadgeSvg(r.name, byId[r.id]?.color)+'<span>'+esc(r.name)+'</span></td><td><small>'+esc(r.assoc)+'</small></td><td>'+r.p+'</td><td>'+r.w+'</td><td>'+r.d+'</td><td>'+r.l+'</td><td>'+(r.gd>0?'+':'')+r.gd+'</td><td><b>'+r.points+'</b></td></tr>';
      }).join('')
      + '</tbody></table></div>';
  } else if (ed.format === 'cross18') {
    const { mx, us } = computeCrossTables(ed.clubs, ed.rounds);
    const drawHalf = (title, rows) => '<div class="ct154-card"><h5>'+esc(title)+' <small>(Top 4 a Cuartos · 3/2/1/0 pts)</small></h5><div class="ct154-table-wrap"><table class="ct154-table"><thead><tr><th>#</th><th>Club</th><th>PJ</th><th>G</th><th>GP</th><th>PP</th><th>DG</th><th>Pts</th></tr></thead><tbody>'
      + rows.map(r => '<tr class="'+(r.rank<=4?'is-green':'is-out')+(r.id===s.clubId?' is-mine':'')+'"><td><b>'+r.rank+'</b></td><td>'+clubBadgeSvg(r.name, byId[r.id]?.color)+'<span>'+esc(r.name)+'</span></td><td>'+r.p+'</td><td>'+r.w+'</td><td>'+r.wp+'</td><td>'+r.lp+'</td><td>'+(r.gd>0?'+':'')+r.gd+'</td><td><b>'+r.points+'</b></td></tr>').join('')
      + '</tbody></table></div></div>';
    body += '<div class="ct154-two-col">' + drawHalf('Tabla División Sur (18)', mx) + drawHalf('Tabla División Norte (18)', us) + '</div>';
  }

  // Knockout bracket (whenever KO stages exist)
  const koOrder = [
    ['repesca','Primera ronda (22 clubes + 5 byes)'],
    ['playoff','Playoff (9.º–24.º · ida/vuelta)'],
    ['r16','Octavos de final'],
    ['qf','Cuartos de final'],
    ['sf','Semifinales'],
    ['final','Final única (sede neutral)'],
    ['third','3.er puesto']
  ].filter(([k]) => ed.ko[k]?.length);

  if (koOrder.length) {
    body += '<div class="ct154-ko-grid">' + koOrder.map(([k, title]) =>
      '<div class="ct154-ko-col"><h5>'+esc(title)+'</h5>' + ed.ko[k].map(t => renderTieCard(t, nameOf, s.clubId)).join('') + '</div>'
    ).join('') + '</div>';
  }

  // Also show current round matches preview in league phase
  if (ed.phase === 'league') {
    const cur = ed.rounds[ed.leagueRound] || [];
    const mineFirst = [...cur].sort((a,b) => Number(b.home===s.clubId||b.away===s.clubId) - Number(a.home===s.clubId||a.away===s.clubId));
    body += '<details class="ct154-details"><summary>Partidos de la Jornada '+(ed.leagueRound+1)+' ('+cur.length+' encuentros)</summary><div class="ct154-fixtures-grid">'
      + mineFirst.map(m => '<div class="ct154-fix'+((m.home===s.clubId||m.away===s.clubId)?' is-mine':'')+'"><span>'+esc(nameOf(m.home))+'</span><b>'+esc(fmtScore(m.result))+'</b><span>'+esc(nameOf(m.away))+'</span></div>').join('')
      + '</div></details>';
  }

  return '<section class="ct154-panel" data-ct154-continental>'+tabs+actionBar+body+'</section>';
}

function renderWorldCupSection(s, locale = 'es'){
  const wc = s.worldCup154;
  const archive = s.worldCupArchive154 || [];

  // Selector / launch screen if no edition active yet
  if (!wc) {
    const defaultCode = s.profile === 'mx' ? 'MEX' : 'ENG';
    const opts = WORLD_TEAMS.map(t => '<option value="'+t.code+'"'+(t.code===defaultCode?' selected':'')+'>'+esc(t.name)+' ('+t.conf+' · OVR '+t.rating+')</option>').join('');
    const histHtml = archive.length
      ? '<div class="ct154-card"><h5>Palmarés histórico del Mundial</h5><ul class="ct154-hist">'+archive.map(a => '<li><b>'+a.edition+'</b> '+wcFlagSvg(a.champion)+' <strong>'+esc(WORLD_BY_CODE[a.champion]?.name||a.champion)+'</strong> <small>Sub: '+esc(WORLD_BY_CODE[a.runnerUp]?.name||a.runnerUp)+' · 3.º: '+esc(WORLD_BY_CODE[a.thirdPlace]?.name||a.thirdPlace)+(a.topScorer?' · Goleador: '+esc(a.topScorer.name)+' ('+a.topScorer.goals+')':'')+'</small></li>').join('')+'</ul></div>'
      : '';
    return '<section class="ct154-panel" data-ct154-wc>'
      + '<div class="ct154-action-bar"><div><small>COPA DEL MUNDO · CICLO DE 4 AÑOS · 32 SELECCIONES</small><h4>Mundial Real de 32 Selecciones (8 grupos A–H + Eliminación directa)</h4><p>Elige tu selección nacional (UEFA, CONMEBOL, NORTE, CAF, AFC u OFC), dirige tus partidos en cancha real con plantillas de 23 jugadores, prórroga de 30′ y tanda de penales preestablecida.</p></div>'
      + '<div class="ct154-wc-pick"><select data-ct154-wc-select aria-label="Selección nacional">'+opts+'</select><button type="button" class="ct154-btn is-gold" data-ct154-wc-start>🏆 Abrir Mundial '+(s.year>=2026?s.year:2026)+'</button></div></div>'
      + '<div class="ct154-flags-showcase">'+WORLD_TEAMS.map(t => '<span class="ct154-flag-chip">'+wcFlagSvg(t.code)+'<b>'+t.code+'</b><small>'+esc(t.name)+'</small></span>').join('')+'</div>'
      + histHtml
      + '</section>';
  }

  const uMeta = WORLD_BY_CODE[wc.userCode] || WORLD_TEAMS[0];
  const pendingUser = findUserPendingWorldCup(wc);
  const phaseLabels = { groups:'Fase de grupos · Jornada '+(wc.groupRound+1)+'/3', r16:'Octavos de final (sede neutral)', qf:'Cuartos de final', sf:'Semifinales', finals:'Final y 3.er puesto', done:'Edición concluida' };

  let topBar = '';
  if (wc.phase === 'done') {
    topBar = '<div class="ct154-champ-banner"><span>🏆 CAMPEÓN DEL MUNDO '+wc.edition+'</span><strong>'+wcFlagSvg(wc.champion)+' '+esc(WORLD_BY_CODE[wc.champion]?.name||wc.champion)+'</strong><small>Subcampeón: '+esc(WORLD_BY_CODE[wc.runnerUp]?.name||wc.runnerUp)+' · 3.º: '+esc(WORLD_BY_CODE[wc.thirdPlace]?.name||wc.thirdPlace)+(wc.topScorer?' · Bota de Oro: '+esc(wc.topScorer.name)+' ('+wc.topScorer.goals+' goles)':'')+'</small>'
      + '<button type="button" class="ct154-btn" data-ct154-wc-new>Nueva edición (+4 años · '+(wc.edition+4)+')</button></div>';
  } else {
    const playBtn = pendingUser
      ? '<button type="button" class="ct154-btn is-gold" data-ct154-wc-play>⚽ Jugar en cancha · '+esc(WORLD_BY_CODE[pendingUser.match.home]?.name)+' vs '+esc(WORLD_BY_CODE[pendingUser.match.away]?.name)+' ('+esc(pendingUser.stage)+')</button>'
      : '';
    const simBtn = '<button type="button" class="ct154-btn" data-ct154-wc-sim>Simular jornada actual</button>';
    topBar = '<div class="ct154-action-bar"><div><small>MUNDIAL '+wc.edition+' · TU SELECCIÓN: '+esc(uMeta.name.toUpperCase())+'</small><h4>'+wcFlagSvg(wc.userCode)+' '+esc(phaseLabels[wc.phase])+'</h4><p>8 grupos de 4 (avanzan 1.º y 2.º; desempate: pts → DG → GF → duelo directo → código). Octavos fijos 1A–2B → Final + 3.er puesto con prórroga 30′ y penales.</p></div><div class="ct154-actions">'+playBtn+simBtn+'</div></div>';
  }

  // 8 Groups grid
  const groupsHtml = '<div class="ct154-groups-grid">' + GROUP_LETTERS.map(L => {
    const tbl = computeGroupTable(wc.groups[L]);
    return '<article class="ct154-group-card"><header><strong>Grupo '+L+'</strong><small>J'+Math.min(3, wc.phase==='groups'?wc.groupRound+1:3)+'/3</small></header><table class="ct154-gtable"><thead><tr><th>Selección</th><th>PJ</th><th>DG</th><th>Pts</th></tr></thead><tbody>'
      + tbl.map((r, i) => '<tr class="'+(i<2?'is-qual':'')+(r.code===wc.userCode?' is-mine':'')+'"><td>'+wcFlagSvg(r.code)+'<span>'+esc(WORLD_BY_CODE[r.code]?.name||r.code)+'</span></td><td>'+r.p+'</td><td>'+(r.gd>0?'+':'')+r.gd+'</td><td><b>'+r.points+'</b></td></tr>').join('')
      + '</tbody></table></article>';
  }).join('') + '</div>';

  // Knockout bracket (always shown once groups complete, or preview of pairings)
  const wcMatchCard = (m, label) => {
    if (!m) return '';
    const w = wcWinner(m);
    const mine = m.home === wc.userCode || m.away === wc.userCode;
    return '<div class="ct154-tie'+(mine?' is-mine':'')+'">'+(label?'<small class="ct154-ko-tag">'+esc(label)+'</small>':'')
      + '<div class="ct154-tie-row'+(w===m.home?' is-win':'')+'"><span>'+wcFlagSvg(m.home)+' '+esc(WORLD_BY_CODE[m.home]?.name||m.home)+'</span><b>'+(m.result?m.result.homeGoals:'—')+'</b></div>'
      + '<div class="ct154-tie-row'+(w===m.away?' is-win':'')+'"><span>'+wcFlagSvg(m.away)+' '+esc(WORLD_BY_CODE[m.away]?.name||m.away)+'</span><b>'+(m.result?m.result.awayGoals:'—')+'</b></div>'
      + (m.result?.homePenalties!=null?'<small class="ct154-pen">Penales '+m.result.homePenalties+'–'+m.result.awayPenalties+'</small>':(m.result?.extraTime?'<small class="ct154-pen">Prórroga 120′</small>':''))
      + '</div>';
  };
  let koHtml = '';
  if (wc.ko.r16?.length) {
    koHtml = '<div class="ct154-ko-grid">'
      + '<div class="ct154-ko-col"><h5>Octavos de final</h5>' + wc.ko.r16.map(m => wcMatchCard(m)).join('') + '</div>'
      + (wc.ko.qf?.length ? '<div class="ct154-ko-col"><h5>Cuartos de final</h5>' + wc.ko.qf.map(m => wcMatchCard(m)).join('') + '</div>' : '')
      + (wc.ko.sf?.length ? '<div class="ct154-ko-col"><h5>Semifinales</h5>' + wc.ko.sf.map(m => wcMatchCard(m)).join('') + '</div>' : '')
      + (wc.ko.final ? '<div class="ct154-ko-col"><h5>Final y 3.er puesto</h5>' + wcMatchCard(wc.ko.final, 'GRAN FINAL') + wcMatchCard(wc.ko.third, '3.ER PUESTO') + '</div>' : '')
      + '</div>';
  }

  // Top scorers & archive
  const topSc = Object.entries(wc.scorers || {}).sort((a,b) => b[1] - a[1]).slice(0, 6);
  const scHtml = topSc.length ? '<div class="ct154-card"><h5>Tabla de goleadores · Mundial '+wc.edition+'</h5><div class="ct154-scorers">'+topSc.map(([k,v],i) => '<span><b>#'+(i+1)+'</b> '+esc(k)+' · <strong>'+v+'</strong></span>').join('')+'</div></div>' : '';
  const histHtml = archive.length ? '<div class="ct154-card"><h5>Historial de Mundiales</h5><ul class="ct154-hist">'+archive.map(a => '<li><b>'+a.edition+'</b> '+wcFlagSvg(a.champion)+' <strong>'+esc(WORLD_BY_CODE[a.champion]?.name||a.champion)+'</strong> <small>Sub: '+esc(WORLD_BY_CODE[a.runnerUp]?.name||a.runnerUp)+' · 3.º: '+esc(WORLD_BY_CODE[a.thirdPlace]?.name||a.thirdPlace)+'</small></li>').join('')+'</ul></div>' : '';

  return '<section class="ct154-panel" data-ct154-wc>'+topBar+koHtml+groupsHtml+scHtml+histHtml+'</section>';
}

// ============================================================================
// 6. EVENTOS Y LANZAMIENTO EN CANCHA REAL (host.playCustomMatch154)
// ============================================================================
function handleClick(e, { state, tt, el, host, command, repaint }){
  const b = e.target.closest('[data-ct154-cont-tab],[data-ct154-cont-play],[data-ct154-cont-sim],[data-ct154-wc-start],[data-ct154-wc-play],[data-ct154-wc-sim],[data-ct154-wc-new]');
  if (!b || !el.contains(b)) return false;
  e.preventDefault();
  const patchState = fn => {
    if (typeof command === 'function') command({ kind: 'statePatch154', apply: fn });
    else fn(state);
    repaint();
  };

  if (b.dataset.ct154ContTab) {
    const cid = b.dataset.ct154ContTab;
    patchState(st => { st.activeCont154 = cid; ensureContinental(st, tt, cid); });
    return true;
  }
  if (b.dataset.ct154ContSim) {
    const cid = b.dataset.ct154ContSim;
    patchState(st => {
      const ed = ensureContinental(st, tt, cid);
      simulateRestOfContinentalRound(ed, st);
    });
    return true;
  }
  if (b.dataset.ct154ContPlay) {
    const cid = b.dataset.ct154ContPlay;
    const ed = ensureContinental(state, tt, cid);
    const pending = findUserPendingContinental(ed, state.clubId);
    if (!pending) return true;
    const m = pending.match;
    const byId = Object.fromEntries(ed.clubs.map(c => [c.id, c]));
    const homeTeam = buildClubTeamForMatch(state, byId[m.home] || { id: m.home, name: m.home, rating: 74 });
    const awayTeam = buildClubTeamForMatch(state, byId[m.away] || { id: m.away, name: m.away, rating: 74 });
    const isSecond = pending.tie && !pending.tie.single && pending.leg === 2;
    const isSingle = pending.tie?.single;
    const mustDecide = !!(isSingle || isSecond || m.directPenalties);
    const ok = host?.playCustomMatch154?.({
      kind: 'continental',
      fixture: { ...m, date: state.date || (state.year + '-09-16'), decider50: mustDecide, directPenalties52: !!m.directPenalties },
      homeTeam, awayTeam,
      userTeamId: state.clubId,
      neutral: !!m.neutral50,
      venueName: m.neutral50 ? 'Sede neutral continental' : homeTeam.name,
      allowExtraTime: !!(isSingle || isSecond),
      directPenalties: !!m.directPenalties,
      mustDecide,
      firstLegResult: isSecond ? pending.tie.leg1.result : null,
      names: { [homeTeam.id]: homeTeam.name, [awayTeam.id]: awayTeam.name },
      badges: { [homeTeam.id]: clubBadgeSvg(homeTeam.name, homeTeam.color), [awayTeam.id]: clubBadgeSvg(awayTeam.name, awayTeam.color) },
      returnSection: 'competitions',
      onComplete: (post, res) => {
        const edP = ensureContinental(post, tt, cid);
        const p2 = findUserPendingContinental(edP, post.clubId);
        if (p2 && p2.match.id === m.id) {
          p2.match.result = res;
          simulateRestOfContinentalRound(edP, post);
        }
      }
    });
    if (!ok) {
      // Fallback if host not mounted
      patchState(st => { const edP = ensureContinental(st, tt, cid); simulateRestOfContinentalRound(edP, st); });
    }
    return true;
  }

  // World Cup actions
  if ('ct154WcStart' in b.dataset) {
    const sel = el.querySelector('[data-ct154-wc-select]')?.value || (state.profile === 'mx' ? 'MEX' : 'ENG');
    patchState(st => { st.worldCup154 = createWorldCupEdition(st, sel); });
    return true;
  }
  if ('ct154WcNew' in b.dataset) {
    patchState(st => {
      const nextYr = (st.worldCup154?.edition || 2026) + 4;
      const code = st.worldCup154?.userCode || (st.profile === 'mx' ? 'MEX' : 'ENG');
      st.worldCup154 = createWorldCupEdition({ ...st, year: nextYr }, code);
    });
    return true;
  }
  if ('ct154WcSim' in b.dataset) {
    patchState(st => { if (st.worldCup154) simulateRestOfWorldCupRound(st.worldCup154, st); });
    return true;
  }
  if ('ct154WcPlay' in b.dataset) {
    const wc = state.worldCup154;
    const pending = findUserPendingWorldCup(wc);
    if (!pending) return true;
    const m = pending.match;
    const homeTeam = buildNationalSquad(state, m.home);
    const awayTeam = buildNationalSquad(state, m.away);
    const userTeamId = 'wc:' + wc.userCode;
    const fix = { ...m, home: homeTeam.id, away: awayTeam.id, date: state.date || (wc.edition + '-06-18'), decider50: !!pending.knockout };
    const ok = host?.playCustomMatch154?.({
      kind: 'worldcup',
      fixture: fix,
      homeTeam, awayTeam,
      userTeamId,
      neutral: true,
      venueName: 'Estadio Sede Mundial ' + wc.edition,
      allowExtraTime: !!pending.knockout,
      directPenalties: false,
      mustDecide: !!pending.knockout,
      names: { [homeTeam.id]: homeTeam.name, [awayTeam.id]: awayTeam.name },
      badges: { [homeTeam.id]: wcFlagSvg(m.home, 'ct154-flag-lg'), [awayTeam.id]: wcFlagSvg(m.away, 'ct154-flag-lg') },
      returnSection: 'competitions',
      onComplete: (post, res) => {
        const wcP = post.worldCup154;
        if (!wcP) return;
        const p2 = findUserPendingWorldCup(wcP);
        if (p2 && p2.match.id === m.id) {
          p2.match.result = res;
          recordWorldCupScorers(wcP, p2.match, post);
          simulateRestOfWorldCupRound(wcP, post);
        }
      }
    });
    if (!ok) {
      patchState(st => { if (st.worldCup154) simulateRestOfWorldCupRound(st.worldCup154, st); });
    }
    return true;
  }
  return false;
}

g.CT154Torneos = Object.freeze({
  WORLD_TEAMS, CONT_SPECS, wcFlagSvg, clubBadgeSvg,
  ensureContinental, computeSwissTable, computeCrossTables, simulateRestOfContinentalRound, findUserPendingContinental,
  createWorldCupEdition, computeGroupTable, simulateRestOfWorldCupRound, findUserPendingWorldCup, buildNationalSquad,
  renderContinentalSection, renderWorldCupSection, handleClick
});
})(globalThis);


(function(g){
'use strict';
const cupId='national-cup';
const isCup=id=>typeof id==='string'&&/^(mx|eng)-\d{4}:national-cup14:/.test(id);
const cmp=(a,b)=>a<b?-1:a>b?1:0;
const add=(d,n)=>new Date(Date.parse(d+'T00:00:00Z')+n*86400000).toISOString().slice(0,10);
const hash=(x,seed)=>Array.from(x).reduce((a,c)=>Math.imul(a^c.codePointAt(0),16777619)>>>0,(seed^2166136261)>>>0);
const draw=(xs,k)=>[...xs].sort((a,b)=>hash(a,k)-hash(b,k)||cmp(a,b));
const own=(f,id)=>f.home===id||f.away===id;
const stages={
 'cup-preliminary':['Ronda preliminar','Preliminary round'],'cup-knockout':['Eliminatoria','Knockout round'],'cup-final':['Final','Final'],
};
const labels={
 apertura:['Apertura','Apertura'],clausura:['Clausura','Clausura'],league:['Liga','League'],second:['Segunda división','Second Division'],
 'national-cup':['Copa Nacional de Cancha de Tinta','Cancha de Tinta National Cup'],'league-cup':['Copa de Liga','League Cup'],'super-cup':['Supercopa','Super Cup'],
 invitational141:['Invitacional de Clubes','Club Invitational'],
 'europe-a':['Copa de Campeones de Europa','European Champions Cup'],'europe-b':['Copa de Europa','European Cup'],'europe-c':['Copa de Conferencias','Conference Cup'],'north-champions':['Copa de Campeones de Norteamérica','North American Champions Cup'],'north-crossborder':['Copa de Fronteras','Cross-border Cup']
};
const en=l=>l==='en'?1:0;
const tr=(l,a,b)=>en(l)?b:a;
const label=(l,k)=>labels[k]?.[en(l)]??k;
const stageLabel=(l,stage,r,n)=>stage==='cup-knockout'?(n===4?tr(l,'Semifinales','Semi-finals'):n===8?tr(l,'Cuartos de final','Quarter-finals'):tr(l,'Octavos de final','Round of 16')):stages[stage]?.[en(l)]??tr(l,'Fase ','Stage ')+r;
const safe=v=>String(v??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
const dayLabel=(l,d)=>new Intl.DateTimeFormat(en(l)?'en-GB':'es-MX',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(d+'T00:00:00Z'));
const resultWinner=(f,r)=>{
 if(!r)return null;
 if(!Number.isInteger(r.homeGoals)||!Number.isInteger(r.awayGoals)||r.homeGoals<0||r.awayGoals<0)throw new RangeError('Acta de copa no válida');
 if(r.homeGoals!==r.awayGoals){
  if(r.homePenalties!==undefined||r.awayPenalties!==undefined)throw new RangeError('Tanda sin empate en copa');
  return r.homeGoals>r.awayGoals?f.home:f.away;
 }
 if(!Number.isInteger(r.homePenalties)||!Number.isInteger(r.awayPenalties)||r.homePenalties<0||r.awayPenalties<0||r.homePenalties===r.awayPenalties)throw new RangeError('Acta empatada de copa sin desempate');
 return r.homePenalties>r.awayPenalties?f.home:f.away;
};
// Las jornadas oficiales de liga y sus actas conservan IDs, fechas y reglas.
// La copa ficticia ocupa exclusivamente el día +3 de determinadas semanas.
function buildCup(s,season){
 const base=season.fixtures[0]?.date,ids=season.clubIds;
 if(!base||!Array.isArray(ids)||ids.length<16||ids.length>32)throw new RangeError('Copa R14: calendario no compatible');
 const cupResults=s.results.filter(r=>isCup(r.id)),results=new Map(cupResults.map(r=>[r.id,r])),used=new Set(),phases=[],fixtures=[];
 if(results.size!==cupResults.length)throw new RangeError('Acta de copa duplicada');
 const power=2**Math.floor(Math.log2(ids.length)),pre=(ids.length-power)*2,key=s.seed^Math.imul(s.year,0x28645);
 const ordered=draw(ids,key),pass=ordered.slice(pre);
 let entrants=pre?ordered.slice(0,pre):ordered,byes=pre?pass:[],winner=null,finalist=null;
 for(let i=0;i<6&&entrants.length>1;i++){
  const stage=byes.length?'cup-preliminary':entrants.length===2?'cup-final':'cup-knockout',round=i+1,date=add(base,3+i*28),ties=[];
  for(let j=0;j<entrants.length;j+=2){
   const home=entrants[j],away=entrants[j+1];
   const f={id:[s.profile+'-'+s.year,'national-cup14',stage,'R'+round,'S'+(j/2+1)].join(':'),tournamentId:cupId,stage,round,leg:1,home,away,date,decider50:true,...(stage==='cup-final'?{neutral50:true}:{})};
   const r=results.get(f.id);
   if(r&&(r.home!==undefined&&r.home!==home||r.away!==undefined&&r.away!==away||r.date!==undefined&&r.date!==date))throw new RangeError('El acta no coincide con el sorteo de copa');
   if(r)used.add(f.id);
   ties.push({fixtures:[f],winner:resultWinner(f,r)});fixtures.push(f);
  }
  phases.push({stage,ties,round,byes:[...byes]});
  if(ties.some(t=>!t.winner))break;
  if(entrants.length===2&&!byes.length){winner=ties[0].winner;finalist=entrants.find(id=>id!==winner);break;}
  entrants=draw([...ties.map(t=>t.winner),...byes],key^Math.imul(i+1,131071));byes=[];
 }
 if(used.size!==results.size)throw new RangeError('Acta de copa sin cruce habilitado');
 const table=[winner,finalist].filter(Boolean).map((id,i)=>({id,rank:i+1,played:fixtures.filter(f=>own(f,id)).length,points:0,gf:0,ga:0,gd:0,wins:0}));
 return {id:cupId,table,regularComplete:!!winner,regularPlayed:used.size,regularTotal:ids.length-1,playoffs:{phases,fixtures,winner},champion:winner};
}
function schedule(s,season,status){
 const cup=buildCup(s,season),tournaments={...status.tournaments,[cupId]:cup};
 const done=new Set(s.results.map(r=>r.id));
 const fixtures=[...season.fixtures,...Object.values(tournaments).flatMap(x=>x.playoffs?.fixtures??[])];
 const pending=fixtures.filter(f=>!done.has(f.id)).sort((a,b)=>cmp(a.date,b.date)||Number(own(b,s.clubId))-Number(own(a,s.clubId))||cmp(a.id,b.id));
 const day=pending[0]?.date??null;
 return {season:{...season,tournamentIds:[...season.tournamentIds,cupId]},status:{...status,tournaments},day,batch:pending.filter(f=>f.date===day)};
}
function titles(s,tt){
 const list=(s.archive??[]).flatMap(y=>Object.entries(y.champions??{}).map(([competition,club])=>({year:y.year,competition,club})));
 list.push(...Object.values(tt.status?.tournaments??{}).map(t=>({year:s.year,competition:t.id,club:t.champion})));
 list.push(...(s.invitationalArchive141??[]).filter(t=>t.finished).map(t=>({year:t.edition,competition:'invitational141',club:t.table?.[0]?.id})));
 return list.filter(x=>x.club===s.clubId&&x.competition!=='second').sort((a,b)=>b.year-a.year||cmp(a.competition,b.competition));
}
function played(s){return [...(s.archive??[]).flatMap(y=>(y.results??[]).map(r=>({...r,edition:y.year}))),...(s.results??[]).map(r=>({...r,edition:s.year}))].filter(r=>r.home&&r.away&&Number.isInteger(r.homeGoals)&&Number.isInteger(r.awayGoals));}
function rank(s,years=3){
 const map=new Map();
 for(const r of played(s)){
  if(r.edition<s.year-years+1)continue;
  for(const [id,gf,ga] of [[r.home,r.homeGoals,r.awayGoals],[r.away,r.awayGoals,r.homeGoals]]){
   if(!map.has(id))map.set(id,{id,p:0,w:0,d:0,gf:0,gd:0,points:0});
   const row=map.get(id);row.p++;row.w+=+(gf>ga);row.d+=+(gf===ga);row.gf+=gf;row.gd+=gf-ga;row.points+=gf>ga?3:gf===ga?1:0;
  }
 }
 for(const row of map.values())row.ppg=row.points/row.p;
 return [...map.values()].sort((a,b)=>b.ppg-a.ppg||b.gd/b.p-a.gd/a.p||b.gf/b.p-a.gf/a.p||b.p-a.p||cmp(a.id,b.id));
}
const area=(type,tag,title,deck,body)=>'<section class="ct14-season" data-ct-season14="'+safe(type)+'"><header class="ct14-season-hero"><span>'+safe(tag)+'</span><h2>'+safe(title)+'</h2><p>'+safe(deck)+'</p></header>'+body+'</section>';
const badge=(n,t)=>'<span class="ct14-season-chip">'+safe(n)+' · '+safe(t)+'</span>';
const identity=opts=>opts.name??(id=>opts.s.foundation43?.[id]?.name??id);
function cupPanels(opts,archive=false,restricted=null){
 const {s,tt,locale:l='es'}=opts,N=identity(opts);
 const list=Object.values(tt.status?.tournaments??{}).filter(t=>t.playoffs?.phases?.length&&t.id!=='second'&&(!restricted||restricted.includes(t.id)));
 if(!list.length)return '<p class="ct14-season-empty">'+safe(tr(l,'No hay cruces programados en esta campaña. La liguilla aparece cuando termina la fase regular.','No brackets scheduled in this career yet. Playoffs appear after the regular season.'))+'</p>';
 const rs=new Map((s.results??[]).map(r=>[r.id,r]));
 return list.map(t=>{
  const phases=t.playoffs.phases,fixtures=t.playoffs.fixtures,bye=phases.at(-1)?.byes?.includes(s.clubId),hasOwn=fixtures.some(f=>own(f,s.clubId)),futureOwn=fixtures.find(f=>own(f,s.clubId)&&!rs.has(f.id));
  return '<article class="ct14-season-card"><div class="ct14-season-cardtitle"><h3>'+safe(label(l,t.id))+'</h3>'+badge(t.regularPlayed??0,tr(l,'partidos registrados','fixtures recorded'))+'</div><p>'+safe(t.champion?tr(l,'Campeón: ','Champion: ')+N(t.champion):futureOwn?tr(l,'Tu siguiente cruce · ','Your next tie · ')+dayLabel(l,futureOwn.date):bye?tr(l,'Tu club ya está en la siguiente ronda: no juega la preliminar.','Your club is already through and does not play in the preliminary round.'):hasOwn?tr(l,'Consulta tu recorrido en el cuadro.','See your progress in the bracket.'):tr(l,'Sin cruce asignado a tu club en la ronda actual.','Your club has no tie in the current round.'))+'</p>'+phases.map((p,i)=>'<details '+(i===phases.length-1?'open ':'')+'class="ct14-season-round"><summary>'+safe(stageLabel(l,p.stage,p.round??i+1,p.ties.length*2))+' <small>'+safe(p.ties.every(q=>q.winner)?tr(l,'Cerrada','Complete'):tr(l,'Cruces confirmados','Confirmed ties'))+'</small></summary>'+p.ties.map(tie=>'<div class="ct14-season-tie">'+tie.fixtures.map(f=>{
   const r=rs.get(f.id);return '<article '+(own(f,s.clubId)?'class="mine" ':'')+'data-ct-fixture14="'+safe(f.id)+'"><time datetime="'+safe(f.date)+'">'+safe(dayLabel(l,f.date))+'</time><div><span>'+safe(N(f.home))+'</span><b>'+safe(r?r.homeGoals+'–'+r.awayGoals:'vs')+'</b><span>'+safe(N(f.away))+'</span></div>'+(r?.homePenalties!==undefined?'<small>'+safe(tr(l,'Penales ','Penalties ')+r.homePenalties+'–'+r.awayPenalties)+'</small>':'')+'</article>';
  }).join('')+(tie.winner?'<span class="ct14-season-advance">'+safe(tr(l,'Avanzó: ','Advanced: ')+N(tie.winner.id??tie.winner))+'</span>':'')+'</div>').join('')+(p.byes?.length?'<small>'+safe(tr(l,'Pasan sin jugar la preliminar: ','Through without a preliminary tie: ')+p.byes.map(N).join(', '))+'</small>':'')+'</details>').join('')+'</article>';
 }).join('');
}
const countryTable={
 MX:['México','Mexico','MEX','Mexican'],ENG:['Inglaterra','England','GB-ENG','English'],
 AR:['Argentina','Argentina','ARG','Argentine'],CO:['Colombia','Colombia','COL','Colombian'],
 UY:['Uruguay','Uruguay','URU','Uruguayan'],FR:['Francia','France','FRA','French'],
 NL:['Países Bajos','Netherlands','NED','Dutch','Holland'],BR:['Brasil','Brazil','BRA','Brazilian'],
 ES:['España','Spain','ESP','Spanish'],US:['Estados Unidos','United States','USA','American'],
 PT:['Portugal','Portugal','POR','Portuguese'],DE:['Alemania','Germany','GER','German'],
};
const normalize=v=>String(v??'').normalize('NFD').replace(/\p{Diacritic}/gu,'').trim().toUpperCase();
const countries=Object.fromEntries(Object.entries(countryTable).flatMap(([id,names])=>[id,...names].map(n=>[normalize(n),id])));
const nationalName=(id,l)=>countryTable[id]?.[en(l)]??id;
const position={GK:'POR',CB:'DFC',LB:'LI',RB:'LD',DM:'MCD',CM:'MC',AM:'MCO',LM:'MI',RM:'MD',LW:'EI',RW:'ED',ST:'DC',CF:'SD',SS:'SD',LWB:'CAI',RWB:'CAD'};
function pool(s,id){
 const w=s.world40??{},ppl=w.people??{},clubs=w.clubs??{};
 return Object.values(ppl).filter(p=>countries[normalize(p.biography?.country)]===id)
  .map(p=>({p,club:p.affiliations?.find(a=>a.from<=w.day&&(a.until===null||a.until>w.day))?.clubId,health:s.care?.[p.id],condition:s.condition?.[p.id]}))
  .filter(x=>clubs[x.club]&&!x.health?.injury&&!(x.health?.returnDays>0))
  .sort((a,b)=>b.p.ovr-a.p.ovr||(b.condition??0)-(a.condition??0)||cmp(a.p.id,b.p.id));
}
function selection(s){
 const nation=s.profile==='mx'?'MX':'ENG',candidates=pool(s,nation);
 const columns=[
  candidates.filter(x=>x.p.role==='GK'),candidates.filter(x=>['LB','CB','RB','LWB','RWB'].includes(x.p.role)),
  candidates.filter(x=>['DM','CM','AM','LM','RM'].includes(x.p.role)),candidates.filter(x=>['LW','RW','ST','CF','SS'].includes(x.p.role))
 ];
 const targets=[2,6,5,5],mature=columns.every((rows,i)=>rows.length>=Math.max(2,targets[i]-2));
 const picks=columns.flatMap((rows,i)=>rows.slice(0,targets[i]).map(x=>x.p.id)),known=new Set(picks);
 for(const x of candidates){if(picks.length>=23)break;if(!known.has(x.p.id)){picks.push(x.p.id);known.add(x.p.id);}}
 const appointment=s.selection14??null,eligible=s.season14===true&&mature&&picks.length>=18&&s.world40?.club79?.manager?.dismissed!==true;
 return {nation,candidates,appointment,eligible,picks,year:s.year};
}
function manage(s,op,id,tt){
 if(typeof op==='string'&&op.startsWith('club-'))return clubCommand141(s,op,id,tt??g.Comunidad05?.calendario(s));
 if(['tournament','play','formation','mentality'].includes(op))return nationalCommand(s,op,id,tt??g.Comunidad05?.calendario(s));
 if(!['appoint','resign','auto','toggle'].includes(op))throw new RangeError('Operación de selección desconocida');
 const d=selection(s),p=d.appointment;
 if(op==='resign'){if(p?.tournament?.edition===s.year&&p.tournament.active)throw new RangeError('Termina el partido de selección antes de dejar el cargo');if(!p)throw new RangeError('No hay un cargo que dejar');const next=p.tournament?rememberNational(s,p.tournament):{...s};delete next.selection14;return next;}
 if(op==='appoint'){
  if(!d.eligible||p)throw new RangeError('No hay un nombramiento elegible');
  return {...s,selection14:{nation:d.nation,since:s.date??s.year+'-07-01',edition:s.year,callups:d.picks}};
 }
 if(p?.tournament?.edition===s.year&&p.tournament.round<3)throw new RangeError('Convocatoria cerrada para esta Copa de Selecciones');
 if(!p||p.nation!==d.nation||!d.eligible)throw new RangeError('Necesitas un cargo de selección elegible');
 let callups=p.callups.filter(x=>d.candidates.some(c=>c.p.id===x));
 if(op==='auto')callups=d.picks;
 else{
  if(!d.candidates.some(x=>x.p.id===id))throw new RangeError('Futbolista no elegible hoy');
  if(callups.includes(id))callups=callups.filter(x=>x!==id);
  else if(callups.length<23)callups=[...callups,id];
  else throw new RangeError('La lista admite hasta 23 futbolistas');
 }
 return {...s,selection14:{...p,edition:s.year,callups}};
}
function validSelection(s){
 const p=s.selection14;
 if(!validExtra(s))return false;
 if(p===undefined)return true;
 return !!(s.season14===true&&p&&typeof p==='object'&&p.nation===(s.profile==='mx'?'MX':'ENG')&&/^\d{4}-\d\d-\d\d$/.test(p.since)&&Number.isInteger(p.edition)&&p.edition>=2025&&p.edition<=s.year&&Array.isArray(p.callups)&&p.callups.length<=23&&new Set(p.callups).size===p.callups.length&&p.callups.every(id=>typeof id==='string'&&ownPerson(s,id))&&(!p.tournament||validNational(p.tournament,p.nation,s.year)));
}
const ownPerson=(s,id)=>Object.hasOwn(s.world40?.people??{},id);
const formations=['433','442','4231','352','541'];
const mentalities=['contain','defensive','balanced','attacking','allout'];
const groupSlots=[[[0,3],[1,2]],[[3,2],[0,1]],[[2,0],[1,3]]];
function validNational(t,nation,year){
 if(!t||!Number.isInteger(t.edition)||t.edition<2025||t.edition>year||!Array.isArray(t.countries)||t.countries.length!==4||t.countries[0]!==nation||new Set(t.countries).size!==4||!t.countries.every(id=>Object.hasOwn(countryTable,id)))return false;
 if(!Array.isArray(t.dates)||t.dates.length!==3||t.dates.some((d,i)=>typeof d!=='string'||!d.startsWith(String(t.edition+1)+'-06-')||i&&d!==add(t.dates[0],i*4)))return false;
 if(!Number.isInteger(t.round)||t.round<0||t.round>3||!formations.includes(t.formation)||!mentalities.includes(t.mentality)||!Array.isArray(t.results)||t.results.length!==t.round*2)return false;
 if(!t.countries.every(id=>Array.isArray(t.teams?.[id]?.players)&&t.teams[id].players.length>=13&&t.teams[id].players.length<=23))return false;
 if(t.results.some((r,i)=>{const f=fixturesNational(t,Math.floor(i/2)).find(f=>f.id===r.id);return !f||r.home!==f.home||r.away!==f.away||!Number.isInteger(r.homeGoals)||r.homeGoals<0||!Number.isInteger(r.awayGoals)||r.awayGoals<0||!Array.isArray(r.events)||r.events.length>600;}))return false;
 if(new Set(t.results.map(r=>r.id)).size!==t.results.length)return false;
 const m=t.active;if(m&&(!m.teams?.home||!m.teams?.away||!Array.isArray(m.events)||m.events.length>600||m.league?.fixtureId!==fixturesNational(t).find(f=>f.coach)?.id||m.done||!(m.minute>=29&&m.minute<=70)))return false;
 return true;
}
const nationalColors={MX:'#3b9d65',ENG:'#eef0f7',AR:'#70bded',CO:'#ffca47',UY:'#779dec',FR:'#427dd9',NL:'#e87c41',BR:'#e9cd42',ES:'#e25058',US:'#1b476a',PT:'#be4258',DE:'#ededeb'};
function natWindow(s,tt){
 if(tt?.day)return {error:'club'};
 const after=s.date?add(s.date,3):String(s.year+1)+'-06-13';
 const june=String(s.year+1)+'-06-13',start=cmp(after,june)>0?after:june;
 const dates=[start,add(start,4),add(start,8)];
 return dates.at(-1)<String(s.year+1)+'-07-01'?{dates}:{error:'calendar'};
}
function nationalRoster(s,d,tt){
 if(seasonWindow(s)!=='nations')return {error:'cycle'};
 const window=natWindow(s,tt);
 if(window.error)return window;
 const p=d.appointment,day=calendarDay(s,window.dates[0]),active=x=>clubIdAt(x.p,day)===x.club,byId=new Map(d.candidates.filter(active).map(x=>[x.p.id,x]));
 const called=p.callups.map(id=>byId.get(id)).filter(Boolean);
 const buildable=xs=>xs.filter(x=>x.p.role==='GK').length>=1&&xs.filter(x=>x.p.role!=='GK').length>=12;
 if(!buildable(called))return {error:'callups'};
 const order=Object.keys(countryTable).filter(id=>id!==d.nation).map(id=>[id,pool(s,id).filter(active)]).filter(([,xs])=>buildable(xs)).sort((a,b)=>b[1].length-a[1].length||cmp(a[0],b[0])).slice(0,3);
 if(order.length<3)return {error:'roster'};
 const registry={...Object.fromEntries(Object.values(s.foundation43??{}).flatMap(club=>club.players.map(q=>[q.id,q]))),...(s.world40?.generation41?.registry??{})};
 const countryRows=[[d.nation,called],...order],countries=countryRows.map(([id])=>id);
 const teams={},condition={},care={};
 const slots=['GK','LB','CB','CB','RB','DM','CM','AM','LW','ST','RW'];
 for(const [country,source] of countryRows){
  const good=source.filter(x=>registry[x.p.id]?.attrs),players=[...good.filter(x=>x.p.role==='GK').slice(0,3),...good.filter(x=>x.p.role!=='GK')].slice(0,23).map((x,i)=>{
   const id=x.p.id;condition[id]=x.condition??100;care[id]={...x.health,suspension:0,yellows:0};
   return {...registry[id],id,name:x.p.name,number:i+1,age:x.p.age??registry[id].age};
  });
  if(players.filter(x=>x.role!=='GK').length<12||!players.some(x=>x.role==='GK'))return {error:'roster'};
  teams[country]={id:country,name:nationalName(country,'es'),abbr:country,palette:'cauce',style:'balanced',color:nationalColors[country],awayColor:'#8a3055',communitySlots05:slots,slots43:slots.map(role=>({role})),players};
 }
 return {edition:s.year,dates:window.dates,countries,teams,care,condition,results:[],round:0,formation:'433',mentality:'balanced',active:null};
}
function fixturesNational(t,round=t.round){
 return (groupSlots[round]??[]).map(([a,b],i)=>{
  const home=t.countries[a],away=t.countries[b],coach=t.kind==='qualifier141'?null:(t.coach??t.countries[0]);
  return {id:(t.kind??'nations14')+':'+t.edition+':'+(round+1)+':'+i,round:round+1,date:t.dates[round],home,away,...(coach&&[home,away].includes(coach)?{coach}:{})};
 });
}
function recapNational(f,m){
 const home=m.teams.home.clubId===f.home?'home':'away',away=home==='home'?'away':'home';
 return {...f,homeGoals:m.score[home],awayGoals:m.score[away],finalMinute:m.minute,events:m.events.filter(e=>['goal','save','yellow','red','injury','half','final'].includes(e.type)||e.discipline||e.injury).map(e=>nationalEvent(m,e))};
}
function nationalEvent(m,e){
 const t=e.side&&m.teams[e.side],p=Object.values(m.teams).flatMap(z=>z.players).find(x=>x.id===e.actor);
 return {minute:e.minute,added:e.added??0,type:e.type,club:t?.clubId??null,player:p?.name??null,card:e.discipline??null};
}
function nationalTable(t){
 const rows=Object.fromEntries(t.countries.map(id=>[id,{id,p:0,gf:0,ga:0,points:0}]));
 for(const r of t.results)for(const [id,gf,ga]of [[r.home,r.homeGoals,r.awayGoals],[r.away,r.awayGoals,r.homeGoals]]){
  const row=rows[id];row.p++;row.gf+=gf;row.ga+=ga;row.points+=gf>ga?3:gf===ga?1:0;
 }
 return Object.values(rows).sort((a,b)=>b.points-a.points||(b.gf-b.ga)-(a.gf-a.ga)||b.gf-a.gf||cmp(a.id,b.id));
}
function rememberNational(s,t){
 if(!t.results?.length)return {...s};
 const edition={edition:t.edition,table:nationalTable(t),results:t.results,finished:t.round===3};
 return {...s,nationsArchive14:[...(s.nationsArchive14??[]).filter(x=>x.edition!==t.edition),edition].sort((a,b)=>a.edition-b.edition).slice(-20)};
}
function nationalCommand(s,op,value,tt){
 const d=selection(s),p=d.appointment;
 if(!p)throw new RangeError('No tienes un cargo de selección');
 const save=t=>({...s,selection14:{...p,tournament:t}});
 const engine=g.CT14NationalEngine;
 let t=p.tournament?.edition===s.year?structuredClone(p.tournament):null;
 if(op==='tournament'){
  if(t||!engine||s.nationsArchive14?.some(x=>x.edition===s.year))throw new RangeError('La copa de selecciones ya fue abierta o el motor no está disponible');
  const next=nationalRoster(s,d,tt);if(next.error)throw new RangeError('No puede abrirse la copa: '+next.error);
  const nextState=save(next);return p.tournament?rememberNational(nextState,p.tournament):nextState;
 }
 const next=advanceSummer(s,t,op,value);
 return next.round===3?rememberNational(save(next),next):save(next);
}
function settleSummer(t,m){
 for(const team of Object.values(m.teams))for(const player of team.players){
  const id=player.globalId;if(!Number.isFinite(m.condition[player.id]))continue;
  t.condition[id]=Math.min(100,Math.round(m.condition[player.id]+Math.max(2,player.attrs.stamina*.085)*4));
  const previous=t.care[id].injury,injury=m.league.occurrences?.[player.id]??previous;
  t.care[id]={...t.care[id],injury:injury?.days>4?{...injury,days:injury.days-4}:null};
 }
}
function advanceSummer(s,t,op,value){
 const engine=g.CT14NationalEngine;
 if(!t||t.round>=3)throw new RangeError('No hay un encuentro pendiente de esta edición');
 if(op==='formation'||op==='mentality'){
  if(!(op==='formation'?formations:mentalities).includes(value))throw new RangeError('Orden no reconocida');
  t[op]=value;return t;
 }
 if(op!=='play'||!engine)throw new RangeError('Motor de selección no disponible');
 const [user,cpu]=fixturesNational(t).sort((a,b)=>Number(!!b.coach)-Number(!!a.coach));
 const fixtureDay=Math.round((Date.parse(user.date)-Date.parse(String(s.year)+'-07-01'))/86400000);
 const setup=f=>({seed:hash(f.id,s.seed),fixture:{...f,day:fixtureDay},teams:t.teams,condition:t.condition,care:t.care,formation:t.formation,mentality:t.mentality});
 const m=t.active??engine.start(setup(user)),end=m.minute<30?30:m.minute<60?60:110;
 for(let i=0;i<600&&!m.done&&m.minute<end;i++)engine.step(m,{formation:t.formation,mentality:t.mentality});
 if(!m.done&&m.minute<end)throw new RangeError('El motor no alcanzó el final del tramo');
 if(m.done){
  const side=engine.start(setup(cpu));
  for(let i=0;i<600&&!side.done;i++)engine.step(side,{});
  if(!side.done)throw new RangeError('Encuentro simultáneo de selecciones sin acta final');
  settleSummer(t,m);settleSummer(t,side);
  t.results.push(recapNational(user,m),recapNational(cpu,side));t.active=null;t.round++;
 }else t.active=m;
 return t;
}
function tournamentHtml(opts,d,button){
 const {s,tt,locale:l='es'}=opts,p=d.appointment;
 if(!p)return '';
 const t=p.tournament?.edition===s.year?p.tournament:null;
 if(!t){
  const window=natWindow(s,tt);
  const reason=seasonWindow(s)!=='nations'?tr(l,'Este verano corresponde al Invitacional de clubes. La Copa de Selecciones alterna cada dos años.','This summer belongs to the Club Invitational. The Nations Cup runs every other year.'):s.nationsArchive14?.some(x=>x.edition===s.year)?tr(l,'Esta edición ya quedó registrada. Consulta el historial.','This edition is already on record. Check the history.'):window.error==='club'?tr(l,'La Copa de Selecciones se abre después del cierre oficial de la temporada de clubes.','The Nations Cup opens after the club season has officially concluded.'):window.error==='calendar'?tr(l,'Esta edición no tiene días suficientes antes del inicio de la nueva temporada.','There are not enough days before the next club season.'):!g.CT14NationalEngine?tr(l,'Los partidos de selecciones no están disponibles en este ejecutable.','National-team matches are unavailable in this executable.'):null;
  const setup=reason?null:nationalRoster(s,d,tt),error=setup?.error;
  return '<article class="ct14-season-card"><h3>'+tr(l,'Copa de Selecciones · Torneo ficticio de verano','Nations Cup · Fictional summer competition')+'</h3><p>'+safe(reason??(error?tr(l,'La lista o el universo no permite reunir cuatro plantillas con portero y suficientes jugadores de campo.','There are not four eligible squads with a goalkeeper and enough outfield players.'):tr(l,'Cuatro selecciones, tres jornadas de puntos. Desempate por diferencia, goles a favor y código de selección. Los participantes salen de tu universo, no de un calendario federativo real.','Four teams and three matchdays. Goal difference, goals scored, then team codes break ties. Participants come from your universe, not an official association schedule.')))+'</p>'+(!reason&&!error?button('tournament',tr(l,'Inscribir la convocatoria y abrir el sorteo','Lock the squad and open the draw')):'')+'</article>';
 }
 return summerHtml(t,l,button,{title:tr(l,'Copa de Selecciones','Nations Cup'),fmt:id=>nationalName(id,l),prefix:''});
}
function summerHtml(t,l,button,{title,fmt,prefix}){
 const table=nationalTable(t),chip=(s)=>'<span class="ct14-season-chip">'+safe(s)+'</span>',m=t.active;
 const events=m?.events.filter(e=>['goal','save','injury'].includes(e.type)||e.discipline).slice(-7).map(e=>nationalEvent(m,e))??t.results.filter(r=>r.coach).at(-1)?.events.filter(e=>e.type!=='half'&&e.type!=='final').slice(-7)??[];
 const types={goal:['Gol','Goal'],save:['Atajada','Save'],injury:['Lesión','Injury'],shot:['Remate','Shot']};
 const cur=fixturesNational(t).find(f=>f.coach);
 const hist='<details class="ct14-season-round"><summary>'+tr(l,'Calendario, actas y sorteo','Schedule, results and draw')+'</summary>'+[0,1,2].map(i=>'<div class="ct14-season-tie">'+fixturesNational(t,i).map(f=>{
  const r=t.results.find(a=>a.id===f.id);return '<article'+(f.coach?' class="mine"':'')+'><time datetime="'+safe(f.date)+'">'+safe(dayLabel(l,f.date))+'</time><div><span>'+safe(fmt(f.home))+'</span><b>'+safe(r?r.homeGoals+'–'+r.awayGoals:'vs')+'</b><span>'+safe(fmt(f.away))+'</span></div></article>';
 }).join('')+'</div>').join('')+'</details>';
 return '<article class="ct14-season-card"><div class="ct14-season-cardtitle"><h3>'+safe(title)+'</h3>'+chip(t.round>=3?tr(l,'Ganador: ','Winner: ')+fmt(table[0].id):tr(l,'Jornada ','Matchday ')+(t.round+1)+'/3')+'</div>'+
 (cur?'<p>'+safe(dayLabel(l,cur.date))+' · <b>'+safe(fmt(cur.home))+' '+safe(m?(m.teams.home.clubId===cur.home?m.score.home+'–'+m.score.away:m.score.away+'–'+m.score.home):'vs')+' '+safe(fmt(cur.away))+'</b> · '+(Math.floor(m?.minute??0))+'′</p><p>'+tr(l,'Elige táctica entre tramos; cada fase se disputa con el motor.','Choose tactics between segments; each phase is played on the match engine.')+'</p><div class="ct14-season-actions">'+formations.map(f=>button(prefix+'formation',f===t.formation?'✓ '+f:f,f)).join('')+'</div><div class="ct14-season-actions">'+[mentalities[1],mentalities[2],mentalities[3]].map((v,i)=>button(prefix+'mentality',(v===t.mentality?'✓ ':'')+(en(l)?['Defensive','Balanced','Attacking']:['Defensiva','Equilibrada','Ofensiva'])[i],v)).join('')+'</div>'+
 button(prefix+'play',m?tr(l,'Jugar el siguiente tramo','Play the next segment'):tr(l,'Comenzar partido','Start match')):'')+
 (events.length?'<ul class="ct14-season-roster">'+events.map(e=>'<li><time>'+e.minute+(e.added?'+'+e.added:'')+'′</time><div>'+safe(types[e.type]?.[en(l)]??(e.card?tr(l,'Tarjeta','Card'):e.type))+': '+safe(e.player??(e.club?fmt(e.club):''))+'</div></li>').join('')+'</ul>':'')+
 '<ol class="ct14-season-roster rank">'+table.map(r=>'<li><div><b>'+safe(fmt(r.id))+'</b><small>'+r.p+' PJ · '+r.gf+':'+r.ga+'</small></div><b>'+r.points+' pts</b></li>').join('')+'</ol>'+hist+'</article>';
}

function seasonWindow(s,year=s.year){
 const oldNation=s.selection14?.tournament?.edition===year||s.nationsArchive14?.some(x=>x.edition===year);
 const oldClub=s.invitational141?.edition===year||s.invitationalArchive141?.some(x=>x.edition===year);
 return oldNation?'nations':oldClub?'clubs':(year+1)%2===0?'nations':'clubs';
}
function windowLabel(l,type){
 return type==='clubs'?tr(l,'Invitacional de clubes','Club Invitational'):tr(l,'Copa de Selecciones','Nations Cup');
}
function futureWindows(s,l){
 return [s.year,s.year+1,s.year+2].map(y=>'<li><time datetime="'+(y+1)+'-06">'+tr(l,'Junio de ','June ')+(y+1)+'</time><div><b>'+safe(windowLabel(l,seasonWindow(s,y)))+'</b><small>'+safe(y===s.year?tr(l,'Después del cierre oficial de clubes','After the official club season closes'):tr(l,'Ventana prevista; sujeta al calendario','Planned window; subject to the calendar'))+'</small></div></li>').join('');
}
function closedEdition(s,tt){
 return tt?.day===null&&typeof s.date==='string'&&Object.values(tt.status?.tournaments??{}).some(t=>['league','clausura'].includes(t.id)&&t.champion);
}
function inviteDecision(s,tt){
 const archived=s.invitationalArchive141?.find(x=>x.edition===s.year);
 if(s.season14!==true)return {error:'legacy'};
 if(s.invitational141?.edition===s.year)return {live:s.invitational141};
 if(archived)return {archived};
 if(seasonWindow(s)!=='clubs')return {error:'cycle'};
 const prior=(s.archive??[]).filter(a=>a.year===s.year-1&&a.champions?.[s.profile==='eng'?'league':'clausura']);
 if(!prior.length)return {error:'two'};
 if(!closedEdition(s,tt))return {error:'club'};
 const w=natWindow(s,tt);
 if(w.error)return w;
 // Reserve all 3 matchdays. Eligibility uses closed, signed club
 // result rows only, never guide stars, market value or friendly actas.
 const eligibleIds=new Set(Object.keys(s.foundation43??{}));
 const previous=s.archive.filter(a=>a.year>=s.year-2&&a.year<s.year&&a.champions?.[s.profile==='eng'?'league':'clausura']);
 const base={...s,archive:previous};
 const rankRows=rank(base).filter(r=>eligibleIds.has(r.id)&&r.p>=2*(s.profile==='mx'?34:38));
 const participants=rankRows.slice(0,2).map(x=>x.id);
 if(participants.length!==2)return {error:'sample',rankRows};
 if(!participants.includes(s.clubId))return {error:'rank',participants,rankRows,dates:w.dates};
 return {participants,rankRows,dates:w.dates};
}
function calendarDay(s,date){
 const start=s.world40?.civil43?.startDate;
 return start&&/^\d{4}-\d{2}-\d{2}$/.test(date)?Math.round((Date.parse(date)-Date.parse(start))/86400000):s.world40?.day??0;
}
function clubIdAt(p,day){
 return p.affiliations?.findLast(a=>a.from<=day&&(a.until==null||a.until>day))?.clubId;
}
const cupSlots=['GK','LB','CB','CB','RB','DM','CM','AM','LW','ST','RW'];
function clubSnapshot(s,ids,date){
 const registry={...Object.fromEntries(Object.values(s.foundation43??{}).flatMap(club=>club.players.map(p=>[p.id,p]))),...(s.world40?.generation41?.registry??{})};
 const day=calendarDay(s,date),teams={},condition={},care={};
 for(const club of ids){
  const source=s.foundation43[club], use=Object.values(s.world40?.people??{}).filter(p=>clubIdAt(p,day)===club&&registry[p.id]?.attrs&&!(s.care[p.id]?.injury?.days>0));
  const sorted=use.sort((a,b)=>b.ovr-a.ovr||(s.condition[b.id]??0)-(s.condition[a.id]??0)||cmp(a.id,b.id));
  const keepers=sorted.filter(p=>p.role==='GK').slice(0,3), field=sorted.filter(p=>p.role!=='GK'),players=[...keepers,...field].slice(0,23);
  if(!keepers.length||field.length<12)throw new RangeError('Plantilla no disponible para '+source.name);
  const color=source.communityKits05?.kits?.[0]?.shirt??'#336e8b';
  const awayColor=source.communityKits05?.kits?.[1]?.shirt??'#e2e8f0';
  teams[club]={id:club,name:source.name,abbr:source.abbr,style:source.style??'balanced',color,awayColor,communitySlots05:cupSlots,slots43:cupSlots.map(role=>({role})),
   players:players.map((p,i)=>{condition[p.id]=s.condition[p.id]??90;care[p.id]={...s.care[p.id],suspension:0,yellows:0};return {...registry[p.id],id:p.id,name:p.name,role:p.role,number:i+1,age:p.age??registry[p.id].age};})};
 }
 return {teams,care,condition};
}
function inviteRoster(s,d,guest){
 const {teams,care,condition}=clubSnapshot(s,d.participants,d.dates[0]);
 const guests=nationalTable(guest).slice(0,2).map(q=>q.id);
 for(const id of guests)for(const p of guest.teams[id].players){care[p.id]=guest.care[p.id];condition[p.id]=guest.condition[p.id];}
 const entrants=[s.clubId,...d.participants.filter(id=>id!==s.clubId),...guests];
 const ids=entrants.flatMap(id=>(teams[id]??guest.teams[id]).players.map(p=>p.id));
 if(new Set(entrants).size!==4||new Set(ids).size!==ids.length)throw new RangeError('Cruce de identidades entre federaciones');
 return {kind:'invitational141',edition:s.year,coach:s.clubId,dates:d.dates,countries:entrants,qualification:d.rankRows.slice(0,2),teams:{...teams,...Object.fromEntries(guests.map(id=>[id,guest.teams[id]]))},care,condition,results:[],round:0,formation:formations.includes(s.shape44)?s.shape44:'433',mentality:'balanced',active:null,visitorReport:guest};
}
function clubCommand141(s,op,id,tt){
 if(!g.CT14NationalEngine)throw new RangeError('No está disponible el motor de verano');
 if(op==='club-open'){
  const d=inviteDecision(s,tt);
  if(d.error||d.live||d.archived)throw new RangeError('Invitacional no habilitado: '+(d.error??'registrado'));
  if(s.visitorQualifier141?.edition===s.year)throw new RangeError('La clasificación visitante ya está abierta');
  return {...s,visitorQualifier141:visitingSquads(s,d.dates[0])};
 }
 if(op==='club-qualify'){
  const d=inviteDecision(s,tt),q=s.visitorQualifier141?.edition===s.year?structuredClone(s.visitorQualifier141):null;
  if(!q||d.error||d.live||d.archived||q.round>=3)throw new RangeError('No hay clasificación visitante pendiente');
  const done=guestDate(s,q,g.CT14NationalEngine);
  if(done.round<3)return {...s,visitorQualifier141:done};
  const post={...s,invitational141:inviteRoster(s,d,done)};delete post.visitorQualifier141;return post;
 }
 const t=s.invitational141?.edition===s.year?structuredClone(s.invitational141):null;
 if(!t||!closedEdition(s,tt)||t.round>=3)throw new RangeError('No hay un encuentro pendiente');
 const next=advanceSummer(s,t,op.slice(5),id);
 const post={...s,invitational141:next};
 if(next.round!==3)return post;
 const edition={edition:s.year,dates:next.dates,qualification:next.qualification,table:nationalTable(next),results:next.results,visitorReport:next.visitorReport,finished:true};
 return {...post,invitationalArchive141:[...(s.invitationalArchive141??[]).filter(x=>x.edition!==edition.edition),edition].slice(-20)};
}
function invitationalHtml(opts){
 const {s,tt,locale:l='es'}=opts,N=identity(opts),d=inviteDecision(s,tt);
 const notes={
  legacy:tr(l,'Esta partida conserva el calendario heredado.','This save keeps its legacy calendar.'),
  cycle:tr(l,'Este verano corresponde a selecciones. El Invitacional alterna cada dos años.','This is a national-teams summer. The Invitational runs every other year.'),
  two:tr(l,'La clasificación requiere cerrar esta temporada y tener al menos una edición anterior completa.','Entry requires completing this season and at least one previous season.'),
  club:tr(l,'Las plazas no se confirman hasta el cierre oficial de la temporada de clubes.','Places are not confirmed until the club season officially closes.'),
  calendar:tr(l,'No hay tres fechas libres de junio antes del inicio de la nueva temporada.','There are not three free June dates before the next season.'),
  sample:tr(l,'No hay dos clubes con suficientes actas oficiales para determinar plazas.','Two clubs with sufficient official records are not available.'),
  rank:tr(l,'Tu club no clasificó a esta edición. Solo acceden los dos primeros elegibles de tu federación.','Your club did not qualify. Only the top two eligible clubs from your federation are invited.'),
 };
 const button=(op,content,val)=>'<button type="button" data-nation14="'+safe(op)+'"'+(val?' data-player14="'+safe(val)+'"':'')+'>'+safe(content)+'</button>';
 const desc='<p class="ct14-season-muted">'+safe(tr(l,'Copa ficticia por invitación dentro de esta Carrera, no Mundial de Clubes ni torneo federativo. Dos plazas de tu ranking y dos plazas visitantes por clasificación de la otra federación. Tres jornadas de puntos; desempates por diferencia, goles a favor y código del club. Los clasificados locales deben tener al menos dos temporadas de partidos oficiales en el ranking.','Fictional in-career invitational, not the Club World Cup or an association tournament. Two places from your ranking and two visiting places via the other federation’s qualification. Three matchdays. Goal difference, goals scored and club code break ties. Local entry requires at least two seasons of official matches in the ranking.'))+'</p>';
 const names=id=>d.live?.teams?.[id]?.name??N(id);
 if(d.live)return summerHtml(d.live,l,button,{title:windowLabel(l,'clubs'),fmt:names,prefix:'club-'})+guestsHtml(d.live.visitorReport,l)+outcomeHistory(s.invitationalArchive141,l,names);
 if(s.visitorQualifier141?.edition===s.year&&!d.error)return guestsHtml(s.visitorQualifier141,l);
 const start=(!d.error&&!d.archived)?button('club-open',tr(l,'Confirmar participación y abrir clasificación','Confirm entry and open qualification')):'';
 const ordered=d.participants?'<ol class="ct14-season-roster rank">'+d.participants.map(id=>'<li><b>'+safe(N(id))+'</b><small>'+safe(id===s.clubId?tr(l,'Tu club','Your club'):tr(l,'Clasificado','Qualified'))+'</small></li>').join('')+'</ol>':'';
 return '<article class="ct14-season-card" data-ct141-invitational><h3>'+safe(windowLabel(l,'clubs'))+'</h3>'+desc+'<p>'+safe(d.archived?tr(l,'Edición registrada. Las actas están disponibles en el historial.','Edition on record; match reports are in the history.'):d.error?notes[d.error]:tr(l,'Tu club consiguió una plaza. Puedes gestionar sus tres encuentros sin avanzar la fecha administrativa del club.','Your club qualified. Manage the three fixtures without advancing the normal club date.'))+'</p>'+ordered+start+'</article>'+outcomeHistory(s.invitationalArchive141,l,N);
}
function outcomeHistory(editions,l,fmt,title=tr(l,'Historial del Invitacional','Invitational history')){
 if(!editions?.length)return '';
 return '<details class="ct14-season-round"><summary>'+safe(title)+'</summary>'+[...editions].reverse().map(a=>'<details class="ct14-season-round"><summary>'+safe(a.edition+'/'+String(a.edition+1).slice(-2))+' · '+safe(a.finished?tr(l,'Campeón: ','Winner: ')+(a.visitorReport?.teams?.[a.table[0].id]?.name??fmt(a.table[0].id)):tr(l,'Participación registrada','Participation recorded'))+'</summary><div class="ct14-season-tie">'+a.results.map(r=>'<article><time datetime="'+safe(r.date)+'">'+safe(dayLabel(l,r.date))+'</time><div><span>'+safe(a.visitorReport?.teams?.[r.home]?.name??fmt(r.home))+'</span><b>'+r.homeGoals+'–'+r.awayGoals+'</b><span>'+safe(a.visitorReport?.teams?.[r.away]?.name??fmt(r.away))+'</span></div></article>').join('')+'</div></details>').join('')+'</details>';
}

function prepareRollover(s){
 const n=s.selection14?.tournament,i=s.invitational141,q=s.visitorQualifier141;
 if([n,i].some(x=>x?.edition===s.year&&x.active))throw new RangeError('Termina el partido de verano antes de iniciar otra temporada.');
 if(n?.edition===s.year&&n.round<3&&n.results.length)s=rememberNational(s,n);
 if(i?.edition===s.year&&i.round<3){
  const end={edition:s.year,dates:i.dates,qualification:i.qualification,table:nationalTable(i),results:i.results,visitorReport:i.visitorReport,finished:false};
  s={...s,invitationalArchive141:[...(s.invitationalArchive141??[]).filter(a=>a.edition!==s.year),end].slice(-20)};
 }
 if(q?.edition===s.year&&q.results.length){
  s={...s,qualifyingArchive141:[...(s.qualifyingArchive141??[]).filter(x=>x.edition!==s.year),q].slice(-20)};
 }
 return s;
}
function visitingSquads(s,firstDate){
 const C=g.Comunidad05,profile=s.profile==='mx'?'eng':'mx';
 const options=s.original14?C.originales(profile):g.CTCatalog05.clubs.filter(c=>c.leagueId===(profile==='eng'?'premier':'ligamx'));
 const id=options[0]?.id,seed=hash('visiting:'+s.year,s.seed);
 const origin=s.original14?C.crearOriginal(profile,id,seed).state:C.crear(g.CTCatalog05,id,{seed,identity:s.community05?.identity??'alias'}).state;
 const possible=Object.keys(origin.foundation43).filter(k=>{
  const p=origin.foundation43[k].players;
  return p.filter(q=>q.role!=='GK').length>=12&&p.some(q=>q.role==='GK')&&!Object.hasOwn(s.foundation43,k);
 });
 const visiting=draw(possible,seed).slice(0,4);
 if(visiting.length!==4)throw new RangeError('No se encontraron cuatro invitados distintos con plantilla suficiente');
 const {teams,care,condition}=clubSnapshot(origin,visiting,origin.world40.civil43.startDate);
 for(const t of Object.values(teams))for(const p of t.players)p.age+=Math.max(0,s.year-origin.year+1);
 return {kind:'qualifier141',edition:s.year,profile,dates:[add(firstDate,-12),add(firstDate,-8),add(firstDate,-4)],countries:visiting,teams,care,condition,results:[],round:0,formation:'433',mentality:'balanced',active:null};
}
function guestDate(s,t,engine){
 for(const f of fixturesNational(t)){
  const attrs={seed:hash(f.id,s.seed),fixture:{...f,day:calendarDay(s,f.date)},teams:t.teams,condition:t.condition,care:t.care,formation:t.formation,mentality:t.mentality};
  const m=engine.start(attrs);
  for(let i=0;i<600&&!m.done;i++)engine.step(m,{});
  if(!m.done)throw new RangeError('Encuentro visitante sin acta final');
  settleSummer(t,m);t.results.push(recapNational(f,m));
 }
 t.round++;return t;
}
function validExtra(s){
 const c=s.visitorQualifier141,t=s.invitational141,a=s.invitationalArchive141;
 if(!c&&!t&&!a)return true;
 if(s.season14!==true)return false;
 const validRecord=(record,n,max)=>record.every(r=>r&&typeof r.id==='string'&&Number.isInteger(r.homeGoals)&&r.homeGoals>=0&&Number.isInteger(r.awayGoals)&&r.awayGoals>=0&&Array.isArray(r.events)&&r.events.length<=max)&&record.length===n&&new Set(record.map(x=>x.id)).size===n;
 function basic(z,maxRound){
  return z&&Number.isInteger(z.edition)&&z.edition>=2025&&z.edition<=s.year&&[0,1,2,3].includes(z.round)&&z.round<=maxRound&&Array.isArray(z.countries)&&z.countries.length===4&&new Set(z.countries).size===4&&Array.isArray(z.dates)&&z.dates.length===3&&z.dates.every((d,i)=>/^\d{4}-06-\d\d$/.test(d)&&(!i||d===add(z.dates[0],i*4)))&&Array.isArray(z.results)&&validRecord(z.results,2*z.round,600)&&z.results.every((r,i)=>fixturesNational(z,Math.floor(i/2)).some(f=>f.id===r.id&&f.home===r.home&&f.away===r.away&&f.date===r.date))&&
   z.countries.every(id=>z.teams?.[id]?.players?.length>=13&&z.teams[id].players.length<=23&&z.teams[id].players.some(p=>p.role==='GK'))&&
   new Set(z.countries.flatMap(id=>z.teams[id].players.map(p=>p.id))).size===z.countries.reduce((n,id)=>n+z.teams[id].players.length,0)&&(!z.active||z.active.league?.fixtureId===fixturesNational(z).find(f=>f.coach)?.id);
 }
 if(c&&(!basic(c,2)||c.kind!=='qualifier141'||c.profile===(s.profile==='mx'?'mx':'eng')||!c.countries.every(id=>!(id in s.foundation43))))return false;
 if(t&&(!basic(t,3)||t.kind!=='invitational141'||t.coach!==t.countries[0]||!t.visitorReport?.results||!validRecord(t.visitorReport.results,6,600)||t.countries.filter(id=>id in s.foundation43).length!==2))return false;
 return !a||Array.isArray(a)&&a.length<=20&&a.every(x=>typeof x.finished==='boolean'&&Array.isArray(x.results)&&(x.finished?[6]:[0,2,4]).includes(x.results.length)&&validRecord(x.results,x.results.length,600)&&x.visitorReport?.results&&validRecord(x.visitorReport.results,6,600));
}
function guestsHtml(t,l){
 if(!t)return '';
 const table=nationalTable(t),N=id=>t.teams[id]?.name??id;
 const label=tr(l,t.profile==='eng'?'Federación inglesa':'Federación mexicana',t.profile==='eng'?'English federation':'Mexican federation');
 return '<article class="ct14-season-card" data-ct141-guests><h3>'+safe(tr(l,'Clasificación de invitados','Guest qualification'))+'</h3><p>'+safe(label+' · '+tr(l,'cuatro clubes de un grupo invitado congelado. Dos consiguen plaza tras tres jornadas con el motor. No es una segunda Carrera.','four clubs from a frozen guest pool. Two qualify after three real matchdays. It is not a second career.'))+'</p>'+
 '<ol class="ct14-season-roster rank">'+table.map((r,i)=>'<li><b>'+(i+1)+'</b><div><strong>'+safe(N(r.id))+'</strong><small>'+r.p+' PJ · '+r.gf+':'+r.ga+'</small></div><b>'+r.points+' pts</b>'+(t.round===3&&i<2?badge(tr(l,'Plaza','Qualified'),'✓'):'')+'</li>').join('')+'</ol>'+
 '<details class="ct14-season-round"><summary>'+safe(tr(l,'Fechas y actas de clasificación','Qualifying dates and results'))+'</summary>'+[0,1,2].map(i=>'<div class="ct14-season-tie">'+fixturesNational(t,i).map(f=>{
  const r=t.results.find(x=>x.id===f.id);return '<article><time datetime="'+safe(f.date)+'">'+safe(dayLabel(l,f.date))+'</time><div><span>'+safe(N(f.home))+'</span><b>'+safe(r?r.homeGoals+'–'+r.awayGoals:'vs')+'</b><span>'+safe(N(f.away))+'</span></div></article>';
 }).join('')+'</div>').join('')+'</details>'+
 (t.round<3?'<button type="button" data-nation14="club-qualify">'+safe(tr(l,'Disputar fecha de clasificación','Run qualifying matchday')+' · '+dayLabel(l,t.dates[t.round]))+'</button>':'')+'</article>';
}

const internationalIds=['europe-a','europe-b','europe-c','north-champions','north-crossborder'];
function nationalPanel(opts){
 const {s,tt,locale:l='es'}=opts,N=identity(opts),d=selection(s),p=d.appointment;
 const contests=internationalIds.filter(id=>tt.status?.tournaments?.[id]);const national=nationalName(d.nation,l),byId=new Map(d.candidates.map(x=>[x.p.id,x]));
 const button=(op,text,id=null)=>'<button type="button" data-nation14="'+safe(op)+'"'+(id?' data-player14="'+safe(id)+'"':'')+'>'+safe(text)+'</button>';
 const called=new Set(p?.callups??[]);
 const locked=p?.tournament?.edition===s.year&&p.tournament.round<3;
 const row=x=>'<li><div><b>'+safe(x.p.name)+'</b><small>'+safe(N(x.club))+' · '+safe(en(l)?x.p.role:position[x.p.role]??x.p.role)+'</small></div><strong>'+safe(x.p.ovr)+' <small>OVR</small></strong>'+(p&&d.eligible&&!locked?button('toggle',called.has(x.p.id)?tr(l,'Retirar','Drop'):tr(l,'Convocar','Call up'),x.p.id):'')+'</li>';
 const control=p?'<div class="ct14-season-actions">'+(!locked?button('auto',tr(l,'Convocatoria recomendada','Recommend squad')):'')+(!(p.tournament?.edition===s.year&&p.tournament?.active)?button('resign',tr(l,'Dejar el cargo','Resign')):'')+'</div>':d.eligible?'<div class="ct14-season-actions">'+button('appoint',tr(l,'Aceptar el cargo de selección','Accept national appointment'))+'</div>':'';
 const editions=s.nationsArchive14??p?.history??[];
 const history=outcomeHistory(editions,l,id=>nationalName(id,l),tr(l,'Historial de selecciones y actas','National-team history and reports'));
 const desc=p?tr(l,'Diriges al club y elaboras la convocatoria de ','You manage the club and select the squad for ')+national+'.':d.eligible?tr(l,'Puedes asumir la planificación de la selección sin abandonar tu club.','You can accept the national planning post without leaving your club.'):s.season14!==true?tr(l,'Esta partida anterior conserva su calendario y reglas.','This older save retains its calendar and rules.'):tr(l,'No existe un grupo de jugadores elegibles y disponibles suficiente para el cargo ahora.','There is not a large enough pool of eligible and available players for the appointment.');
 const cup=tournamentHtml(opts,d,button);
 return area('international',tr(l,'Temporada','Season'),tr(l,'Fútbol internacional','International football'),tr(l,'Clubes clasificados y convocatorias de selección.','Qualified clubs and national call-ups.'),
  '<article class="ct14-season-card"><div class="ct14-season-cardtitle"><h3>'+safe(national)+'</h3>'+badge(d.candidates.length,tr(l,'elegibles en tu universo','eligible in this universe'))+'</div><p aria-live="polite">'+safe(desc)+'</p><p class="ct14-season-muted">'+safe(tr(l,'La nacionalidad registrada en la partida define el grupo convocable; no equivale a una validación federativa real. El cargo, las convocatorias y las actas de la Copa de Selecciones se guardan junto a tu Carrera.','Recorded nationality defines the selection pool; this is not an official eligibility check. Appointment, squad lists and Nations Cup records persist in your career.'))+'</p>'+control+
  (p?'<h4>'+safe(tr(l,'Convocatoria','Squad'))+' · '+p.callups.length+'/23</h4><ul class="ct14-season-roster">'+p.callups.map(id=>byId.has(id)?row(byId.get(id)):'<li>'+safe(s.world40?.people?.[id]?.name??'')+' · '+safe(tr(l,'No disponible hoy','Unavailable today'))+'</li>').join('')+'</ul>':'')+
  '<details class="ct14-season-round"><summary>'+safe(tr(l,'Consultar jugadores elegibles','Browse eligible players'))+'</summary><ul class="ct14-season-roster">'+d.candidates.filter(x=>!called.has(x.p.id)).slice(0,44).map(row).join('')+'</ul></details></article>'+
  '<article class="ct14-season-card"><h3>'+safe(tr(l,'Ventanas de verano','Summer windows'))+'</h3><ul class="ct14-season-roster">'+futureWindows(s,l)+'</ul></article>'+cup+history+invitationalHtml(opts)+'<h3>'+safe(tr(l,'Torneos internacionales de clubes','International club tournaments'))+'</h3>'+intlCardsHtml151(opts)+(contests.length?cupPanels(opts,false,contests):''));
}

// === R15.1 · Competiciones internacionales (CT05) y Vitrina del club ===
const intlCatalog151={
 'north-champions':{es:'Copa de Campeones de Norteamérica',en:'North America Champions Cup',region:'mx',slots:[1,4],prizeBase:.040,roundBase:.018,champBase:.060,rep:4,fans:5,trust:6,color:'#ffd35b'},
 'north-crossborder':{es:'Copa de Fronteras',en:'Cross-Border Cup',region:'mx',slots:[1,8],prizeBase:.025,roundBase:.012,champBase:.040,rep:3,fans:4,trust:4,color:'#5effb9'},
 'europe-a':{es:'Copa de Campeones de Europa',en:'European Champions Cup',region:'eng',slots:[1,4],prizeBase:.050,roundBase:.020,champBase:.070,rep:5,fans:5,trust:7,color:'#ffd35b'},
 'europe-b':{es:'Copa de Europa',en:'European Cup',region:'eng',slots:[5,6],prizeBase:.030,roundBase:.014,champBase:.045,rep:3,fans:4,trust:5,color:'#53caff'},
 'europe-c':{es:'Copa de Conferencias',en:'Conference Cup',region:'eng',slots:[7,7],prizeBase:.020,roundBase:.010,champBase:.030,rep:2,fans:3,trust:4,color:'#7ef0b8'}
};
function intlTable151(s,tt){
 const ts=tt?.status?.tournaments??{};
 const main=s.profile==='mx'?(ts.clausura?.table?.length?ts.clausura:ts.apertura):ts.league;
 const table=main?.table??[];
 const pos=table.findIndex(r=>r.id===s.clubId);
 return {table,pos:pos>=0?pos+1:null,played:table.reduce((a,r)=>a+(r.played??0),0)};
}
function intlZones151(s,tt){
 const region=s.profile==='mx'?'mx':'eng';
 const comps=Object.entries(intlCatalog151).filter(([,v])=>v.region===region).map(([id,v])=>({id,...v}));
 const {table,pos,played}=intlTable151(s,tt);
 const qualified=comps.filter(c=>pos!==null&&pos>=c.slots[0]&&pos<=c.slots[1]);
 return {region,comps,table,pos,played,qualified};
}
function intlForeignPool151(region,excludeIds){
 const cat=g.CTCatalog05;
 const worlds=cat?.worldLeagues??[];
 const want=region==='mx'?['mls']:["greece","bundesliga","ligue1","eredivisie","portugal"];
 const picked=[];
 for(const lid of want){
  const wl=worlds.find(w=>w.id===lid);
  if(wl?.clubs)for(const c of wl.clubs)if(!excludeIds.has(c.id))picked.push({id:c.id,name:c.name,league:wl.name,rating:Math.round((c.players??[]).reduce((a,p)=>a+(p.rating??74),0)/Math.max(1,(c.players??[]).length))});
 }
 return picked;
}
function ensureIntl151(s,tt,compId,N){
 s.intl151??={};
 const key=compId+':'+s.year;
 if(s.intl151[key])return s.intl151[key];
 const cfg=intlCatalog151[compId];if(!cfg)return null;
 const {table}=intlTable151(s,tt);
 const domestic=table.slice(0,8).map(r=>({id:r.id,name:N(r.id),league:s.profile==='mx'?'Liga Mexicana':'Liga local',rating:s.world40?.clubs?.[r.id]?.reputation??72}));
 const seen=new Set([s.clubId]);
 const entrants=[{id:s.clubId,name:N(s.clubId),league:s.profile==='mx'?'Liga Mexicana':'Tu liga',rating:s.world40?.clubs?.[s.clubId]?.reputation??74}];
 for(const d of domestic){if(entrants.length>=3)break;if(!seen.has(d.id)){seen.add(d.id);entrants.push(d);}}
 const foreign=intlForeignPool151(cfg.region,seen);
 const mixed=draw(foreign,hash('intl151:'+key,s.seed));
 for(const f of mixed){if(entrants.length>=8)break;seen.add(f.id);entrants.push(f);}
 while(entrants.length<8){const idx=entrants.length+1;entrants.push({id:'inv151-'+compId+'-'+idx,name:'Club Continental '+idx,league:'Invitado',rating:72});}
 const qf=[[0,7],[1,6],[2,5],[3,4]].map(([a,b],i)=>({id:key+':qf:'+i,home:entrants[a],away:entrants[b],score:null,winner:null}));
 const ed={key,compId,year:s.year,round:0,rounds:['Cuartos de final','Semifinales','Final'],matches:{0:qf,1:[],2:[]},champion:null,eliminated:false,prizesPaid:[]};
 s.intl151[key]=ed;
 return ed;
}
function simIntlMatch151(seed,match){
 const h=hash(match.id+':'+match.home.id+':'+match.away.id,seed);
 const diff=(match.home.rating-match.away.rating)*.035;
 const hg=Math.max(0,Math.min(5,Math.floor(((h%1000)/1000)*3.2+diff+.5)));
 const ag=Math.max(0,Math.min(5,Math.floor((((h>>8)%1000)/1000)*2.8-diff+.35)));
 const winner=hg>ag?match.home:ag>hg?match.away:((h&1)?match.home:match.away);
 const pen=hg===ag?((h&1)?' (4–3 pen.)':' (3–4 pen.)'):'';
 match.score=hg+'–'+ag+pen;match.winner=winner;
 return match;
}
function playIntlRound151(s,tt,compId,N,commandFn){
 const cfg=intlCatalog151[compId];if(!cfg)return {ok:false,msg:'Competición no disponible.'};
 const ed=ensureIntl151(s,tt,compId,N);
 if(!ed||ed.champion)return {ok:false,msg:'Esta edición ya concluyó.'};
 const r=ed.round, list=ed.matches[r]??[];
 if(!list.length)return {ok:false,msg:'No hay cruces pendientes.'};
 for(const m of list)simIntlMatch151(s.seed+r*97,m);
 const myMatch=list.find(m=>m.home.id===s.clubId||m.away.id===s.clubId);
 const wonRound=myMatch&&myMatch.winner?.id===s.clubId;
 const base=s.world40?.club79?.clubs?.[s.clubId]?.base??250000000;
 if(r===0&&!ed.prizesPaid.includes('qual')){
  ed.prizesPaid.push('qual');
  commandFn?.({kind:'worldIntl151',id:ed.key+':qual',amount:Math.round(base*cfg.prizeBase),rep:1,fans:2,trust:2,note:'Clasificación a '+cfg.es});
 }
 if(wonRound){
  const pTag='r'+r;
  if(!ed.prizesPaid.includes(pTag)){
   ed.prizesPaid.push(pTag);
   const isFinal=r===2;
   commandFn?.({kind:'worldIntl151',id:ed.key+':'+pTag,amount:Math.round(base*(isFinal?cfg.champBase:cfg.roundBase)),rep:isFinal?cfg.rep:1,fans:isFinal?cfg.fans:1.5,trust:isFinal?cfg.trust:2,note:(isFinal?'Campeón de ':'Avance en ')+cfg.es});
  }
 }else if(myMatch){ed.eliminated=true;}
 if(r<2){
  const next=[];
  for(let i=0;i<list.length;i+=2)next.push({id:ed.key+':r'+(r+1)+':'+(i/2),home:list[i].winner,away:list[i+1].winner,score:null,winner:null});
  ed.matches[r+1]=next;ed.round=r+1;
 }else{
  ed.champion=list[0].winner;
  s.intlArchive151??=[];
  if(!s.intlArchive151.some(x=>x.key===ed.key))s.intlArchive151.push({key:ed.key,competition:compId,year:s.year,champion:ed.champion.id,championName:ed.champion.name});
 }
 return {ok:true,ed,wonRound};
}
function intlCardsHtml151(opts){
 const {s,tt,locale:l='es'}=opts, N=identity(opts);
 const z=intlZones151(s,tt);
 const proj=z.qualified.length
  ? tr(l,'Si termina hoy: clasificas a ','If it ended today: qualified for ')+z.qualified.map(c=>tr(l,c.es,c.en)).join(' + ')
  : (z.pos?tr(l,'Posición actual #'+z.pos+' · Sube al top '+Math.max(...z.comps.map(c=>c.slots[1]))+' para entrar a copas internacionales.','Current rank #'+z.pos+' · Climb into top '+Math.max(...z.comps.map(c=>c.slots[1]))+' for continental spots.'):tr(l,'Disputa jornadas de liga para abrir tu proyección internacional.','Play league matches to open continental projection.'));
 const zonePills=z.comps.map(c=>'<span class="ct151-zone-pill" style="--zc:'+c.color+'"><b>'+c.slots[0]+(c.slots[1]>c.slots[0]?'–'+c.slots[1]:'')+'°</b> '+safe(tr(l,c.es,c.en))+'</span>').join('');
 const cards=z.comps.map(c=>{
  const key=c.id+':'+s.year, ed=s.intl151?.[key];
  const inZone=z.qualified.some(q=>q.id===c.id)||Boolean(ed);
  const base=s.world40?.club79?.clubs?.[s.clubId]?.base??250000000;
  const curr=s.world40?.finance78?.clubs?.[s.clubId]?.currency??(s.profile==='eng'?'GBP':'MXN');
  const fmtM=v=>new Intl.NumberFormat('es-MX',{style:'currency',currency:curr,notation:'compact',maximumFractionDigits:1}).format(v/100);
  const roundsHtml=ed?[0,1,2].filter(r=>ed.matches[r]?.length).map(r=>'<div class="ct151-round"><h5>'+safe(ed.rounds[r])+'</h5><ul>'+ed.matches[r].map(m=>'<li class="'+((m.home.id===s.clubId||m.away.id===s.clubId)?'mine':'')+'"><span>'+safe(m.home.name)+' <small>('+safe(m.home.league)+')</small></span><b>'+safe(m.score??'vs')+'</b><span>'+safe(m.away.name)+' <small>('+safe(m.away.league)+')</small></span></li>').join('')+'</ul></div>').join(''):'';
  const btn=ed?.champion
   ?'<span class="ct151-champ-tag">🏆 '+safe(tr(l,'Campeón: ','Champion: ')+ed.champion.name)+'</span>'
   :(inZone?'<button type="button" class="ct151-intl-btn" data-intl151-play="'+safe(c.id)+'">'+safe(ed?tr(l,'Disputar '+ed.rounds[ed.round],'Play '+ed.rounds[ed.round]):tr(l,'Abrir cuadro internacional','Open continental draw'))+'</button>'
   :'<span class="ct151-locked-tag">'+safe(tr(l,'Requiere terminar '+c.slots[0]+'°–'+c.slots[1]+'° en liga','Requires finishing '+c.slots[0]+'–'+c.slots[1]+' in league'))+'</span>');
  return '<article class="ct14-season-card ct151-intl-card" style="--zc:'+c.color+'"><div class="ct14-season-cardtitle"><h3>'+safe(tr(l,c.es,c.en))+'</h3>'+badge(c.slots[0]+(c.slots[1]>c.slots[0]?'–'+c.slots[1]:'')+'°',tr(l,'Plaza liga','League berth'))+'</div><p class="ct14-season-muted">'+safe(tr(l,'Recompensa real en caja: ','Real prize money: ')+fmtM(base*c.prizeBase)+tr(l,' por clasificar · ',' to qualify · ')+fmtM(base*c.champBase)+tr(l,' al campeón + reputación y directiva.',' for winner + rep & board trust.'))+'</p>'+roundsHtml+'<div class="ct151-intl-foot">'+btn+'</div></article>';
 }).join('');
 return '<section class="ct151-intl-wrap"><header class="ct151-intl-banner"><div><small>'+safe(tr(l,'RECOMPENSA INTERNACIONAL','CONTINENTAL REWARD'))+'</small><h4>'+safe(proj)+'</h4></div><div class="ct151-zone-row">'+zonePills+'</div></header><div class="ct14-season-grid">'+cards+'</div></section>';
}
function trophySvg151(kind){
 const paths={
  league:'M16 8h24v14a12 12 0 0 1-24 0zm0 5H7v6a10 10 0 0 0 10 10m23-16h9v6a10 10 0 0 1-10 10M28 34v11m-11 4h22',
  liguilla:'M14 9h28l-4 17a10 10 0 0 1-20 0ZM14 14H6v6a8 8 0 0 0 8 8m28-14h8v6a8 8 0 0 1-8 8M28 35v10m-12 4h24M28 14l2.5 5 5.5.8-4 3.8 1 5.4-5-2.6-5 2.6 1-5.4-4-3.8 5.5-.8Z',
  cup:'M18 7h20v15a10 10 0 0 1-20 0Zm0 5h-7v5a7 7 0 0 0 7 7m20-12h7v5a7 7 0 0 1-7 7M28 32v13m-10 4h20',
  intl:'M28 6l6 10 11 2-8 8 2 11-11-5-11 5 2-11-8-8 11-2ZM28 37v10m-12 4h24'
 };
 return '<svg viewBox="0 0 56 56" aria-hidden="true"><path d="'+(paths[kind]??paths.league)+'" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
}
function clubRecords151(s,tt,N){
 const ownRes=played(s).filter(r=>own(r,s.clubId));
 const intlWon=(s.intlArchive151??[]).filter(x=>x.champion===s.clubId).map(x=>({competition:x.competition,year:x.year}));
 const won=[...titles(s,tt),...intlWon];
 let bestUnbeaten=0,curUnbeaten=0,bestCS=0,curCS=0,biggestWin=null,comeback=false;
 for(const r of ownRes){
  const isHome=r.home===s.clubId, gf=isHome?r.homeGoals:r.awayGoals, ga=isHome?r.awayGoals:r.homeGoals;
  if(gf>=ga){curUnbeaten++;bestUnbeaten=Math.max(bestUnbeaten,curUnbeaten);}else curUnbeaten=0;
  if(ga===0){curCS++;bestCS=Math.max(bestCS,curCS);}else curCS=0;
  if(gf>ga&&(!biggestWin||(gf-ga)>(biggestWin.diff)||(gf-ga)===biggestWin.diff&&gf>biggestWin.gf)){
   biggestWin={diff:gf-ga,gf,ga,opp:N(isHome?r.away:r.home),date:r.date??''};
  }
  if(gf>ga&&ga>=2&&gf>=3)comeback=true;
 }
 const pStats=new Map();
 const actas=[...(s.actas43??[]),...(s.archive??[]).flatMap(a=>a.actas43??[])];
 for(const a of actas){
  const isH=a.home===s.clubId, isA=a.away===s.clubId;if(!isH&&!isA)continue;
  const ga=isH?a.awayGoals:a.homeGoals;
  for(const p of (a.players??[])){
   if(p.clubId!==s.clubId||!(p.minutes>0))continue;
   const cur=pStats.get(p.id)??{id:p.id,name:s.world40?.people?.[p.id]?.name??p.name??p.id,role:s.world40?.people?.[p.id]?.role??p.role??'',goals:0,assists:0,apps:0,mins:0,ratingSum:0,ratingN:0,cs:0};
   cur.goals+=p.goals??0;cur.assists+=p.assists??0;cur.apps++;cur.mins+=p.minutes??0;
   if(Number.isFinite(p.performance?.rating)){cur.ratingSum+=p.performance.rating;cur.ratingN++;}
   if(ga===0&&cur.role==='GK')cur.cs++;
   pStats.set(p.id,cur);
  }
 }
 const list=[...pStats.values()];
 const topScorer=list.filter(p=>p.goals>0).sort((a,b)=>b.goals-a.goals||a.apps-b.apps)[0]??null;
 const topAssist=list.filter(p=>p.assists>0).sort((a,b)=>b.assists-a.assists||a.apps-b.apps)[0]??null;
 const bestPlayer=list.filter(p=>p.ratingN>=1).sort((a,b)=>(b.ratingSum/b.ratingN)-(a.ratingSum/a.ratingN)||b.apps-a.apps)[0]??null;
 const bestGK=list.filter(p=>p.role==='GK').sort((a,b)=>b.cs-a.cs||((b.ratingSum/Math.max(1,b.ratingN))-(a.ratingSum/Math.max(1,a.ratingN))))[0]??null;
 const mostApps=list.sort((a,b)=>b.apps-a.apps||b.mins-a.mins)[0]??null;
 const myRow=intlTable151(s,tt).table.find(r=>r.id===s.clubId);
 const bestPts=Math.max(myRow?.points??0,...(s.archive??[]).map(a=>0));
 const youthMins=s.world40?.club79?.clubs?.[s.clubId]?.board?.youthMinutes??0;
 const precBuilt=Object.values(s.world40?.club79?.clubs?.[s.clubId]?.precinct151?.levels??{}).reduce((a,b)=>a+b,0);
 const intlDone=Object.keys(s.intl151??{}).length>0||intlWon.length>0||intlZones151(s,tt).qualified.length>0;
 const achievements=[
  {id:'champ',name:'Campeón',desc:'Conquistar un título oficial con el club.',done:won.length>0,prog:won.length+'/1'},
  {id:'unbeaten',name:'Invicto 5+',desc:'Encadenar 5 o más partidos oficiales sin derrota.',done:bestUnbeaten>=5,prog:Math.min(5,bestUnbeaten)+'/5'},
  {id:'rout',name:'Goleada 4+',desc:'Ganar un partido oficial por 4 o más goles de diferencia.',done:Boolean(biggestWin&&biggestWin.diff>=4),prog:biggestWin?'+'+biggestWin.diff:'0'},
  {id:'wall',name:'Muro defensivo',desc:'Sumar 3 porterías a cero consecutivas.',done:bestCS>=3,prog:Math.min(3,bestCS)+'/3'},
  {id:'intl',name:'Pasaporte internacional',desc:'Clasificar o disputar una copa continental.',done:intlDone,prog:intlDone?'En zona':'Pendiente'},
  {id:'comeback',name:'Remontada épica',desc:'Ganar un partido vibrante con 3+ goles tras encajar 2+.',done:comeback,prog:comeback?'Logrado':'0/1'},
  {id:'youth',name:'Cantera en cancha',desc:'Acumular 300+ minutos con futbolistas Sub-22.',done:youthMins>=300,prog:Math.min(300,Math.round(youthMins))+'/300 min'},
  {id:'precinct',name:'Fortaleza comercial',desc:'Construir 3 o más niveles en el entorno del estadio.',done:precBuilt>=3,prog:Math.min(3,precBuilt)+'/3'}
 ];
 return {won,ownRes,topScorer,topAssist,bestPlayer,bestGK,mostApps,biggestWin,bestUnbeaten,bestPts,achievements};
}
function renderVitrina151(opts){
 const {s,tt,locale:l='es'}=opts, N=identity(opts);
 const rec=clubRecords151(s,tt,N);
 if(globalThis.CT1542Core?.CORE_HELPERS_1542?.syncTrophyRoom&&s?.world40&&rec?.won?.length){
  try{globalThis.CT1542Core.CORE_HELPERS_1542.syncTrophyRoom(s.world40,s.clubId,rec.won.map(t=>({competition:t.competition,label:t.competition,season:t.year||s.world40.season||1})));}catch{}
 }
 const pending=tr(l,'Por registrarse esta temporada','To be recorded this season');
 const shelfSpecs=s.profile==='mx'?[
  ['apertura','Liguilla Apertura','liguilla'],
  ['clausura','Liguilla Clausura','liguilla'],
  ['cup','Copa Nacional','cup'],
  ['north-champions','Copa de Campeones de Norteamérica','intl'],
  ['north-crossborder','Copa de Fronteras','intl'],
  ['nations141','Copa de Selecciones','intl']
 ]:[
  ['league','Título de Liga','league'],
  ['cup','Copa Nacional','cup'],
  ['europe-a','Copa de Campeones de Europa','intl'],
  ['europe-b','Copa de Europa','intl'],
  ['europe-c','Copa de Conferencias','intl'],
  ['nations141','Copa de Selecciones','intl']
 ];
 const shelves=shelfSpecs.map(([cid,cname,kind])=>{
  const hits=rec.won.filter(w=>w.competition===cid);
  const owned=hits.length>0;
  return '<article class="ct151-trophy-slot '+(owned?'owned':'locked')+'">'+trophySvg151(kind)+'<strong>'+safe(cname)+'</strong><small>'+(owned?hits.length+'× · '+hits.map(h=>h.year+'/'+String(h.year+1).slice(-2)).join(', '):tr(l,'Por conquistar','Yet to win'))+'</small></article>';
 }).join('');
 const awards=[
  ['Máximo goleador',rec.topScorer?rec.topScorer.name+' · '+rec.topScorer.goals+' goles ('+rec.topScorer.apps+' PJ)':pending],
  ['Mejor jugador',rec.bestPlayer?rec.bestPlayer.name+' · '+(rec.bestPlayer.ratingSum/rec.bestPlayer.ratingN).toFixed(2)+' media':pending],
  ['Mejor portero',rec.bestGK?rec.bestGK.name+' · '+rec.bestGK.cs+' vallas invictas':pending],
  ['Máximo asistente',rec.topAssist?rec.topAssist.name+' · '+rec.topAssist.assists+' asist.':pending],
  ['Más partidos',rec.mostApps?rec.mostApps.name+' · '+rec.mostApps.apps+' PJ ('+rec.mostApps.mins+' min)':pending],
  ['Mayor goleada',rec.biggestWin?rec.biggestWin.gf+'–'+rec.biggestWin.ga+' vs '+rec.biggestWin.opp:pending],
  ['Mejor racha invicta',rec.bestUnbeaten?rec.bestUnbeaten+' partidos seguidos':pending],
  ['Récord de puntos',rec.bestPts?rec.bestPts+' pts en torneo actual':pending]
 ].map(([k,v])=>'<div class="ct151-award-row"><small>'+safe(k)+'</small><b>'+safe(v)+'</b></div>').join('');
 const achs=rec.achievements.map(a=>'<article class="ct151-ach '+(a.done?'done':'')+'"><div><strong>'+(a.done?'★ ':'○ ')+safe(a.name)+'</strong><p>'+safe(a.desc)+'</p></div><span class="ct151-ach-prog">'+safe(a.prog)+'</span></article>').join('');
 const ligasCount=rec.won.filter(w=>['league','apertura','clausura'].includes(w.competition)).length;
 const copasCount=rec.won.filter(w=>w.competition==='cup').length;
 const intlCount=rec.won.filter(w=>['north-champions','north-crossborder','europe-a','europe-b','europe-c','nations141'].includes(w.competition)).length;
 return area('trophies',tr(l,'Club','Club'),tr(l,'Vitrina e historial del club','Club trophy cabinet & records'),N(s.clubId)+' · '+safe(tr(l,'Palmarés, logros y premios de temporada','Honours, milestones and season awards')),
  '<div class="ct151-palmares-bar"><div><small>Títulos totales</small><b>'+rec.won.length+'</b></div><div><small>Ligas / Liguillas</small><b>'+ligasCount+'</b></div><div><small>Copas nacionales</small><b>'+copasCount+'</b></div><div><small>Internacionales</small><b>'+intlCount+'</b></div><div><small>Partidos jugados</small><b>'+rec.ownRes.length+'</b></div></div>'+
  '<section class="ct151-cabinet"><h3>'+safe(tr(l,'Vitrina de trofeos','Trophy cabinet'))+'</h3><div class="ct151-shelf">'+shelves+'</div></section>'+
  '<section class="ct14-season-card"><h3>'+safe(tr(l,'Premios de temporada y récords históricos','Season awards & club records'))+'</h3><div class="ct151-awards-grid">'+awards+'</div></section>'+
  '<section class="ct14-season-card"><h3>'+safe(tr(l,'Logros e hitos del club','Club achievements'))+'</h3><div class="ct151-ach-grid">'+achs+'</div></section>');
}

function render(section,opts){
 const {s,tt,locale:l='es'}=opts,N=identity(opts),type={rank:'ranking',rivals:'rivalries'}[section]??section;
 if(type==='cups')return area(type,tr(l,'Temporada','Season'),tr(l,'Copas y torneos continentales','Cups & continental tournaments'),tr(l,'Champions, Copa de Campeones de Norteamérica, Copa de Fronteras y Copa Nacional jugables en cancha real.','Continental tournaments and national cup playable on the real pitch.'),(g.CT154Torneos?g.CT154Torneos.renderContinentalSection(s,tt,l):intlCardsHtml151(opts))+cupPanels(opts));
 if(type==='trophies')return renderVitrina151(opts);
 if(type==='ranking'){
  const rows=rank(s),invite=inviteDecision(s,tt),qualified=new Set(invite.live?.qualification?.map(q=>q.id)??invite.archived?.qualification?.map(q=>q.id)??invite.participants??[]),ix=rows.findIndex(x=>x.id===s.clubId);
  return area(type,tr(l,'Temporada','Season'),tr(l,'Ranking interclubes','Interclub ranking'),tr(l,'Rendimiento oficial de las últimas tres ediciones. 3/1/0 puntos por victoria/empate/derrota, divididos entre partidos. Desempate por diferencia y goles por partido. Sus resultados cerrados determinan plazas locales al Invitacional.','Official results across the last three seasons. 3/1/0 per win/draw/loss, divided by games. Goal difference and goals per match break ties. Closed results determine local Club Invitational places.'),
   invitationalHtml(opts)+(rows.length?'<div class="ct14-season-card"><div class="ct14-season-cardtitle"><h3>'+safe(tr(l,'Clubes con resultados','Clubs with results'))+'</h3>'+(ix>=0?badge('#'+(ix+1),N(s.clubId)):'')+'</div><ol class="ct14-season-roster rank">'+rows.map((x,i)=>'<li '+(x.id===s.clubId?'class="mine"':'')+'><b>'+(i+1)+'</b><div><strong>'+safe(N(x.id))+'</strong><small>'+(qualified.has(x.id)?safe(tr(l,'Plaza confirmada · ','Confirmed place · ')):'')+x.p+' '+tr(l,'PJ','P')+' · '+x.points+' '+tr(l,'puntos','points')+'</small></div><b>'+x.ppg.toLocaleString(en(l)?'en-GB':'es-MX',{minimumFractionDigits:2,maximumFractionDigits:2})+' <small>'+tr(l,'pts/partido','pts/match')+'</small></b></li>').join('')+'</ol></div>':'<p class="ct14-season-empty">'+safe(tr(l,'El ranking se abre cuando se registra el primer resultado oficial.','The ranking opens once the first official result is recorded.'))+'</p>'));
 }
 if(type==='rivalries'){
  const list=played(s).filter(r=>own(r,s.clubId)),club=s.foundation43?.[s.clubId],known=(club?.communityRivals05??[]).filter(id=>id in (s.foundation43??{})),fixture=(tt.batch??[]).find(f=>own(f,s.clubId));
  const ownNext=fixture??[...tt.season.fixtures,...Object.values(tt.status.tournaments).flatMap(t=>t.playoffs?.fixtures??[])].filter(f=>own(f,s.clubId)&&!list.some(r=>r.id===f.id)).sort((a,b)=>cmp(a.date,b.date))[0],rivalNext=ownNext&&(ownNext.home===s.clubId?ownNext.away:ownNext.home);
  const rivalIds=[...new Set([...known,...(rivalNext?[rivalNext]:[]),...list.slice(-5).map(r=>r.home===s.clubId?r.away:r.home)])];
  return area(type,tr(l,'Medios','Media'),tr(l,'Rivales y rivalidades','Opponents and rivalries'),tr(l,'Historial y contexto del próximo duelo; los resultados vienen de las actas de tu Carrera.','History and next opponent context from your career’s official results.'),
   rivalIds.length?'<div class="ct14-season-grid">'+rivalIds.map(id=>{
    const games=list.filter(r=>own(r,id)).slice(-5).reverse();
    return '<article class="ct14-season-card"><div class="ct14-season-cardtitle"><h3>'+safe(N(id))+'</h3>'+(id===rivalNext?badge(tr(l,'Próximo rival','Next opponent'),dayLabel(l,ownNext.date)):known.includes(id)?badge(tr(l,'Rivalidad','Rivalry'),tr(l,'del club','club identity')):'')+'</div>'+
      (games.length?'<ul class="ct14-season-roster">'+games.map(r=>'<li><time datetime="'+safe(r.date)+'">'+safe(r.date?dayLabel(l,r.date):r.edition)+'</time><div>'+safe(N(r.home))+' <b>'+r.homeGoals+'–'+r.awayGoals+'</b> '+safe(N(r.away))+'</div></li>').join('')+'</ul>':'<p>'+tr(l,'Sin enfrentamientos registrados en esta partida.','No recorded meetings in this career.')+'</p>')+'</article>';
   }).join('')+'</div>':'<p class="ct14-season-empty">'+safe(tr(l,'Las rivalidades aparecen conforme avanza el historial de tu club.','Opponent records appear as your club’s history develops.'))+'</p>');
 }
 if(type==='international')return area(type,tr(l,'Selecciones','International'),tr(l,'Mundial de 32 selecciones','32-Nation World Cup'),tr(l,'8 grupos (A–H), Octavos fijos, Cuartos, Semis, Final y 3.er puesto en sede neutral jugables en cancha real.','8 groups (A–H), fixed Round of 16, QF, SF, Final & 3rd place playable on the real pitch.'),(g.CT154Torneos?g.CT154Torneos.renderWorldCupSection(s,l):nationalPanel(opts)));
 return '';
}
const api=Object.freeze({buildCup,schedule,isCup,titles,rank,selection,manage,validSelection,inviteDecision,seasonWindow,prepareRollover,render,intlZones151,playIntlRound151,clubRecords151});
g.CTSeason14=api;
// Interfaz para el hub exterior; el motor proporciona la misma vista cuando
// las rutas se montan dentro de Carrera.
g.CT14Comp=Object.freeze({render:(id,ctx,el)=>{
 const {state,tt,name,locale='es'}=ctx;
 const paint=()=>{const html=render(id,{s:state,tt,name,locale});if(typeof html!=='string'||!html)return false;el.innerHTML=html;return true;};
 if(!paint())return false;
 el.onclick=e=>{
  const host=el.closest('#host04')??el.closest('[data-screen63]');
  const cmdFn=ctx.command??host?.r14Command;
  const freshState=()=>host?.r14Desk?.()?.state??state;
  if(g.CT154Torneos?.handleClick(e,{state:freshState(),tt,el,host,command:cmdFn,repaint:()=>{const cur=freshState();const html=render(id,{s:cur,tt,name,locale});if(typeof html==='string'&&html)el.innerHTML=html;}}))return;
  const b=e.target.closest('[data-intl151-play]');if(!b||!el.contains(b))return;
  e.preventDefault();
  playIntlRound151(freshState(),tt,b.dataset.intl151Play,identity({s:freshState(),name}),cmdFn);
  paint();
 };
 return true;
}});
})(globalThis);
