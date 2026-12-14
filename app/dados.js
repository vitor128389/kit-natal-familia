/* Conteúdo do App Noite de Natal */
var FIGURAS = [
  ['🎄','Árvore'],['🔔','Sino'],['⭐','Estrela'],['🦌','Rena'],['🧦','Meia'],
  ['🍬','Bala'],['🎅','Papai Noel'],['🤶','Mamãe Noel'],['⛄','Boneco de neve'],['🍪','Biscoito'],
  ['🎁','Presente'],['🕯️','Vela'],['🎀','Laço'],['👼','Anjo'],['🛷','Trenó'],
  ['❄️','Floco de neve'],['🧣','Cachecol'],['🧤','Luvas'],['🧝','Duende'],['🦃','Peru'],
  ['🍰','Bolo'],['☕','Chocolate quente'],['🔥','Lareira'],['🎶','Música'],['🎆','Fogos'],
  ['✉️','Cartinha'],['🐧','Pinguim'],['🐻‍❄️','Urso polar'],['🍇','Uva'],['🌙','Lua']
];

/* [pergunta, [a,b,c], índice certo] */
var QUIZ = [
  ['Em que dia se comemora o Natal?',['24 de dezembro','25 de dezembro','31 de dezembro'],1],
  ['Qual animal puxa o trenó do Papai Noel?',['Cavalos','Cachorros','Renas'],2],
  ['Qual é o nome da rena de nariz vermelho?',['Rudolph','Bambi','Simba'],0],
  ['Em que cidade Jesus nasceu, segundo a Bíblia?',['Nazaré','Belém','Roma'],1],
  ['Quantos Reis Magos visitaram o menino Jesus, segundo a tradição?',['Dois','Três','Quatro'],1],
  ['Quais presentes os Reis Magos levaram?',['Ouro, incenso e mirra','Pão, vinho e mel','Prata, seda e perfume'],0],
  ['Onde o Papai Noel mora, segundo a lenda?',['No Polo Norte','No deserto','Na Amazônia'],0],
  ['Quem ajuda o Papai Noel a fazer os brinquedos?',['Piratas','Duendes','Astronautas'],1],
  ['Por onde o Papai Noel entra nas casas, segundo a lenda?',['Pela janela','Pela garagem','Pela chaminé'],2],
  ['Qual doce de origem italiana é tradição no Natal brasileiro?',['Panetone','Pudim','Brigadeiro'],0],
  ['O que costuma ficar no topo da árvore de Natal?',['Uma meia','Uma estrela','Uma vela'],1],
  ['Como se chama a refeição da noite de 24 de dezembro?',['Merenda','Ceia','Lanche'],1],
  ['Em que dia se comemora o Dia de Reis?',['1º de janeiro','6 de janeiro','25 de janeiro'],1],
  ['Em que estação do ano cai o Natal no Brasil?',['Verão','Inverno','Outono'],0],
  ['Como se diz "Feliz Natal" em inglês?',['Happy Birthday','Merry Christmas','Good Night'],1],
  ['Como se diz "Feliz Natal" em espanhol?',['Feliz Navidad','Buon Natale','Joyeux Noël'],0],
  ['Qual planta de folhas vermelhas é chamada de "flor do Natal"?',['Girassol','Margarida','Bico-de-papagaio'],2],
  ['Como se chama a montagem que representa o nascimento de Jesus?',['Presépio','Quermesse','Procissão'],0],
  ['Onde o menino Jesus foi colocado ao nascer, segundo a Bíblia?',['Numa manjedoura','Numa rede','Num berço de ouro'],0],
  ['Em qual brincadeira se sorteia quem vai presentear quem?',['Passa-anel','Amigo secreto','Esconde-esconde'],1],
  ['O que muitas crianças penduram esperando presentes?',['Uma meia','Um chapéu','Uma luva'],0],
  ['Quantas renas puxam o trenó, contando com o Rudolph?',['Sete','Nove','Doze'],1],
  ['Qual é a risada famosa do Papai Noel?',['Ha ha ha!','Hi hi hi!','Ho ho ho!'],2],
  ['Qual personagem verde ficou famoso por "roubar o Natal"?',['Shrek','Grinch','Hulk'],1],
  ['Qual biscoito em forma de bonequinho é típico do Natal?',['Biscoito de gengibre','Rosquinha','Cookie de aveia'],0],
  ['Qual ave é a mais tradicional na ceia de Natal brasileira?',['Pato','Peru','Galinha-d\'angola'],1],
  ['Qual anjo anunciou a Maria que ela seria mãe de Jesus?',['Gabriel','Miguel','Rafael'],0],
  ['Quantos dias tem o mês de dezembro?',['30','31','28'],1],
  ['Como se chama o período de quatro semanas antes do Natal?',['Quaresma','Advento','Carnaval'],1],
  ['Em qual filme um menino é esquecido em casa no Natal?',['Esqueceram de Mim','Toy Story','Procurando Nemo'],0],
  ['Como se chama o menino do filme "Esqueceram de Mim"?',['Pedro','Tommy','Kevin'],2],
  ['Qual enfeite em forma de círculo de folhas se pendura na porta?',['Guirlanda','Bandeirinha','Pisca-pisca'],0],
  ['Qual árvore costuma ser usada como árvore de Natal?',['Coqueiro','Mangueira','Pinheiro'],2],
  ['Qual balé famoso é apresentado no Natal?',['O Quebra-Nozes','Romeu e Julieta','Giselle'],0],
  ['Qual destes NÃO costuma aparecer numa ceia de Natal?',['Rabanada','Farofa','Pipoca doce de festa junina'],2],
  ['De que cor é a roupa mais famosa do Papai Noel?',['Azul','Vermelha','Amarela'],1]
];

