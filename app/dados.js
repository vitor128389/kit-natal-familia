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