/* [emojis, resposta] */
var EMOJIS = [
  ['🏠👦😱🎄','Esqueceram de Mim'],
  ['💚😠🎄','O Grinch'],
  ['🚂❄️🔔','O Expresso Polar'],
  ['🧝‍♂️🏙️🎄','Um Duende em Nova York'],
  ['👻⏰💰👴','Os Fantasmas de Scrooge'],
  ['🎃💀🎄','O Estranho Mundo de Jack'],
  ['🌰🩰🐭','O Quebra-Nozes'],
  ['🦌🔴👃','Rudolph, a Rena do Nariz Vermelho'],
  ['🗽👦😱✈️','Esqueceram de Mim 2'],
  ['🏡🔄✈️❤️','O Amor Não Tira Férias'],
  ['✉️🎅🏔️','Klaus'],
  ['⛄🎩✨','Frosty, o Boneco de Neve'],
  ['👨‍👩‍👧‍👦🚗💡🎄','Férias Frustradas de Natal'],
  ['❤️🇬🇧🎄','Simplesmente Amor']
];

var MIMICA = [
  'Montar a árvore','Embrulhar um presente','Abrir um presente','Papai Noel descendo a chaminé',
  'Rena voando','Boneco de neve derretendo','Comer panetone','Cortar o peru',
  'Cantar no coral','Tocar o sino','Acender o pisca-pisca','Pendurar a meia',
  'Escrever a cartinha','Esperar o Papai Noel acordado','Duende fazendo brinquedo','Anjo voando',
  'Pastor com as ovelhas','Rei Mago no camelo','Patinar no gelo','Guerra de bola de neve',
  'Tirar foto da família','Brindar à meia-noite','Abraço de Natal','Dançar na festa',
  'Lavar a louça da ceia','Fazer rabanada','Comer uva-passa fazendo careta','Ganhar meia de presente',
  'Revelar o amigo secreto','Procurar presente escondido','Papai Noel com dor nas costas','Pisca-pisca que não acende',
  'Vovó fazendo farofa','Tio dormindo no sofá','Criança chacoalhando o presente','Receber visita na porta',
  'Selfie com o Papai Noel','Fazer um pedido para a estrela','Fita adesiva grudando no dedo','Carregar o saco de presentes',
  'Rasgar o papel de presente','Montar o presépio','Usar gorro de Papai Noel','Calor de Natal se abanando',
  'Contar até a meia-noite','Jogar bingo','Soldadinho quebra-nozes','Pinguim escorregando no gelo'
];

var PRENDAS = [
  'Imite o Papai Noel','Cante um trecho de música de Natal','Dance por 10 segundos','Conte uma piada',
  'Elogie quem está à sua direita','Imite uma rena','Faça a pose da foto de Natal','Ande como pinguim',
  'Diga "Feliz Natal" em 3 línguas','Faça um brinde inventado','Fique 1 rodada sem falar','Abraço coletivo!',
  'Fale um desejo para o ano novo','Imite alguém da família','Fale 3 coisas boas deste ano','LIVRE! Passe a vez'
];

var PALAVRAS_CACA = ['NATAL','PRESENTE','RENA','SINO','ESTRELA','PRESEPIO','ANJO','TRENO','NEVE','GORRO',
  'CEIA','PANETONE','GUIRLANDA','VELA','LACO','MEIA','DUENDE','PINHEIRO','BELEM','FAMILIA','ABRACO','ALEGRIA','PAZ','AMOR'];

var PLACAS = ['HO HO HO!','CADÊ O PANETONE?','EU FUI BONZINHO!','TIME PAVÊ','SÓ VIM PELA CEIA','AMIGO SECRETO? EU!',
  'FELIZ NATAL!','DIETA SÓ EM JANEIRO','MELHOR TIA DO MUNDO','MELHOR VÔ DO MUNDO','FOTO DE FAMÍLIA!','QUEM COMEU A RABANADA?'];

var TROCA = ['Fique com seu presente.','Troque com a pessoa à direita.','Troque com a pessoa à esquerda.',
  'Pegue o presente de alguém e entregue o seu a essa pessoa.','Escolha duas outras pessoas para trocarem entre si.',
  'Todo mundo passa o presente para a direita ao mesmo tempo.'];

/* ===== Réveillon ===== */
var QUIZ_REV = [
  ['Qual lugar é o primeiro do mundo a entrar no Ano Novo?',['Ilha Kiritimati, em Kiribati','Tóquio, no Japão','Rio de Janeiro'],0],
  ['Na Espanha, quantas uvas se comem nas badaladas da meia-noite?',['7','10','12'],2],
  ['No Brasil, qual cor de roupa é a mais tradicional na virada?',['Preta','Branca','Roxa'],1],
  ['Segundo a tradição brasileira, quantas ondas se pulam na virada?',['3','7','12'],1],
  ['Em Nova York, o que desce na contagem regressiva da Times Square?',['Uma bola iluminada','Uma estrela','Um balão'],0],
  ['Em que cidade fica a famosa queima de fogos de Copacabana?',['Salvador','Rio de Janeiro','Recife'],1],
  ['Em que época acontece o Ano Novo Chinês?',['Sempre em 1º de janeiro','Entre janeiro e fevereiro','Em julho'],1],
  ['Como se chama a festa de Ano Novo na Escócia?',['Hogmanay','Oktoberfest','Halloween'],0],
  ['Quantos dias terá o ano de 2027?',['364','365','366'],1],
  ['Qual é o próximo ano bissexto depois de 2027?',['2028','2029','2030'],0],
  ['Na tradição popular, usar amarelo na virada atrai o quê?',['Dinheiro e prosperidade','Chuva','Sono'],0],
  ['Na Itália, de que cor é a roupa íntima tradicional da virada?',['Azul','Verde','Vermelha'],2],
  ['No Japão, quantas vezes os templos tocam o sino na virada?',['12','108','365'],1],
  ['Na Dinamarca, o que se quebra na porta dos amigos na virada?',['Ovos','Pratos','Copos de plástico'],1],
  ['O nome "janeiro" vem de qual deus romano?',['Jano','Júpiter','Marte'],0]
];
var VD_REV = [
  ['V','Qual foi o momento mais engraçado do seu ano?'],['V','Qual promessa de Ano Novo você nunca cumpriu?'],
  ['V','O que você quer aprender no ano que vem?'],['V','Qual foi o melhor passeio que você fez este ano?'],
  ['V','Quem da família mais te fez rir este ano?'],['V','Qual mania você quer largar no ano novo?'],
  ['V','Qual foi a sua maior conquista do ano?'],['V','Se pudesse repetir um dia deste ano, qual seria?'],
  ['V','Qual música marcou o seu ano?'],['V','O que você quer agradecer a alguém desta sala?'],
  ['D','Faça a contagem de 10 a 0 com a voz mais dramática que conseguir'],['D','Imite fogos de artifício só com a boca'],
  ['D','Dance a música que estiver tocando por 15 segundos'],['D','Faça um discurso de brinde de 20 segundos'],
  ['D','Imite alguém da família na hora da virada'],['D','Pule 7 ondas imaginárias fazendo um pedido em cada'],
  ['D','Faça um pedido para o ano novo em voz alta'],['D','Fale "Feliz Ano Novo" em 3 línguas'],
  ['D','Dê um abraço em quem está à sua esquerda'],['D','Faça a pose da foto oficial do ano']
];
var PROVAVEL_REV = ['dormir antes da meia-noite','viajar para outro país','ficar famoso na internet','esquecer a promessa de Ano Novo ainda em janeiro',
  'aprender a cozinhar um prato novo','chegar atrasado no próximo almoço de família','começar a academia e parar no mês seguinte','adotar um bichinho',
  'ganhar uma competição','mudar totalmente o visual','organizar a próxima festa da família','comer a última fatia do pavê',
  'acordar primeiro no dia 1º','chorar na contagem regressiva','tirar mais fotos na virada'];
