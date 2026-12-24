// Baralho do Fala Mansa Uma carta por linha: PALAVRA:proibida,proibida,proibida,proibida,proibida
// k = para menores (3 proibidas), f = fácil, m = médio, d = difícil, x = 18+
window.CARTAS = {};
CARTAS.f = `
abacaxi:coroa,espinho,fruta,casca,azedo
banana:macaco,amarela,fruta,casca,cacho
maçã:fruta,vermelha,Branca de Neve,torta,pecado
laranja:suco,fruta,cor,gomo,feijoada
limão:azedo,caipirinha,verde,fruta,espremer
melancia:fruta,verde,vermelha,caroço,grande
morango:fruta,vermelho,chantilly,chocolate,sementinha
uva:vinho,cacho,passa,roxa,fruta
mamão:papaia,fruta,semente,intestino,café da manhã
coco:água,praia,verde,coqueiro,ralado
abacate:guacamole,verde,caroço,vitamina,fruta
maracujá:calmante,azedo,suco,mousse,semente
goiaba:bicho,goiabada,fruta,vermelha,queijo
pera:fruta,maçã,verde,uva,brincadeira
melão:fruta,amarelo,melancia,presunto,Espanha
caju:castanha,nordeste,fruta,suco,cajuzinho
jabuticaba:preta,árvore,tronco,fruta,bolinha
açaí:roxo,tigela,granola,Pará,banana
kiwi:fruta,verde,peludo,ave,Nova Zelândia
cenoura:coelho,laranja,legume,bolo,Pernalonga
batata:frita,purê,raiz,inglesa,doce
tomate:vermelho,molho,salada,ketchup,fruta
alface:salada,verde,folha,verdura,crespa
cebola:chorar,camadas,tempero,cortar,roxa
alho:vampiro,dente,tempero,bafo,cebola
milho:pipoca,espiga,festa junina,pamonha,amarelo
feijão:arroz,preto,carioca,panela de pressão,caroço
arroz:feijão,branco,grão,japonês,panela
macarrão:massa,molho,Itália,domingo,espaguete
pizza:queijo,fatia,Itália,redonda,entrega
hambúrguer:pão,carne,lanche,McDonald's,queijo
cachorro-quente:salsicha,pão,molho,hot dog,purê
coxinha:frango,frita,salgadinho,massa,festa
pastel:feira,frito,caldo de cana,massa,queijo
pão de queijo:Minas Gerais,polvilho,café,mineiro,assar
brigadeiro:chocolate,festa,granulado,leite condensado,aniversário
bolo:aniversário,vela,fatia,forno,parabéns
sorvete:gelado,casquinha,bola,verão,sabor
picolé:palito,gelado,sorvete,praia,chupar
chocolate:cacau,Páscoa,doce,ao leite,barra
pudim:leite condensado,calda,furinho,sobremesa,caramelo
gelatina:treme,colorida,sobremesa,hospital,mole
pipoca:cinema,milho,estourar,sal,panela
queijo:rato,leite,mineiro,goiabada,fatia
manteiga:pão,margarina,leite,passar,amarela
presunto:queijo,misto,fatia,porco,sanduíche
ovo:galinha,gema,clara,casca,Páscoa
leite:vaca,branco,beber,caixinha,mamar
café:preto,xícara,manhã,cafeína,coar
chá:xícara,saquinho,Inglaterra,erva,quente
suco:fruta,laranja,beber,copo,natural
refrigerante:gás,Coca-Cola,lata,Guaraná,bebida
cerveja:gelada,bar,álcool,lata,espuma
água:beber,sede,copo,torneira,mineral
churrasco:carne,brasa,domingo,espeto,picanha
linguiça:churrasco,porco,calabresa,assar,pão
peixe:mar,nadar,escama,aquário,pescar
camarão:mar,frutos do mar,bobó,casca,praia
lasanha:massa,camadas,queijo,Itália,Garfield
sopa:colher,quente,caldo,legumes,inverno
salada:alface,tomate,verde,dieta,frutas
farofa:farinha,churrasco,mandioca,bacon,seca
mandioca:aipim,macaxeira,raiz,frita,farinha
feijoada:feijão preto,sábado,porco,couve,laranja
tapioca:goma,nordeste,recheio,branca,frigideira
torrada:pão,manteiga,crocante,café da manhã,forno
bolacha:biscoito,recheada,pacote,paulista,doce
bala:doce,chupar,criança,revólver,papel
chiclete:mascar,bola,grudar,goma,menta
pirulito:palito,chupar,doce,criança,redondo
mel:abelha,doce,colmeia,amarelo,urso
açúcar:doce,branco,cana,café,diabetes
sal:mar,branco,tempero,comida,salgado
pimenta:ardida,vermelha,tempero,malagueta,queimar
azeite:oliva,óleo,salada,Portugal,azeitona
ketchup:tomate,vermelho,mostarda,batata frita,molho
iogurte:leite,morango,potinho,geladeira,cremoso
panetone:Natal,frutas cristalizadas,uva passa,dezembro,caixa
peru:Natal,ave,ceia,país,assado
paçoca:amendoim,festa junina,doce,farelo,rolha
amendoim:paçoca,bar,casca,torrado,grão
batata frita:óleo,palito,hambúrguer,ketchup,salgada
sanduíche:pão,recheio,presunto,queijo,lanche
omelete:ovo,frigideira,mexer,queijo,fritar
estrogonofe:creme de leite,frango,batata palha,champignon,arroz
gato:miar,bigode,animal,rato,sete vidas
rato:queijo,ratoeira,gato,esgoto,Mickey
coelho:Páscoa,cenoura,orelhas,pular,toca
cavalo:montar,galope,sela,animal,crina
vaca:leite,mugir,pasto,boi,mancha
porco:lama,bacon,rabo,rosa,chiqueiro
ovelha:lã,bééé,contar,rebanho,dormir
cabra:bode,berrar,leite,chifre,montanha
galinha:ovo,pintinho,galo,cacarejar,poleiro
galo:cantar,manhã,galinha,crista,acordar
pato:lagoa,quack,nadar,pena,Donald
leão:rei,juba,selva,rugir,África
tigre:listras,laranja,felino,Ásia,selva
elefante:tromba,grande,orelhas,memória,África
girafa:pescoço,alta,manchas,África,comprido
zebra:listras,preto e branco,cavalo,África,savana
macaco:banana,árvore,rabo,pular,imitar
urso:mel,polar,peludo,hibernar,floresta
lobo:uivar,lua,mau,alcateia,Chapeuzinho Vermelho
raposa:laranja,esperta,rabo,uvas,animal
jacaré:pântano,dentes,verde,crocodilo,Pantanal
cobra:veneno,rastejar,sibilo,picada,comprida
tartaruga:casco,lenta,mar,jabuti,ninja
sapo:pular,lagoa,verde,príncipe,língua
tubarão:mar,dentes,barbatana,ataque,filme
baleia:mar,enorme,azul,esguicho,mamífero
golfinho:mar,inteligente,pular,mamífero,nariz
polvo:tentáculos,oito,mar,tinta,ventosa
caranguejo:lado,garra,mangue,casca,praia
pinguim:gelo,preto e branco,Antártida,ave,frio
papagaio:falar,verde,ave,pirata,repetir
coruja:noite,olhos,ave,sabedoria,pescoço
pombo:praça,cinza,correio,sujeira,ave
águia:ave,voar,visão,Estados Unidos,garras
beija-flor:pássaro,asa,néctar,pequeno,rápido
avestruz:ave,cabeça,buraco,ovo,correr
pavão:cauda,colorido,ave,penas,vaidoso
borboleta:lagarta,asas,colorida,casulo,estômago
abelha:mel,ferrão,colmeia,amarela,zumbido
formiga:açúcar,formigueiro,trabalhadora,pequena,cigarra
mosquito:picar,dengue,sangue,zumbido,repelente
barata:nojo,chinelo,inseto,esgoto,voadora
aranha:teia,oito,patas,veneno,homem
mosca:sopa,zumbido,inseto,lixo,voar
minhoca:terra,isca,pescar,comprida,buraco
caracol:casca,lento,concha,gosma,lesma
camelo:deserto,corcova,água,areia,dromedário
canguru:Austrália,pular,bolsa,filhote,boxe
panda:bambu,China,preto e branco,urso,fofo
rinoceronte:chifre,África,grande,cinza,pesado
hipopótamo:água,grande,boca,África,gordo
hamster:roda,gaiola,roedor,pequeno,bochecha
cavalo-marinho:mar,macho,filhote,pequeno,vertical
capivara:rio,roedor,grama,parque,calma
onça:pintada,Pantanal,felino,cinquenta reais,jaguar
arara:azul,ave,papagaio,colorida,Pantanal
tucano:bico,ave,grande,laranja,floresta
burro:orelhas,teimoso,carga,cavalo,Shrek
morcego:noite,Batman,caverna,sangue,cabeça para baixo
dinossauro:extinto,meteoro,fóssil,T-Rex,Jurassic Park
unicórnio:chifre,mágico,cavalo,arco-íris,branco
dragão:fogo,asas,princesa,China,castelo
cama:dormir,colchão,quarto,deitar,lençol
travesseiro:cabeça,cama,fronha,dormir,pena
cobertor:frio,cama,quente,coberta,inverno
sofá:sala,sentar,televisão,almofada,confortável
cadeira:sentar,mesa,quatro pernas,balanço,encosto
mesa:cadeira,jantar,pernas,toalha,madeira
geladeira:cozinha,frio,comida,ímã,abrir
fogão:cozinha,fogo,panela,gás,boca
micro-ondas:esquentar,pipoca,cozinha,prato,girar
liquidificador:vitamina,bater,cozinha,copo,barulho
batedeira:bolo,cozinha,massa,bater,clara em neve
panela:cozinhar,fogão,tampa,cabo,pressão
frigideira:fritar,ovo,óleo,panela,cabo
colher:sopa,talher,garfo,mexer,cavar
garfo:faca,talher,espetar,comer,dentes
faca:cortar,garfo,lâmina,afiada,talher
copo:beber,água,vidro,descartável,xícara
prato:comida,mesa,redondo,lavar,quebrar
xícara:café,chá,alça,pires,porcelana
garrafa:tampa,vinho,água,vidro,gargalo
canudo:chupar,suco,plástico,copo,tartaruga
guardanapo:limpar,boca,papel,mesa,sujo
esponja:lavar,louça,detergente,Bob,absorver
vassoura:varrer,bruxa,chão,pó,cabo
rodo:água,chão,puxar,pano,limpeza
balde:água,esfregão,encher,alça,gelo
aspirador:pó,sugar,tapete,barulho,limpeza
ferro de passar:roupa,quente,amassado,vapor,tábua
máquina de lavar:roupa,sabão,centrifugar,suja,lavanderia
varal:roupa,pregador,secar,corda,sol
chuveiro:banho,água,banheiro,quente,cair
sabonete:banho,lavar,mãos,escorregar,espuma
xampu:cabelo,lavar,espuma,banho,condicionador
toalha:secar,banho,praia,mesa,molhado
escova de dente:boca,pasta,cerdas,dentista,banheiro
pasta de dente:escova,menta,tubo,boca,branca
papel higiênico:banheiro,rolo,limpar,vaso,folha
privada:banheiro,descarga,sentar,xixi,vaso
espelho:reflexo,quebrar,azar,ver,imagem
pente:cabelo,escova,dentes,desembaraçar,careca
secador:cabelo,ar quente,salão,barulho,molhado
tapete:chão,pisar,voador,sala,Aladdin
cortina:janela,tecido,luz,abrir,chuveiro
janela:vidro,abrir,vista,casa,cortina
porta:abrir,maçaneta,entrar,chave,bater
chave:porta,abrir,fechadura,chaveiro,carro
campainha:porta,tocar,visita,ding dong,apertar
escada:degrau,subir,descer,andar,rolante
elevador:subir,andar,botão,prédio,espelho
telhado:casa,telha,cima,chuva,gato
lâmpada:luz,acender,gênio,ideia,elétrica
vela:aniversário,fogo,cera,pavio,barco
ventilador:vento,calor,hélice,girar,teto
ar-condicionado:frio,calor,controle,split,temperatura
relógio:hora,ponteiro,pulso,tempo,parede
despertador:acordar,manhã,tocar,hora,soneca
quadro:parede,pintura,moldura,pendurar,arte
vaso:flor,planta,barro,quebrar,terra
almofada:sofá,macia,travesseiro,decoração,fronha
guarda-roupa:roupa,quarto,armário,cabide,Nárnia
gaveta:abrir,puxar,meia,cômoda,guardar
berço:bebê,dormir,grade,quarto,balançar
mamadeira:bebê,leite,bico,mamar,morna
chupeta:bebê,bico,boca,chorar,borracha
fralda:bebê,xixi,trocar,descartável,cocô
camisa:botão,gola,manga,vestir,social
camiseta:manga curta,algodão,vestir,estampa,regata
calça:perna,jeans,zíper,cinto,vestir
short:perna,curto,calor,praia,bermuda
vestido:mulher,noiva,saia,festa,longo
saia:mulher,rodada,curta,escocês,vestir
meia:pé,sapato,par,chulé,metade
sapato:pé,cadarço,salto,Cinderela,calçar
tênis:pé,correr,cadarço,esporte,raquete
chinelo:Havaianas,dedo,pé,praia,mãe
bota:cano,chuva,pé,cowboy,couro
boné:cabeça,aba,sol,virado,time
chapéu:cabeça,aba,cowboy,mágico,palha
óculos:ver,lente,grau,sol,rosto
luva:mão,frio,dedos,boxe,goleiro
cachecol:pescoço,frio,inverno,lã,enrolar
casaco:frio,inverno,quente,vestir,zíper
pijama:dormir,noite,cama,roupa,confortável
biquíni:praia,mulher,piscina,duas peças,verão
sunga:praia,homem,piscina,natação,verão
cueca:homem,íntima,calça,Superman,vestir
calcinha:mulher,íntima,sutiã,renda,vestir
cinto:calça,fivela,cintura,segurança,couro
gravata:pescoço,terno,nó,formal,borboleta
terno:gravata,formal,casamento,paletó,noivo
anel:dedo,noivado,casamento,joia,Senhor
brinco:orelha,furo,joia,par,argola
colar:pescoço,joia,pérola,grudar,corrente
pulseira:braço,pulso,joia,relógio,miçanga
bolsa:mulher,carregar,alça,ombro,valores
mochila:costas,escola,cadernos,zíper,alça
mala:viagem,rodinha,roupa,aeroporto,carregar
guarda-chuva:chuva,abrir,molhar,cabo,esquecer
carteira:dinheiro,bolso,documento,motorista,trabalho
botão:camisa,casa,apertar,costurar,elevador
zíper:calça,fechar,mochila,abrir,braguilha
cabeça:cérebro,cabelo,pescoço,pensar,corpo
cabelo:cabeça,cortar,liso,pente,careca
olho:ver,piscar,rosto,cego,cor
nariz:cheiro,rosto,resfriado,Pinóquio,respirar
boca:falar,dentes,beijo,comer,lábios
orelha:ouvir,brinco,cabeça,cera,coelho
dente:boca,dentista,morder,escova,fada
língua:boca,sabor,português,lamber,falar
pescoço:cabeça,girafa,colar,cachecol,vampiro
braço:cotovelo,mão,corpo,abraçar,quebrado
mão:dedos,cinco,luva,braço,pegar
dedo:mão,unha,anel,apontar,cinco
unha:dedo,esmalte,cortar,roer,manicure
barriga:umbigo,tanquinho,grávida,cerveja,fome
umbigo:barriga,buraco,bebê,cordão,pancinha
joelho:perna,dobrar,ralado,ajoelhar,cotovelo
pé:sapato,dedos,chulé,perna,andar
bumbum:sentar,bunda,nádegas,atrás,palmada
coração:bater,amor,sangue,vermelho,peito
bigode:rosto,pelo,homem,boca,Mário
barba:rosto,pelo,homem,Papai Noel,fazer
sol:quente,amarelo,céu,dia,estrela
lua:noite,céu,cheia,astronauta,queijo
estrela:céu,noite,brilhar,cinco pontas,cadente
nuvem:céu,branca,chuva,algodão,computador
chuva:água,molhar,guarda-chuva,nuvem,cair
arco-íris:cores,sete,chuva,pote de ouro,céu
raio:trovão,elétrico,tempestade,céu,Thor
trovão:raio,barulho,tempestade,chuva,medo
neve:branca,frio,boneco,inverno,esquiar
gelo:frio,água,congelado,cubo,derreter
fogo:quente,queimar,bombeiro,chama,fósforo
vento:soprar,ar,pipa,forte,ventilador
mar:água,praia,onda,salgado,peixe
praia:areia,mar,sol,biquíni,férias
areia:praia,castelo,deserto,grão,gato
onda:mar,surfar,praia,quebrar,rádio
rio:água,correr,pescar,Amazonas,Janeiro
lago:água,peixe,doce,pato,parado
cachoeira:água,queda,pedra,Iguaçu,rio
ilha:mar,cercada,deserta,náufrago,coqueiro
montanha:alta,subir,neve,pico,escalar
vulcão:lava,erupção,montanha,quente,explodir
floresta:árvores,mato,Amazônia,animais,verde
deserto:areia,camelo,calor,seco,Saara
árvore:folha,tronco,Natal,sombra,raiz
flor:pétala,jardim,cheiro,rosa,primavera
rosa:flor,espinho,vermelha,cor,pétala
girassol:flor,amarela,semente,Van Gogh,girar
cacto:espinho,deserto,seco,planta,verde
grama:verde,cortar,futebol,jardim,vaca
folha:árvore,papel,verde,outono,cair
pedra:dura,rocha,rim,papel,atirar
terra:planeta,marrom,plantar,lama,chão
lama:terra,porco,sujar,chuva,molhada
céu:azul,nuvem,inferno,avião,estrelas
planeta:Terra,Marte,órbita,sol,espaço
foguete:espaço,lua,astronauta,NASA,decolar
verão:calor,praia,estação,sol,férias
inverno:frio,estação,casaco,neve,junho
primavera:flores,estação,setembro,verão,alergia
escola:aluno,professor,estudar,recreio,aula
professor:escola,aluno,ensinar,aula,quadro
aluno:escola,professor,estudar,nota,sala
caderno:escrever,folhas,escola,espiral,anotar
lápis:escrever,apontar,grafite,borracha,caneta
caneta:tinta,escrever,azul,Bic,lápis
borracha:apagar,lápis,pneu,escola,erro
apontador:lápis,ponta,estojo,girar,lâmina
estojo:lápis,canetas,escola,guardar,zíper
régua:medir,centímetro,reta,escola,trinta
tesoura:cortar,papel,duas,pedra,lâmina
cola:grudar,papel,branca,prova,bastão
livro:ler,página,capa,história,biblioteca
dicionário:palavra,significado,livro,Aurélio,procurar
prova:escola,nota,estudar,colar,teste
recreio:escola,intervalo,lanche,brincar,sinal
lousa:giz,professor,quadro,escrever,apagar
giz:lousa,branco,professor,cera,escrever
mapa:tesouro,país,localização,caminho,geografia
globo:Terra,redondo,girar,televisão,mapa
papel:folha,escrever,árvore,dobrar,higiênico
jornal:notícia,ler,papel,TV,impresso
revista:ler,páginas,capa,banca,fofoca
carta:correio,envelope,escrever,baralho,selo
envelope:carta,papel,fechar,lamber,selo
calendário:dia,mês,ano,data,folhinha
carro:dirigir,roda,motor,rua,volante
moto:capacete,duas rodas,motoqueiro,acelerar,entregador
bicicleta:pedalar,duas rodas,guidão,selim,capacete
ônibus:passageiro,ponto,motorista,catraca,transporte
caminhão:carga,estrada,grande,motorista,diesel
trem:trilho,vagão,estação,maria-fumaça,apito
metrô:subterrâneo,trilho,estação,trem,cidade
avião:voar,piloto,asa,aeroporto,céu
helicóptero:hélice,voar,piloto,heliponto,resgate
barco:água,remar,navegar,vela,mar
navio:mar,cruzeiro,Titanic,capitão,grande
submarino:fundo,mar,amarelo,periscópio,marinha
táxi:amarelo,passageiro,taxímetro,motorista,Uber
ambulância:hospital,sirene,emergência,doente,SAMU
trator:fazenda,terra,roda,colheita,arado
patinete:elétrico,rodinhas,empurrar,criança,calçada
skate:rodinhas,manobra,prancha,rampa,Rayssa Leal
patins:rodinhas,gelo,pé,deslizar,andar
pneu:furar,carro,borracha,roda,estepe
volante:carro,dirigir,girar,mãos,buzina
buzina:carro,barulho,trânsito,apertar,bibi
semáforo:vermelho,verde,trânsito,parar,cruzamento
gasolina:posto,carro,combustível,etanol,encher
ponte:rio,atravessar,passar,embaixo,Rio-Niterói
túnel:escuro,montanha,atravessar,fim,luz
rua:carros,calçada,asfalto,andar,endereço
estrada:carros,viagem,pedágio,asfalto,rodovia
bola:redonda,chutar,futebol,jogar,quicar
futebol:gol,bola,campo,time,chutar
gol:futebol,trave,goleiro,comemorar,rede
goleiro:gol,defender,luva,trave,pênalti
juiz:futebol,apito,cartão,tribunal,ladrão
vôlei:rede,saque,bola,manchete,quadra
basquete:cesta,bola,alto,NBA,quicar
natação:piscina,nadar,água,touca,crawl
boxe:luva,ringue,soco,luta,nocaute
judô:kimono,faixa,luta,Japão,tatame
capoeira:berimbau,Bahia,roda,luta,ginga
surfe:onda,prancha,mar,Medina,equilíbrio
corrida:correr,rápido,maratona,pista,chegada
academia:malhar,peso,músculo,esteira,treino
esteira:correr,academia,parado,palha,praia
piscina:nadar,água,cloro,clube,mergulhar
medalha:ouro,pescoço,Olimpíadas,ganhar,prata
troféu:ganhar,campeão,taça,prêmio,erguer
apito:juiz,soprar,som,trem,futebol
torcida:estádio,gritar,time,futebol,organizada
estádio:futebol,Maracanã,jogo,torcida,arquibancada
pipa:vento,linha,papel,céu,cerol
pião:girar,brinquedo,corda,madeira,rodar
boneca:Barbie,menina,brinquedo,pano,brincar
carrinho:brinquedo,bebê,supermercado,Hot Wheels,compras
videogame:jogar,controle,PlayStation,televisão,fase
quebra-cabeça:peças,montar,encaixar,imagem,paciência
baralho:cartas,ás,truco,jogar,copas
dominó:peças,pontos,jogo,pretas e brancas,derrubar
xadrez:rei,tabuleiro,xeque-mate,peão,estampa
dado:seis,jogar,números,cubo,sorte
bingo:números,cartela,gritar,vovó,sorteio
pega-pega:correr,brincadeira,pegar,fugir,criança
esconde-esconde:procurar,contar,brincadeira,achar,criança
amarelinha:pular,números,chão,céu,brincadeira
pular corda:brincadeira,bater,saltar,pés,academia
balanço:parque,empurrar,corrente,ir e voltar,criança
escorregador:parque,descer,subir,criança,escada
gangorra:parque,sobe,desce,dois,criança
bambolê:cintura,girar,arco,rebolar,brinquedo
massinha:modelar,criança,colorida,brinquedo,mole
urso de pelúcia:brinquedo,fofo,abraçar,macio,presente
palhaço:circo,nariz vermelho,rir,sapato,maquiagem
circo:palhaço,lona,picadeiro,trapezista,espetáculo
mágico:coelho,cartola,truque,varinha,desaparecer
balão:encher,festa,ar,estourar,hélio
presente:Natal,aniversário,embrulho,ganhar,laço
festa:aniversário,dançar,música,convidados,bolo
aniversário:bolo,parabéns,vela,festa,idade
Natal:Papai Noel,dezembro,presente,árvore,Jesus
Papai Noel:barba,Natal,presente,trenó,vermelho
Páscoa:coelho,ovo,chocolate,ressurreição,domingo
carnaval:samba,fantasia,fevereiro,bloco,escola
festa junina:quadrilha,fogueira,milho,caipira,São João
Halloween:bruxa,abóbora,fantasia,doces ou travessuras,outubro
fogos de artifício:Réveillon,explodir,céu,cachorro,barulho
casamento:noiva,igreja,aliança,altar,festa
noiva:vestido,branco,casamento,buquê,véu
rei:coroa,rainha,trono,castelo,xadrez
rainha:rei,coroa,Elizabeth,Inglaterra,trono
princesa:castelo,príncipe,Disney,coroa,vestido
castelo:rei,princesa,torre,areia,medieval
coroa:rei,cabeça,ouro,rainha,velha
bruxa:vassoura,caldeirão,feitiço,verruga,má
fantasma:lençol,assustar,buu,morto,assombrado
vampiro:sangue,Drácula,dentes,morcego,alho
zumbi:morto,cérebro,vivo,andar,apocalipse
múmia:Egito,faixas,pirâmide,morta,enrolada
monstro:medo,cama,feio,assustar,armário
fada:varinha,asas,mágica,dente,Sininho
sereia:mar,cauda,cantar,Ariel,peixe
pirata:navio,tapa-olho,tesouro,papagaio,gancho
super-herói:capa,poder,Batman,salvar,vilão
Batman:morcego,Robin,Coringa,Gotham,capa
Homem-Aranha:teia,Peter Parker,vermelho,prédio,picada
robô:máquina,metal,artificial,futuro,programar
alienígena:espaço,ET,verde,nave,planeta
disco voador:ET,nave,espaço,OVNI,Varginha
médico:hospital,doente,jaleco,consulta,estetoscópio
dentista:dente,boca,motorzinho,cárie,cadeira
enfermeira:hospital,médico,injeção,cuidar,branco
bombeiro:fogo,mangueira,sirene,apagar,gato
policial:ladrão,arma,prender,farda,viatura
ladrão:roubar,polícia,preso,assalto,máscara
garçom:restaurante,bandeja,gorjeta,servir,mesa
padeiro:pão,padaria,madrugada,forno,massa
cabeleireiro:cabelo,salão,cortar,tesoura,pintar
motorista:dirigir,carro,ônibus,volante,Uber
piloto:avião,corrida,Senna,voar,cabine
astronauta:lua,espaço,foguete,NASA,capacete
cantor:música,voz,microfone,palco,show
ator:novela,filme,teatro,personagem,atriz
pintor:quadro,tinta,pincel,parede,Picasso
pescador:peixe,vara,anzol,mentira,barco
carteiro:carta,entregar,correio,cachorro,Chaves
lixeiro:lixo,caminhão,coletar,saco,gari
faxineira:limpar,casa,vassoura,diarista,pano
pedreiro:construir,tijolo,cimento,obra,casa
hospital:médico,doente,enfermeira,cirurgia,emergência
farmácia:remédio,comprar,receita,Drogasil,drogaria
supermercado:compras,carrinho,caixa,comida,fila
padaria:pão,comprar,manhã,padeiro,sonho
restaurante:comida,garçom,cardápio,jantar,conta
cinema:filme,pipoca,tela,ingresso,escuro
teatro:palco,peça,ator,cortina,plateia
shopping:lojas,comprar,praça de alimentação,passear,estacionamento
banco:dinheiro,sentar,conta,Itaú,praça
igreja:padre,missa,rezar,sino,Deus
zoológico:animais,jaula,leão,visitar,macaco
fazenda:vaca,campo,animais,trator,roça
parque:árvores,passear,diversões,Ibirapuera,brincar
hotel:hospedar,quarto,viagem,recepção,café da manhã
aeroporto:avião,embarque,mala,viajar,Guarulhos
prisão:cadeia,ladrão,grade,cela,preso
museu:arte,quadro,antigo,Louvre,exposição
biblioteca:livro,silêncio,ler,emprestar,estante
cemitério:morto,túmulo,enterrar,caixão,flores
casa:morar,porta,telhado,lar,família
prédio:andar,apartamento,elevador,alto,construção
quarto:dormir,cama,casa,hotel,terceiro
banheiro:privada,chuveiro,xixi,pia,casa
garagem:carro,casa,portão,estacionar,banda
jardim:flores,grama,casa,regar,infância
quintal:casa,fundos,cachorro,churrasco,terra
celular:ligar,tela,WhatsApp,carregador,telefone
telefone:ligar,alô,celular,número,falar
computador:teclado,mouse,internet,tela,notebook
teclado:digitar,computador,letras,piano,teclas
mouse:computador,clicar,rato,seta,mão
televisão:assistir,controle,novela,tela,canal
controle remoto:televisão,pilha,canal,botão,sofá
rádio:música,ouvir,estação,FM,carro
fone de ouvido:música,orelha,Bluetooth,fio,escutar
câmera:foto,tirar,filmar,lente,celular
fotografia:câmera,imagem,álbum,sorriso,retrato
pilha:energia,controle,bateria,recarregável,brinquedo
carregador:celular,bateria,tomada,cabo,acabar
tomada:energia,choque,parede,ligar,três pinos
internet:wi-fi,computador,site,conectar,rede
WhatsApp:mensagem,verde,grupo,áudio,celular
violão:cordas,tocar,música,madeira,Legião Urbana
guitarra:rock,cordas,elétrica,tocar,solo
piano:teclas,tocar,música,preto e branco,cauda
bateria:baquetas,celular,tocar,banda,energia
flauta:soprar,doce,instrumento,furos,tocar
tambor:bater,baqueta,som,instrumento,batucada
pandeiro:samba,bater,mão,roda,instrumento
microfone:cantar,voz,karaokê,falar,som
música:cantar,ouvir,som,letra,ritmo
dança:música,corpo,balé,passo,ritmo
martelo:prego,bater,Thor,ferramenta,cabo
prego:martelo,parede,quadro,bater,ferro
parafuso:chave de fenda,rosca,apertar,ferramenta,prego
serrote:madeira,cortar,dentes,carpinteiro,ferramenta
furadeira:buraco,parede,barulho,broca,vizinho
pá:cavar,terra,areia,buraco,lixo
tijolo:construir,parede,casa,laranja,cimento
corda:amarrar,pular,nó,violão,puxar
corrente:elo,ferro,prender,bicicleta,elétrica
cadeado:chave,trancar,portão,fechar,bicicleta
lanterna:luz,escuro,pilha,acampamento,verde
fósforo:fogo,caixa,acender,palito,riscar
barraca:acampar,dormir,feira,armar,praia
bússola:norte,direção,ponteiro,navegar,ímã
binóculo:longe,ver,olhos,lentes,espiar
ímã:geladeira,atrair,metal,grudar,polo
agulha:linha,costurar,furar,palheiro,injeção
bebê:chorar,fralda,nascer,mamadeira,pequeno
criança:pequena,brincar,adulto,infância,escola
mãe:pai,filho,gerar,maio,família
pai:mãe,filho,agosto,família,homem
avó:neto,velha,mãe,tricô,família
avô:neto,velho,pai,família,bengala
irmão:mesma mãe,brigar,família,gêmeo,mais velho
tio:pai,sobrinho,primo,pavê,família
primo:tio,família,parente,número,filho
sogra:marido,esposa,mãe,genro,piada
filho:pai,mãe,nascer,criança,família
gêmeos:iguais,dois,irmãos,nascer,signo
família:pai,mãe,irmãos,parentes,almoço
amigo:companheiro,secreto,gostar,confiar,colega
namorado:beijo,casal,amor,junho,relacionamento
vizinho:lado,casa,barulho,morar,açúcar
homem:mulher,masculino,barba,macho,pessoa
mulher:homem,feminina,março,esposa,pessoa
beijo:boca,amor,lábios,namorado,língua
abraço:braços,apertar,carinho,urso,amigo
sorriso:dentes,boca,feliz,rir,Mona Lisa
lágrima:chorar,olho,triste,cair,crocodilo
sono:dormir,cansado,bocejo,cama,noite
sonho:dormir,padaria,noite,pesadelo,realizar
pesadelo:sonho,dormir,ruim,noite,Freddy Krueger
fome:comer,barriga,comida,ronco,vazio
sede:água,beber,seca,copo,garganta
frio:gelado,inverno,casaco,calor,tremer
calor:quente,verão,suor,sol,ventilador
medo:susto,terror,escuro,coragem,fobia
susto:medo,assustar,soluço,buu,grito
felicidade:alegria,sorrir,triste,contente,sentimento
tristeza:chorar,feliz,lágrima,sentimento,depressão
raiva:bravo,brigar,cachorro,vacina,vermelho
amor:coração,paixão,namorado,ódio,sentimento
saudade:falta,longe,português,sentir,ausência
vergonha:vermelho,tímido,esconder,mico,alheia
preguiça:sofá,cansaço,bicho,segunda-feira,trabalhar
dormir:cama,sono,noite,olhos,acordar
acordar:despertador,manhã,dormir,levantar,cedo
comer:boca,comida,fome,mastigar,garfo
beber:copo,água,sede,líquido,bar
correr:rápido,pernas,andar,maratona,esporte
andar:pernas,pés,caminhar,prédio,passo
pular:alto,salto,corda,canguru,chão
nadar:piscina,água,peixe,mar,braçada
voar:asas,avião,pássaro,céu,Superman
cantar:música,voz,microfone,karaokê,chuveiro
dançar:música,corpo,ritmo,festa,par
chorar:lágrima,triste,bebê,olhos,cebola
rir:piada,engraçado,gargalhada,boca,feliz
gritar:alto,voz,berrar,silêncio,susto
espirrar:saúde,nariz,atchim,gripe,pimenta
tossir:garganta,gripe,cof cof,boca,doente
bocejar:sono,boca,abrir,contagioso,cansado
roncar:dormir,barulho,noite,nariz,porco
coçar:unha,mosquito,pele,piolho,sarna
varrer:vassoura,chão,limpar,pó,sujeira
escrever:caneta,letras,papel,texto,lápis
ler:livro,olhos,palavras,letras,óculos
desenhar:lápis,papel,artista,figura,colorir
pintar:tinta,pincel,cor,quadro,unha
cortar:faca,tesoura,pedaço,cabelo,lâmina
colar grau:formatura,faculdade,diploma,beca,terminar
estudar:livro,prova,escola,aprender,matéria
trabalhar:emprego,salário,chefe,escritório,segunda-feira
comprar:dinheiro,loja,vender,pagar,shopping
vender:comprar,loja,dinheiro,cliente,produto
dirigir:carro,volante,carteira,motorista,trânsito
viajar:mala,avião,férias,passear,longe
pescar:peixe,vara,anzol,isca,rio
acampar:barraca,mato,fogueira,dormir,saco
tomar banho:chuveiro,sabonete,água,limpo,pelado
lavar a louça:pia,prato,detergente,esponja,suja
dinheiro:nota,comprar,rico,moeda,real
moeda:dinheiro,metal,cara ou coroa,cofrinho,real
cofrinho:porquinho,moeda,guardar,dinheiro,quebrar
cartão de crédito:pagar,fatura,limite,senha,banco
Pix:dinheiro,transferir,chave,celular,banco
ouro:dourado,valioso,medalha,metal,joia
diamante:brilhante,joia,pedra,caro,anel
tesouro:pirata,baú,mapa,enterrado,ouro
rico:dinheiro,pobre,milionário,luxo,carro
pobre:dinheiro,rico,falta,humilde,classe
azul:céu,cor,mar,Smurf,menino
vermelho:cor,sangue,tomate,fogo,batom
amarelo:cor,sol,banana,gema,ouro
verde:cor,grama,folha,bandeira,Hulk
preto:cor,escuro,noite,branco,luto
branco:cor,neve,preto,leite,papel
roxo:cor,uva,lilás,machucado,açaí
marrom:cor,chocolate,terra,madeira,café
cinza:cor,preto e branco,nublado,fogueira,elefante
círculo:redondo,forma,bola,roda,geometria
quadrado:lados,iguais,forma,quatro,Minecraft
triângulo:três,lados,forma,pirâmide,Bermudas
zero:nada,número,nenhum,começo,redondo
dez:número,nove,dedos,nota,camisa
cem:número,porcentagem,noventa e nove,centena,reais
gripe:espirro,febre,doente,nariz,vacina
febre:quente,termômetro,doente,temperatura,testa
termômetro:febre,temperatura,axila,medir,graus
remédio:doente,farmácia,tomar,comprimido,curar
injeção:agulha,dor,braço,enfermeira,vacina
vacina:injeção,Zé Gotinha,braço,doença,posto
curativo:machucado,Band-Aid,sangue,cobrir,ferida
dor de cabeça:remédio,enxaqueca,Dipirona,testa,ressaca
dor de barriga:banheiro,diarreia,comida,cocô,remédio
piolho:cabeça,cabelo,coçar,pente fino,escola
careca:cabelo,cabeça,sem,lisa,peruca
sangue:vermelho,veia,vampiro,corte,doar
osso:esqueleto,cachorro,duro,quebrar,corpo
esqueleto:ossos,corpo,caveira,Halloween,dentro
pele:corpo,cobrir,creme,cor,tatuagem
músculo:forte,academia,braço,bíceps,corpo
cérebro:pensar,cabeça,inteligência,zumbi,mente
xixi:banheiro,amarelo,urina,fralda,privada
cocô:banheiro,marrom,emoji,fezes,privada
arroto:refrigerante,boca,mal-educado,gás,barulho
pum:cheiro,gás,barulho,bumbum,soltar
chulé:pé,cheiro,tênis,meia,ruim
suor:calor,exercício,corpo,desodorante,molhado
perfume:cheiro,passar,frasco,Boticário,bom
desodorante:axila,suor,cheiro,aerossol,Rexona
batom:boca,vermelho,maquiagem,lábios,passar
maquiagem:rosto,batom,mulher,base,passar
esmalte:unha,pintar,manicure,cor,vidrinho
tatuagem:pele,agulha,desenho,permanente,braço
protetor solar:sol,praia,pele,passar,queimadura
bolha:sabão,ar,estourar,pé,redonda
espuma:sabão,cerveja,branca,banho,bolhas
sabão:lavar,espuma,limpar,roupa,pó
lixo:jogar,saco,cesto,sujeira,reciclar
poeira:pó,limpar,espirro,móveis,sujeira
buraco:cavar,rua,fundo,chão,negro
sombra:sol,árvore,escura,olho,Peter Pan
fumaça:fogo,cinza,cigarro,chaminé,sinal
cigarro:fumar,fumaça,tabaco,câncer,acender
fogueira:festa junina,fogo,lenha,pular,acampamento
gaiola:passarinho,prender,grade,Nicolas Cage,ave
aquário:peixe,vidro,água,signo,bomba
ninho:pássaro,ovo,galho,árvore,leite
coleira:cachorro,passear,pescoço,guia,prender
ração:cachorro,gato,comida,pet,pacote
pena:ave,travesseiro,leve,dó,cocar
asa:voar,avião,pássaro,frango,dois
rabo:animal,cachorro,balançar,cavalo,atrás
Brasil:país,Brasília,samba,verde e amarelo,português
bandeira:país,mastro,cores,símbolo,hastear
Estados Unidos:país,Nova York,inglês,dólar,americano
Japão:sushi,Tóquio,Ásia,país,samurai
Itália:pizza,Roma,bota,país,massa
França:Paris,Torre Eiffel,croissant,país,queijo
Argentina:tango,Messi,Buenos Aires,país,rival
Torre Eiffel:Paris,França,ferro,alta,ponto turístico
pirâmide:Egito,faraó,triângulo,múmia,deserto
Rio de Janeiro:Cristo,carioca,praia,cidade,Copacabana
São Paulo:cidade,Avenida Paulista,time,garoa,trânsito
Bahia:Salvador,axé,acarajé,estado,baiano
Mickey:Disney,rato,Minnie,orelhas,desenho
Bob Esponja:amarelo,Patrick,calça quadrada,desenho,abacaxi
Turma da Mônica:Cebolinha,gibi,Cascão,Maurício de Sousa,coelho
Cebolinha:Mônica,troca letra,cabelo,gibi,plano
Cascão:banho,Mônica,sujo,gibi,água
Chaves:barril,Seu Madruga,Kiko,vila,oito
Galinha Pintadinha:azul,desenho,música,criança,ave
Harry Potter:bruxo,Hogwarts,cicatriz,óculos,varinha
Shrek:ogro,verde,Fiona,pântano,burro
Cinderela:sapatinho,meia-noite,abóbora,princesa,madrasta
Branca de Neve:sete anões,maçã,espelho,princesa,bruxa
Chapeuzinho Vermelho:lobo,vovó,floresta,cesta,capa
Três Porquinhos:lobo,casa,palha,tijolo,soprar
Pinóquio:nariz,mentira,madeira,boneco,Gepeto
Peter Pan:Terra do Nunca,Sininho,crescer,Capitão Gancho,voar
Pokémon:Pikachu,Ash,capturar,pokébola,desenho
Homem de Ferro:Tony Stark,armadura,Marvel,vermelho,Vingadores
Superman:capa,voar,Clark Kent,kryptonita,S
Mario:encanador,bigode,Nintendo,cogumelo,Luigi
Barbie:boneca,Ken,rosa,loira,filme
saci:uma perna,gorro,cachimbo,folclore,redemoinho
lobisomem:lua cheia,peludo,homem,sexta-feira,uivar
filme:cinema,assistir,ator,pipoca,Netflix
desenho animado:criança,televisão,assistir,Disney,personagem
novela:televisão,Globo,capítulo,vilã,assistir
Netflix:filme,série,assistir,assinatura,streaming
YouTube:vídeo,canal,inscrever,assistir,like
Instagram:foto,stories,seguidores,curtir,rede social
TikTok:vídeo,dancinha,curto,rede social,celular
selfie:foto,celular,própria,câmera,bastão
senha:segredo,número,banco,fila,digitar
bom dia:manhã,cumprimentar,acordar,grupo,tarde
feriado:folga,trabalhar,emendar,dia,descansar
férias:viajar,descansar,trabalho,escola,trinta dias
fim de semana:sábado,domingo,descansar,sexta-feira,dois dias
domingo:dia,Faustão,sábado,Fantástico,descanso
segunda-feira:dia,semana,trabalhar,preguiça,começo
manhã:cedo,acordar,sol,tarde,café
noite:escuro,dormir,lua,dia,estrela
meia-noite:doze,Cinderela,noite,horas,virada
ano-novo:Réveillon,fogos,branco,virada,janeiro
janeiro:mês,primeiro,ano,férias,Rio
segundo:minuto,tempo,primeiro,relógio,sessenta
almoço:meio-dia,comer,refeição,jantar,marmita
jantar:noite,comer,refeição,almoço,romântico
café da manhã:pão,acordar,refeição,leite,cedo
lanche:tarde,comer,sanduíche,escola,refeição
piquenique:toalha,cesta,parque,comer,formigas
fila:esperar,banco,pessoas,atrás,preferencial
lista de compras:supermercado,papel,anotar,comida,item
sacola:supermercado,plástico,carregar,compras,alça
caixa:papelão,guardar,supermercado,encomenda,quadrada
cesta:basquete,piquenique,básica,vime,carregar
saco:plástico,lixo,Papai Noel,encher,pão
corneta:soprar,barulho,torcida,instrumento,som
chocalho:bebê,balançar,barulho,brinquedo,cascavel
sino:igreja,tocar,blim blom,Natal,badalar
escudo:proteger,espada,Capitão América,guerreiro,time
espada:cortar,cavaleiro,ninja,lâmina,Excalibur
arco e flecha:Robin Hood,mirar,alvo,atirar,corda
canhão:guerra,bala,pirata,explodir,pólvora
bomba:explodir,pavio,guerra,chocolate,relógio
ninja:Japão,preto,estrela,máscara,luta
cowboy:chapéu,cavalo,faroeste,laço,bota
indígena:tribo,cocar,oca,floresta,povo
soldado:exército,guerra,farda,arma,quartel
escadaria:degraus,subir,Bonfim,igreja,muitos
poço:água,fundo,balde,buraco,desejo
chafariz:água,praça,jato,moeda,fonte
espantalho:palha,corvo,milharal,braços,assustar
cerca:arame,fazenda,quintal,separar,madeira
portão:abrir,casa,garagem,controle,entrada
muro:tijolo,pular,separar,Berlim,casa
chaminé:fumaça,Papai Noel,telhado,lareira,tijolo
lareira:fogo,sala,frio,lenha,meia
cabide:roupa,pendurar,armário,camisa,gancho
gorro:cabeça,frio,Papai Noel,lã,touca
avental:cozinha,sujar,amarrar,roupa,churrasco
jaqueta:frio,couro,jeans,vestir,zíper
pepino:verde,salada,japonês,olho,legume
abóbora:Halloween,laranja,doce,Cinderela,carne seca
beterraba:roxa,salada,legume,manchar,vermelha
brócolis:verde,árvore,legume,vapor,criança
berinjela:roxa,emoji,legume,parmegiana,antepasto
pimentão:verde,vermelho,amarelo,legume,recheado
couve:feijoada,verde,folha,suco,refogada
repolho:folha,verde,redondo,salada,gases
ervilha:verde,bolinha,lata,princesa,grão
azeitona:caroço,verde,preta,pizza,empada
cogumelo:champignon,floresta,Mario,fungo,comer
salsicha:cachorro-quente,cachorro,lata,vermelha,carne
bacon:porco,fumaça,frito,hambúrguer,gordura
bife:carne,frigideira,boi,cebola,fritar
frango:galinha,assado,peito,nugget,goleiro
picanha:churrasco,carne,gordura,brasa,boi
sushi:Japão,peixe cru,arroz,hashi,alga
temaki:cone,alga,Japão,salmão,arroz
taco:México,recheio,tortilha,carne,sinuca
esfirra:Habib's,carne,árabe,aberta,massa
quibe:árabe,frito,carne,trigo,salgado
empada:frango,massa,azeitona,salgado,forno
risoles:frito,salgadinho,festa,meia-lua,recheio
pão francês:padaria,manteiga,casquinha,manhã,pãozinho
croissant:França,massa folhada,meia-lua,padaria,manteiga
panqueca:massa,recheio,frigideira,enrolar,Estados Unidos
waffle:quadradinhos,massa,mel,máquina,café da manhã
cereal:leite,tigela,sucrilhos,milho,café da manhã
granola:iogurte,saudável,aveia,açaí,grãos
aveia:mingau,cereal,saudável,flocos,banana
mingau:bebê,leite,quente,aveia,beirada
canjica:festa junina,milho,branca,canela,leite
pamonha:milho,palha,doce,carro,Piracicaba
curau:milho,creme,canela,festa junina,amarelo
cocada:coco,doce,Bahia,açúcar,branca
beijinho:coco,cravo,festa,doce,brigadeiro
quindim:coco,gema,amarelo,doce,forma
arroz-doce:leite,canela,sobremesa,avó,grão
doce de leite:Argentina,Minas,pote,colher,churros
churros:doce de leite,canela,frito,carrinho,parque
rapadura:cana,dura,doce,nordeste,mole
algodão-doce:rosa,parque,nuvem,açúcar,palito
maçã do amor:vermelha,palito,festa junina,caramelo,doce
sonho de valsa:bombom,rosa,chocolate,castanha,Lacta
bombom:chocolate,caixa,recheio,presente,Garoto
leite condensado:Moça,lata,brigadeiro,doce,cremoso
creme de leite:caixinha,estrogonofe,branco,receita,molho
chantilly:branco,bolo,morango,spray,creme
geleia:fruta,pão,pote,morango,passar
marshmallow:fogueira,macio,branco,espeto,doce
torta:fatia,massa,limão,sobremesa,cara
milk-shake:sorvete,leite,canudo,bater,Bob's
vitamina:liquidificador,banana,leite,fruta,C
limonada:limão,suco,azeda,gelo,açúcar
caipirinha:cachaça,limão,gelo,bebida,açúcar
vinho:uva,taça,tinto,rolha,bebida
champanhe:Réveillon,rolha,estourar,taça,borbulhas
água de coco:verde,praia,canudo,fruta,hidratar
gelo-seco:fumaça,festa,frio,palco,balada
maionese:batata,ovo,molho,salada,hambúrguer
mostarda:amarela,cachorro-quente,ketchup,molho,semente
vinagre:azedo,salada,azeite,temperar,limpar
óleo:fritar,soja,panela,gordura,carro
farinha:bolo,trigo,branca,massa,mandioca
fermento:bolo,crescer,massa,pão,pó
canela:tempero,pau,perna,doce,marrom
nozes:Natal,casca,quebrar,esquilo,amêndoa
castanha:Natal,caju,Pará,portuguesa,casca
ameixa:fruta,seca,roxa,intestino,caroço
pêssego:fruta,lata,pele,caroço,calda
cereja:bolo,vermelha,fruta,cabinho,topo
figo:fruta,calda,roxo,folha,Adão
caqui:fruta,laranja,mole,amarrar,boca
tangerina:mexerica,bergamota,descascar,laranja,cheiro
jaca:fruta,grande,cheiro,pé,mole
pitanga:fruta,vermelha,pequena,azeda,olhos
acerola:vitamina C,vermelha,suco,fruta,azeda
graviola:fruta,suco,verde,espinho,branca
esquilo:noz,rabo,árvore,Tico e Teco,roedor
castor:dentes,represa,madeira,rio,rabo
gambá:fedor,rabo,preto e branco,spray,cheiro
porco-espinho:espetar,animal,bola,ouriço,Sonic
tatu:bola,buraco,casco,Copa,enrolar
tamanduá:formiga,língua,comprido,focinho,abraço
bicho-preguiça:lento,árvore,dormir,garras,sorriso
veado:chifre,Bambi,floresta,animal,caçar
rena:Papai Noel,trenó,Rodolfo,chifre,nariz
gorila:King Kong,macaco,forte,peito,grande
lhama:Peru,cuspir,pelo,Andes,pescoço
búfalo:chifre,mozarela,manada,boi,forte
boi:vaca,touro,carne,carroça,pasto
touro:tourada,vermelho,chifre,vaca,signo
bode:barba,cabra,chifre,berrar,cheiro
pônei:cavalo,pequeno,colorido,criança,anão
burrinho:presépio,orelhas,carroça,pequeno,zurrar
guepardo:rápido,corrida,felino,manchas,África
pantera:negra,felino,cor-de-rosa,Marvel,preta
hiena:rir,África,Rei Leão,carniça,animal
suricato:Timão,em pé,África,deserto,vigiar
foca:bola,nariz,bater palma,gelo,mar
leão-marinho:mar,foca,nadar,grande,bigode
lagosta:vermelha,mar,cara,garra,panela
estrela-do-mar:Patrick,cinco,praia,areia,oceano
água-viva:queimar,mar,transparente,tentáculo,praia
arraia:mar,ferrão,achatada,cauda,peixe
piranha:rio,dentes,peixe,cabelo,carnívora
salmão:peixe,rosa,sushi,rio,laranja
sardinha:lata,peixe,pequena,apertado,espinha
bacalhau:Portugal,peixe,Páscoa,sal,bolinho
atum:peixe,lata,sanduíche,mar,patê
ostra:pérola,concha,mar,limão,crua
concha:praia,mar,ouvir,sopa,caracol
lula:tentáculo,mar,anéis,tinta,frita
siri:caranguejo,garra,praia,casquinha,mar
flamingo:rosa,ave,uma perna,pernas longas,boia
cisne:branco,lago,patinho feio,ave,pescoço
ganso:ave,pato,pescoço,fígado,jogador
gaivota:mar,praia,ave,peixe,branca
urubu:preto,carniça,ave,lixo,Flamengo
corvo:preto,ave,espantalho,grasnar,agouro
andorinha:verão,ave,migrar,rabo,pequena
canário:amarelo,cantar,gaiola,ave,seleção
periquito:verde,ave,gaiola,papagaio,pequeno
bem-te-vi:pássaro,amarelo,cantar,ave,quintal
pica-pau:bico,árvore,madeira,desenho,furar
quero-quero:ave,futebol,campo,ninho,bravo
joaninha:vermelha,pintinhas,inseto,sorte,preta
grilo:cri cri,verde,noite,inseto,falante
gafanhoto:verde,pular,plantação,inseto,praga
libélula:asas,água,inseto,lago,helicóptero
vaga-lume:luz,noite,inseto,bunda,piscar
cupim:madeira,móvel,comer,inseto,carne
pulga:cachorro,pular,orelha,pequena,coçar
carrapato:cachorro,sangue,grudar,pele,mato
escorpião:veneno,cauda,signo,ferrão,entulho
lagartixa:parede,rabo,branca,mosquito,pequena
camaleão:cor,mudar,língua,réptil,disfarce
iguana:lagarto,verde,réptil,rabo,Galápagos
lagarto:réptil,rabo,carne,sol,verde
perereca:sapo,pular,verde,pequena,dentadura
girino:sapo,filhote,água,rabo,lagoa
pérola:colar,ostra,branca,joia,redonda
tiara:cabelo,cabeça,princesa,arco,enfeite
peruca:cabelo,careca,falso,cabeça,fantasia
máscara:rosto,carnaval,esconder,Covid,herói
fantasia:carnaval,vestir,personagem,Halloween,imaginação
confete:carnaval,papel,jogar,serpentina,colorido
serpentina:carnaval,papel,enrolada,confete,jogar
trio elétrico:Bahia,carnaval,Ivete,caminhão,música
frevo:Recife,sombrinha,carnaval,dança,Pernambuco
samba:carnaval,pandeiro,dança,Rio,roda
funk:baile,Rio,MC,dança,batida
forró:sanfona,nordeste,dança,agarradinho,triângulo
sertanejo:dupla,música,viola,sofrência,chapéu
rock:guitarra,música,Elvis,pesado,banda
pagode:samba,cavaquinho,anos 90,churrasco,música
sanfona:forró,Luiz Gonzaga,apertar,instrumento,fole
cavaquinho:samba,cordas,pequeno,instrumento,pagode
berimbau:capoeira,arame,cabaça,Bahia,instrumento
gaita:boca,soprar,instrumento,blues,fole
violino:arco,cordas,orquestra,ombro,instrumento
harpa:anjo,cordas,instrumento,dedos,grande
saxofone:soprar,dourado,jazz,instrumento,sopro
trompete:soprar,metal,instrumento,corneta,jazz
xilofone:teclas,bater,colorido,baqueta,instrumento
karaokê:cantar,microfone,letra,tela,desafinado
caixa de som:música,alto,JBL,barulho,festa
vitrola:disco,vinil,agulha,antiga,música
disco de vinil:música,antigo,preto,agulha,LP
fita cassete:música,antiga,caneta,rebobinar,lado
notebook:computador,portátil,dobrar,teclado,levar
tablet:tela,iPad,grande,celular,touch
impressora:papel,tinta,computador,folha,imprimir
pen drive:USB,computador,arquivo,pequeno,salvar
fio:elétrico,linha,cobre,desencapado,comprido
interruptor:luz,parede,apagar,acender,apertar
extensão:tomada,fio,cabo,elétrica,comprida
torneira:água,abrir,pia,pingar,fechar
pia:lavar,louça,torneira,banheiro,mãos
banheira:banho,água,espuma,relaxar,deitar
ralo:água,cabelo,entupir,chuveiro,buraco
cotonete:orelha,algodão,cera,limpar,palito
algodão:branco,macio,nuvem,camiseta,bolinha
barbeador:barba,lâmina,Gillette,raspar,homem
fio dental:dente,limpar,biquíni,boca,passar
aliança:casamento,dedo,ouro,noivado,anel
buquê:noiva,flores,jogar,casamento,solteiras
véu:noiva,rosto,branco,cobrir,casamento
convite:festa,casamento,chamar,entregar,evento
laço:presente,fita,cabelo,cowboy,amarrar
língua de sogra:festa,soprar,aniversário,esticar,barulho
árvore de Natal:bolinha,pisca-pisca,dezembro,estrela,pinheiro
presépio:Natal,Jesus,Maria,manjedoura,reis magos
trenó:Papai Noel,renas,neve,deslizar,voar
boneco de neve:Olaf,cenoura,inverno,frio,bolas
anjo:asas,céu,auréola,guarda,harpa
diabo:inferno,chifre,vermelho,tridente,mal
Jesus:cruz,Deus,Natal,Maria,cristão
Bíblia:livro,Deus,igreja,versículo,testamento
padre:igreja,missa,batina,confissão,casar
freira:convento,hábito,igreja,solteira,madre
Arca de Noé:animais,dilúvio,casal,barco,Bíblia
Adão e Eva:maçã,paraíso,cobra,primeiros,Bíblia
caixão:morto,enterro,cemitério,madeira,velório
enterro:morto,cemitério,caixão,luto,triste
caveira:osso,morte,pirata,cabeça,veneno
labirinto:perdido,saída,Minotauro,caminho,paredes
roda-gigante:parque,alta,girar,cabine,vista
montanha-russa:parque,looping,gritar,trilho,medo
carrossel:cavalinho,girar,parque,novela,música
trem-fantasma:parque,medo,susto,escuro,carrinho
parque de diversões:brinquedos,roda-gigante,ingresso,Beto Carrero,criança
tobogã:água,escorregar,descer,parque aquático,alto
boia:água,flutuar,piscina,braço,criança
prancha:surfe,mar,onda,abdômen,cabelo
castelinho de areia:praia,balde,criança,onda,construir
frescobol:praia,raquete,bola,dupla,verão
guarda-sol:praia,sombra,cadeira,verão,abrir
salva-vidas:praia,resgate,afogar,mar,apito
mergulhador:mar,fundo,oxigênio,nadar,peixes
pé de pato:nadar,mergulho,borracha,calçar,água
farol:luz,mar,navio,carro,torre
âncora:navio,mar,pesada,parar,jornalista
remo:barco,água,braço,canoa,esporte
canoa:remo,rio,indígena,barco,madeira
jangada:nordeste,vela,mar,pescador,madeira
jet ski:água,moto,mar,rápido,pilotar
iate:rico,barco,luxo,mar,festa
paraquedas:avião,pular,abrir,cair,altura
asa-delta:voar,montanha,Rio,vento,saltar
balão de ar quente:voar,cesta,Capadócia,fogo,céu
drone:voar,controle,filmar,hélice,entregar
nave espacial:espaço,ET,Star Wars,voar,planeta
Marte:planeta,vermelho,ET,espaço,robô
Saturno:planeta,anéis,espaço,gigante,sistema solar
telescópio:estrelas,ver,longe,lua,astrônomo
microscópio:ver,pequeno,bactéria,laboratório,ampliar
lupa:aumentar,detetive,ver,lente,pequeno
detetive:mistério,lupa,Sherlock Holmes,crime,pista
algema:polícia,prender,pulso,chave,preso
sirene:ambulância,barulho,polícia,luz,emergência
viatura:polícia,carro,sirene,ronda,preso
caminhão de lixo:coletar,cheiro,rua,verde,noite
van:escolar,carro,grande,passageiros,transporte
carroça:cavalo,puxar,roda,madeira,burro
charrete:cavalo,passeio,puxar,Petrópolis,roda
teleférico:montanha,cabo,cabine,bondinho,vista
bondinho:Pão de Açúcar,Rio,cabo,trilho,Santa Teresa
escada rolante:shopping,subir,andar,metrô,parado
estacionamento:carro,vaga,shopping,pagar,ticket
posto de gasolina:abastecer,frentista,combustível,carro,loja
oficina:mecânico,carro,consertar,graxa,quebrado
mecânico:carro,oficina,graxa,consertar,motor
veterinário:animal,cachorro,médico,vacina,pet shop
fotógrafo:foto,câmera,casamento,flash,profissão
bailarina:balé,ponta,sapatilha,saia,dança
modelo:passarela,desfile,posar,Gisele,moda
jogador de futebol:Neymar,bola,time,gol,chuteira
chuteira:futebol,pé,trava,campo,jogador
raquete:tênis,bola,bater,pingue-pongue,mosquito
pingue-pongue:mesa,raquete,bolinha,China,rede
boliche:pinos,bola,strike,pista,derrubar
sinuca:taco,bola,mesa,buraco,bar
golfe:buraco,taco,bolinha,grama,rico
ginástica:olímpica,Rebeca Andrade,salto,solo,trave
peteca:pena,bater,mão,jogo,brinquedo
bolinha de gude:vidro,jogar,criança,buraco,burquinha
ioiô:subir,descer,brinquedo,corda,dedo
Lego:montar,peças,pisar,blocos,brinquedo
fantoche:mão,boneco,teatro,história,dedo
estilingue:pedra,atirar,borracha,Bart Simpson,passarinho
slime:geleca,grudar,criança,cola,mexer
cata-vento:girar,vento,papel,criança,colorido
trampolim:pular,piscina,saltar,mola,alto
pula-pula:cama elástica,festa,criança,saltar,inflável
casa na árvore:criança,madeira,escada,subir,brincar
rede de dormir:balançar,nordeste,varanda,deitar,cochilo
`;
CARTAS.m = `
advogado:lei,tribunal,defender,OAB,processo
arquiteto:projeto,planta,casa,Niemeyer,desenhar
engenheiro:obra,cálculo,projeto,CREA,construir
contador:imposto,número,empresa,balanço,luz
psicólogo:terapia,mente,divã,Freud,conversar
psiquiatra:remédio,mente,médico,receita,transtorno
nutricionista:dieta,alimentação,peso,comer,saudável
personal trainer:academia,treino,exercício,particular,músculo
jornalista:notícia,reportagem,entrevista,jornal,bancada
publicitário:propaganda,campanha,agência,marca,criativo
programador:código,computador,software,sistema,café
designer:visual,criar,logotipo,Photoshop,arte
corretor:imóvel,vender,ortografia,comissão,seguros
síndico:prédio,condomínio,reunião,Tim Maia,morador
porteiro:prédio,portaria,entrada,interfone,encomenda
zelador:prédio,cuidar,manutenção,condomínio,limpeza
segurança:proteger,porta,balada,cinto,terno
babá:criança,cuidar,Nanny,mãe,eletrônica
eletricista:fio,choque,luz,instalação,tomada
encanador:cano,vazamento,Mario,pia,água
marceneiro:madeira,móvel,carpinteiro,fabricar,serra
costureira:roupa,máquina,agulha,linha,ateliê
alfaiate:terno,medida,costurar,sob medida,roupa
joalheiro:anel,ouro,diamante,loja,aliança
açougueiro:carne,cortar,boi,faca,balcão
feirante:feira,fruta,gritar,barraca,pastel
camelô:rua,vender,ambulante,pirata,fiscal
caixa de banco:dinheiro,atender,fila,agência,pagar
gerente:chefe,loja,banco,equipe,responsável
estagiário:aprender,faculdade,empresa,café,experiência
secretária:telefone,agenda,escritório,recado,chefe
recepcionista:atender,entrada,hotel,cadastro,balcão
telemarketing:telefone,vender,atendente,estar ligando,cancelar
influenciador:Instagram,seguidores,publi,famoso,internet
youtuber:vídeo,canal,inscritos,internet,Felipe Neto
DJ:música,festa,mixar,pista,Alok
humorista:piada,rir,stand-up,engraçado,palco
dublador:voz,filme,desenho,versão brasileira,estúdio
dublê:cena,perigosa,ator,substituir,ação
diretor de cinema:filme,ação,cadeira,filmagem,comandar
roteirista:escrever,filme,novela,história,cena
figurante:filme,fundo,aparecer,papel,multidão
paparazzi:foto,famoso,perseguir,revista,celebridade
escritor:livro,autor,romance,Machado de Assis,literatura
poeta:poema,verso,rima,Drummond,escrever
escultor:estátua,mármore,argila,artista,esculpir
maestro:orquestra,batuta,reger,música,sinfonia
cientista:laboratório,pesquisa,jaleco,descoberta,Einstein
biólogo:vida,animais,plantas,ciência,células
geólogo:pedras,terra,solo,terremoto,ciência
arqueólogo:escavar,fóssil,antigo,Indiana Jones,ruínas
astrônomo:estrelas,telescópio,planeta,céu,ciência
meteorologista:tempo,previsão,chuva,Maju,temperatura
farmacêutico:remédio,balcão,receita,drogaria,manipular
fisioterapeuta:reabilitação,exercício,lesão,coluna,massagem
massagista:costas,mãos,relaxar,óleo,time
pediatra:criança,médico,bebê,consulta,pirulito
cirurgião:operar,bisturi,médico,anestesia,plástico
anestesista:dormir,cirurgia,dor,médico,agulha
cardiologista:coração,médico,pressão,eletrocardiograma,infarto
dermatologista:pele,médico,espinha,mancha,creme
oftalmologista:olhos,médico,grau,letras,óculos
ortopedista:osso,gesso,médico,fratura,coluna
ginecologista:mulher,médico,útero,exame,consulta
parteira:bebê,nascer,mãe,casa,interior
piloto de Fórmula 1:corrida,carro,Senna,capacete,pódio
árbitro de vídeo:VAR,lance,monitor,impedimento,futebol
técnico de futebol:treinador,time,escalar,Tite,banco de reservas
gandula:bola,futebol,repor,criança,lateral
comentarista:futebol,opinião,televisão,narrador,ex-jogador
narrador:Galvão Bueno,gol,voz,jogo,contar
detento:preso,cela,cadeia,pena,uniforme
carcereiro:preso,chave,cela,vigiar,cadeia
agente secreto:007,James Bond,espião,missão,disfarce
espião:secreto,informação,disfarce,vigiar,inimigo
hacker:computador,invadir,senha,sistema,crime
golpista:enganar,dinheiro,Pix,mentira,Tinder
refém:sequestro,resgate,banco,preso,ameaça
sequestro:resgate,refém,dinheiro,crime,relâmpago
assalto:roubar,arma,ladrão,banco,mãos ao alto
testemunha:crime,ver,tribunal,casamento,depor
suspeito:crime,culpado,polícia,investigar,desconfiar
delegado:polícia,delegacia,chefe,inquérito,prender
delegacia:polícia,boletim,preso,denunciar,crime
quartel:exército,soldado,militar,bombeiros,marchar
general:exército,comandar,estrela,militar,patente
presidente:país,Brasília,eleição,governar,faixa
prefeito:cidade,eleição,governar,município,política
governador:estado,eleição,palácio,política,mandato
senador:Brasília,lei,congresso,política,oito anos
vereador:cidade,câmara,município,lei,política
eleição:votar,urna,candidato,outubro,presidente
urna eletrônica:votar,confirma,número,eleição,barulhinho
título de eleitor:votar,documento,dezesseis,zona,seção
mesário:eleição,trabalhar,votação,convocado,folga
candidato:eleição,votar,promessa,vaga,campanha
debate:candidatos,discussão,televisão,mediador,argumento
greve:trabalhadores,parar,sindicato,salário,ônibus
protesto:rua,cartaz,gritar,manifestação,reclamar
sindicato:trabalhadores,greve,direitos,categoria,representar
escritório:trabalho,mesa,computador,empresa,reunião
reunião:trabalho,sala,discutir,e-mail,pauta
chefe:mandar,trabalho,patrão,cozinha,empregado
salário:dinheiro,trabalho,mês,mínimo,receber
aumento:salário,pedir,chefe,mais,dinheiro
demissão:emprego,mandar embora,justa causa,perder,trabalho
entrevista de emprego:vaga,currículo,nervoso,recrutador,contratar
currículo:emprego,experiência,formação,papel,vaga
home office:casa,trabalho,pijama,pandemia,computador
hora extra:trabalho,mais,tarde,ganhar,depois
crachá:nome,empresa,pescoço,entrada,identificação
bater ponto:horário,entrada,trabalho,relógio,empresa
marmita:comida,trabalho,pote,esquentar,almoço
vale-refeição:almoço,cartão,trabalho,restaurante,benefício
décimo terceiro:salário,dezembro,extra,novembro,parcela
aposentadoria:idoso,trabalhar,INSS,parar,idade
carteira de trabalho:azul,assinar,emprego,CLT,documento
MEI:empreendedor,CNPJ,individual,imposto,autônomo
freelancer:autônomo,projeto,bico,trabalho,sem chefe
hora do rush:trânsito,carros,horário,engarrafamento,pico
engarrafamento:trânsito,carros,parado,buzina,congestionamento
rodízio:pizza,carro,São Paulo,placa,comer à vontade
pedágio:estrada,pagar,cancela,Sem Parar,carro
multa:trânsito,radar,pagar,velocidade,infração
radar:velocidade,multa,estrada,câmera,avião
lombada:devagar,rua,quebra-mola,carro,passar
rotatória:carro,girar,trânsito,círculo,rua
faixa de pedestre:atravessar,rua,listras,branca,carro
baliza:estacionar,carro,ré,prova,cones
autoescola:dirigir,carteira,instrutor,aula,prova
CNH:dirigir,motorista,documento,foto,Detran
cinto de segurança:carro,proteger,prender,obrigatório,acidente
airbag:carro,batida,inflar,proteger,volante
freio de mão:carro,puxar,ladeira,parado,alavanca
marcha à ré:carro,trás,estacionar,apitar,R
embreagem:carro,pedal,marcha,esquerdo,pisar
retrovisor:carro,espelho,trás,lado,ver
para-brisa:carro,vidro,limpador,chuva,frente
porta-malas:carro,bagagem,atrás,guardar,estepe
estepe:pneu,furado,reserva,trocar,porta-malas
guincho:carro,quebrado,rebocar,seguro,caminhão
batida de carro:acidente,trânsito,seguro,colisão,amassado
carona:carro,dedo,polegar,estrada,junto
blitz:polícia,parar,bafômetro,carro,documento
bafômetro:soprar,álcool,polícia,Lei Seca,blitz
GPS:caminho,mapa,Waze,satélite,recalcular
carro elétrico:Tesla,bateria,carregar,silencioso,BYD
fusca:carro,azul,Volkswagen,antigo,besouro
Kombi:Volkswagen,hippie,carro,grande,perua
limusine:carro,comprido,luxo,rico,preta
fórmula 1:corrida,carro,Senna,Interlagos,pódio
kart:corrida,carrinho,pequeno,Mario,pista
moto aquática:água,jet ski,pilotar,mar,velocidade
avião de papel:dobrar,voar,folha,jogar,escola
passaporte:viagem,documento,carimbo,exterior,visto
visto:passaporte,entrar,consulado,americano,viagem
alfândega:aeroporto,mala,fiscalizar,imposto,declarar
free shop:aeroporto,compras,imposto,perfume,bebida
check-in:aeroporto,hotel,embarcar,mala,chegada
escala:voo,parada,aeroporto,conexão,mapa
turbulência:avião,balançar,medo,cinto,voo
aeromoça:avião,comissária,servir,uniforme,voo
cabine:avião,piloto,telefone,foto,navio
classe executiva:avião,luxo,caro,poltrona,econômica
milhas:avião,pontos,cartão,viagem,trocar
jet lag:fuso horário,cansaço,viagem,avião,sono
fuso horário:hora,país,diferença,mundo,relógio
turista:viajar,foto,visitar,cidade,estrangeiro
guia turístico:passeio,cidade,explicar,grupo,história
cartão-postal:viagem,foto,correio,enviar,cidade
suvenir:lembrança,viagem,comprar,ímã,chaveiro
mochilão:viajar,costas,Europa,barato,hostel
hostel:barato,quarto compartilhado,viagem,beliche,albergue
pousada:hotel,praia,hospedar,pequena,café da manhã
resort:praia,all inclusive,hotel,luxo,piscina
Airbnb:alugar,casa,viagem,aplicativo,anfitrião
cruzeiro:navio,mar,moeda,viagem,time
excursão:ônibus,grupo,escola,viagem,passeio
lua de mel:casamento,viagem,casal,depois,noivos
trilha:caminhar,mato,natureza,bota,sonora
mirante:vista,alto,paisagem,ver,cidade
gruta:caverna,pedra,morcego,escura,Bonito
Fernando de Noronha:ilha,praia,golfinho,caro,Pernambuco
Gramado:frio,chocolate,serra,Rio Grande do Sul,Natal Luz
Salvador:Bahia,Pelourinho,axé,carnaval,capital
Recife:Pernambuco,frevo,tubarão,capital,ponte
Brasília:capital,Niemeyer,presidente,congresso,avião
Manaus:Amazonas,calor,zona franca,teatro,capital
Belo Horizonte:Minas Gerais,Pampulha,capital,bar,Mineirão
Curitiba:Paraná,frio,Jardim Botânico,capital,araucária
Porto Alegre:gaúcho,Grêmio,capital,Guaíba,chimarrão
Florianópolis:ilha,praia,Santa Catarina,surfe,capital
Fortaleza:Ceará,praia,capital,jangada,forte
Copacabana:praia,Rio,calçadão,princesinha,Réveillon
Maracanã:estádio,Rio,futebol,final,Flamengo
Pelourinho:Salvador,Olodum,colorido,Bahia,histórico
Pantanal:jacaré,onça,Mato Grosso,novela,alagado
Amazônia:floresta,rio,desmatamento,norte,pulmão
Cataratas do Iguaçu:água,Foz,Paraná,Argentina,queda
Pão de Açúcar:Rio,bondinho,morro,supermercado,vista
Avenida Paulista:São Paulo,MASP,domingo,prédios,Réveillon
Lençóis Maranhenses:areia,lagoa,dunas,nordeste,branco
Nova York:Times Square,Estátua da Liberdade,maçã,Estados Unidos,cidade
Estátua da Liberdade:Nova York,tocha,verde,França,coroa
Las Vegas:cassino,casar,deserto,apostar,Estados Unidos
Hollywood:cinema,letreiro,Los Angeles,filme,famosos
Paris:França,Torre Eiffel,amor,cidade,Louvre
Londres:Big Ben,rainha,Inglaterra,ônibus vermelho,chuva
Roma:Coliseu,Itália,papa,império,gladiador
Veneza:gôndola,canais,Itália,água,máscara
Coliseu:Roma,gladiador,leão,ruína,arena
Muralha da China:comprida,espaço,parede,proteger,Ásia
Dubai:prédio,rico,deserto,petróleo,ouro
Egito:pirâmide,faraó,Nilo,múmia,Cleópatra
Portugal:Lisboa,bacalhau,Cabral,padaria,Cristiano Ronaldo
Espanha:touro,Madri,paella,Barcelona,flamenco
Alemanha:7 a 1,cerveja,Berlim,salsicha,carros
Inglaterra:Londres,rainha,chá,inglês,Beatles
México:taco,tequila,Chaves,sombreiro,pimenta
China:Pequim,muralha,populoso,Shein,Ásia
Rússia:Moscou,vodca,frio,Putin,urso
Austrália:canguru,Sydney,coala,surfe,Oceania
Índia:curry,vaca,Taj Mahal,Ganges,Bollywood
África:continente,safári,leão,Egito,savana
Antártida:gelo,pinguim,frio,polo,continente
Europa:continente,França,euro,mochilão,Itália
polo norte:gelo,Papai Noel,urso,frio,Ártico
linha do Equador:imaginária,meio,Terra,Macapá,hemisfério
capital:cidade,estado,país,dinheiro,Brasília
fronteira:país,divisa,limite,separar,atravessar
continente:África,seis,terra,países,Ásia
oceano:mar,Atlântico,Pacífico,água,profundo
península:terra,água,três lados,ilha,Itália
terremoto:tremer,terra,Japão,placas,escala Richter
tsunami:onda,gigante,mar,Japão,destruir
furacão:vento,destruir,olho,Estados Unidos,girar
tornado:vento,girar,funil,vaca,arrastar
enchente:água,chuva,rua,alagar,casa
seca:água,nordeste,chuva,sertão,falta
eclipse:sol,lua,escuro,óculos,sombra
aurora boreal:luzes,céu,verde,norte,Islândia
meteoro:céu,espaço,dinossauro,cair,paixão
maré:mar,alta,baixa,lua,subir
neblina:branca,visão,estrada,baixa,farol
granizo:gelo,chuva,pedra,carro,cair
previsão do tempo:chuva,sol,meteorologia,jornal,amanhã
umidade:ar,água,mofo,porcentagem,molhado
poluição:ar,fumaça,lixo,cidade,sujo
aquecimento global:temperatura,planeta,gelo,clima,CO2
reciclagem:lixo,plástico,verde,reutilizar,separar
energia solar:sol,painel,telhado,elétrica,renovável
petróleo:preto,gasolina,Petrobras,extrair,mar
água sanitária:limpar,manchar,cândida,roupa,cloro
detergente:louça,esponja,espuma,Ypê,lavar
amaciante:roupa,cheiro,lavar,macia,Comfort
desentupidor:privada,vaso,borracha,cabo,pia
saco de lixo:preto,plástico,jogar,sujeira,cozinha
inseticida:barata,spray,matar,mosquito,veneno
repelente:mosquito,passar,pele,picada,dengue
ratoeira:rato,queijo,armadilha,prender,mola
espanador:pó,pena,limpar,móveis,cabo
pregador:roupa,varal,prender,madeira,pastor
tábua de passar:roupa,ferro,dobrar,quente,comprida
abajur:luz,cabeceira,lâmpada,quarto,ler
criado-mudo:cama,quarto,móvel,abajur,lado
beliche:cama,dois,cima,irmãos,quartel
rede wi-fi:internet,senha,roteador,conectar,sinal
roteador:wi-fi,internet,antena,sinal,luzinhas
interfone:prédio,porteiro,portaria,tocar,entrega
olho mágico:porta,ver,visita,buraco,vidro
maçaneta:porta,abrir,mão,girar,redonda
corrimão:escada,segurar,mão,apoio,descer
varanda:apartamento,prédio,vista,gourmet,plantas
sótão:casa,telhado,velho,em cima,escuro
porão:casa,embaixo,escuro,medo,navio
aluguel:casa,pagar,mês,inquilino,apartamento
condomínio:prédio,taxa,síndico,fechado,vizinhos
mudança:casa,caminhão,caixas,móveis,endereço
reforma:casa,obra,quebrar,pedreiro,parede
faxina:limpar,casa,sábado,diarista,produtos
churrasqueira:carne,carvão,brasa,assar,elétrica
espeto:churrasco,carne,ponta,corrido,pau
carvão:preto,churrasco,queimar,meia,mineral
abridor de latas:cozinha,atum,metal,abrir,girar
saca-rolhas:vinho,garrafa,girar,abrir,espiral
ralador:queijo,cenoura,cozinha,furinhos,machucar
escorredor:macarrão,louça,água,furos,pia
concha de feijão:cozinha,servir,panela,colher,cabo
peneira:farinha,furos,separar,coar,sol
rolo de macarrão:massa,esticar,madeira,esposa,abrir
tábua de carne:cortar,faca,cozinha,madeira,legumes
air fryer:fritar,sem óleo,batata,ar quente,cozinha
panela de pressão:feijão,apitar,explodir,medo,rápido
torradeira:pão,pular,quente,fatias,cozinha
cafeteira:café,cápsula,Nespresso,coar,elétrica
sanduicheira:pão,misto,quente,prensar,Mirella
garrafa térmica:café,quente,temperatura,líquido,tampa
papel-alumínio:embrulhar,forno,prata,comida,brilhante
plástico-bolha:estourar,embalagem,proteger,vício,ar
fita adesiva:grudar,Durex,transparente,embrulho,colar
grampeador:papel,prender,metal,escritório,folhas
clipe:papel,prender,metal,música,escritório
post-it:amarelo,recado,grudar,papel,lembrete
marca-texto:amarelo,caneta,destacar,fluorescente,estudar
calculadora:conta,número,matemática,somar,científica
compasso:círculo,geometria,ponta,desenhar,música
agenda:compromisso,anotar,dia,telefone,organizar
diário:segredo,escrever,querido,todo dia,cadeado
amigo secreto:presente,sorteio,Natal,papelzinho,dezembro
chá de bebê:fralda,grávida,festa,presente,brincadeira
chá revelação:menino,menina,azul,rosa,grávida
despedida de solteiro:casamento,festa,noivo,último,amigos
bodas:casamento,anos,ouro,prata,aniversário
padrinho:casamento,batizado,mágico,madrinha,afilhado
daminha de honra:casamento,criança,flores,vestido,igreja
debutante:quinze,anos,valsa,festa,vestido
formatura:beca,diploma,faculdade,festa,canudo
trote:faculdade,calouro,telefone,tinta,brincadeira
vestibular:prova,faculdade,Fuvest,Enem,cursinho
Enem:prova,redação,vestibular,atrasado,novembro
redação:escrever,Enem,mil,tema,texto
gabarito:respostas,prova,certo,letras,corrigir
nota vermelha:prova,baixa,escola,recuperação,boletim
recuperação:escola,nota,passar,prova,ano
boletim:notas,escola,pais,assinar,ocorrência
matar aula:escola,faltar,fugir,professor,aluno
diretor:escola,sala,cinema,chefe,advertência
cantina:escola,lanche,italiana,comprar,recreio
uniforme:escola,roupa,igual,time,camiseta
feira de ciências:vulcão,escola,projeto,experimento,maquete
maquete:miniatura,isopor,prédio,escola,projeto
tabuada:multiplicar,decorar,vezes,matemática,números
matemática:números,conta,somar,professor,fórmula
história:passado,professor,era uma vez,contar,matéria
geografia:mapa,países,matéria,capital,relevo
química:tabela periódica,laboratório,elementos,matéria,Breaking Bad
física:Newton,matéria,força,velocidade,fórmula
biologia:vida,células,matéria,plantas,animais
educação física:escola,quadra,bola,aula,esporte
tabela periódica:química,elementos,hidrogênio,decorar,Hélio
intercâmbio:exterior,estudar,país,inglês,viagem
bolsa de estudos:faculdade,desconto,Prouni,estudar,ajuda
mestrado:pós-graduação,dissertação,faculdade,doutorado,orientador
TCC:faculdade,trabalho,conclusão,banca,ABNT
monografia:faculdade,escrever,trabalho,tema,final
palestra:falar,público,auditório,ouvir,plateia
karma:volta,destino,ação,budismo,pagar
horóscopo:signo,jornal,previsão,Áries,astros
signo:horóscopo,nascimento,Leão,mapa astral,zodíaco
mapa astral:signo,ascendente,nascimento,lua,astrologia
tarô:cartas,futuro,vidente,ler,cigana
bola de cristal:vidente,futuro,prever,cigana,vidro
superstição:azar,gato preto,sorte,sexta-feira 13,crença
sexta-feira 13:azar,Jason,terror,superstição,dia
trevo de quatro folhas:sorte,verde,raro,planta,Irlanda
pé de coelho:sorte,amuleto,chaveiro,animal,superstição
gato preto:azar,animal,superstição,bruxa,sexta-feira
ferradura:cavalo,sorte,ferro,porta,pata
olho gordo:inveja,mau,sal grosso,energia,proteção
simpatia:ano-novo,Santo Antônio,gentil,crença,ritual
pular sete ondas:mar,Réveillon,sorte,ano-novo,praia
estrela cadente:pedido,céu,noite,desejo,rápida
lâmpada mágica:gênio,Aladdin,três desejos,esfregar,azul
varinha mágica:fada,Harry Potter,feitiço,mágico,condão
poção:bruxa,caldeirão,mágica,amor,beber
feitiço:bruxa,magia,mágico,encanto,Harry Potter
tesouro escondido:pirata,mapa,enterrado,baú,procurar
loteria:Mega-Sena,ganhar,números,sorte,bilhete
Mega-Sena:loteria,seis números,milhões,virada,apostar
raspadinha:gelo,raspar,moeda,prêmio,sorte
cassino:apostar,Las Vegas,roleta,fichas,jogo
roleta:cassino,girar,vermelho,russa,números
pôquer:cartas,fichas,blefe,baralho,apostar
truco:cartas,seis,gritar,zap,blefe
Uno:cartas,mais quatro,cores,jogo,última
Banco Imobiliário:comprar,tabuleiro,dinheiro,prisão,casas
jogo da memória:pares,cartas,virar,lembrar,iguais
jogo da velha:xis,bolinha,três,papel,risco
forca:letras,palavra,adivinhar,boneco,corda
caça-palavras:letras,procurar,revista,circular,achar
palavras cruzadas:letras,quadradinhos,Coquetel,jornal,idosos
sudoku:números,quadrados,Japão,nove,lógica
stop:letra,papel,categorias,adedonha,rápido
batata quente:queimar,passar,música,brincadeira,mão
cabo de guerra:corda,puxar,times,força,dois
passa anel:mão,brincadeira,adivinhar,roda,joia
telefone sem fio:sussurrar,ouvido,mensagem,brincadeira,errado
verdade ou desafio:garrafa,girar,brincadeira,beijo,escolher
dança das cadeiras:música,sentar,parar,festa,rodar
corrida do saco:pular,gincana,festa,pernas,criança
queimada:bola,escola,quadra,acertar,times
polícia e ladrão:brincadeira,correr,prender,criança,fugir
corre cotia:brincadeira,roda,casa da tia,lenço,criança
mímica:gestos,sem falar,adivinhar,imitar,filme
gincana:equipes,provas,escola,competição,pontos
paintball:tinta,atirar,arma,times,colorido
trapézio:circo,balançar,músculo,alto,geometria
malabarismo:bolas,circo,semáforo,jogar,equilíbrio
corda bamba:circo,equilíbrio,alto,andar,cair
acrobata:circo,salto,cambalhota,corpo,flexível
ventríloquo:boneco,boca,voz,sem mexer,show
estátua viva:parado,rua,tinta,moeda,prata
cambalhota:rolar,chão,girar,corpo,cabeça
bananeira:mãos,cabeça para baixo,fruta,plantar,yoga
estrelinha:ginástica,girar,mãos,merenda,chão
flexão:braço,academia,chão,exercício,peito
abdominal:barriga,exercício,tanquinho,chão,academia
agachamento:perna,glúteo,exercício,descer,academia
halter:peso,academia,levantar,braço,ferro
whey protein:academia,suplemento,shake,músculo,pó
yoga:tapete,respiração,postura,Índia,relaxar
pilates:postura,bola,alongamento,aparelho,exercício
crossfit:treino,pneu,intenso,academia,box
zumba:dança,aula,academia,latina,música
balé:dança,sapatilha,ponta,O Lago dos Cisnes,bailarina
sapateado:dança,barulho,pé,sapato,chapinha
tango:Argentina,dança,casal,rosa,sensual
valsa:dança,quinze anos,casal,casamento,lenta
salsa:dança,tempero,latina,Cuba,cebolinha
bossa nova:Tom Jobim,João Gilberto,violão,Ipanema,música
MPB:música,brasileira,Caetano,Elis Regina,popular
rap:rima,batida,hip-hop,Racionais,falar
reggae:Bob Marley,Jamaica,música,dreadlocks,Maranhão
heavy metal:rock,pesado,Metallica,cabelo,guitarra
jazz:saxofone,Nova Orleans,improviso,música,blues
ópera:cantar,teatro,soprano,Pavarotti,agudo
axé:Bahia,Ivete Sangalo,carnaval,dança,anos 90
pisadinha:forró,teclado,Barões,nordeste,música
K-pop:Coreia,BTS,coreografia,música,fãs
Rock in Rio:festival,música,show,setembro,tirolesa
Lollapalooza:festival,música,São Paulo,show,março
bis:show,mais um,chocolate,repetir,plateia
plateia:público,assistir,teatro,cadeiras,aplaudir
aplauso:mãos,bater,plateia,palmas,show
vaia:uuu,público,torcida,ruim,reclamar
autógrafo:famoso,assinar,fã,papel,caneta
tapete vermelho:Oscar,famosos,chão,desfilar,evento
Oscar:cinema,estatueta,prêmio,dourado,Hollywood
desfile:moda,passarela,escola de samba,modelo,sete de setembro
passarela:modelo,desfile,andar,moda,pedestre
alta-costura:moda,Paris,vestido,luxo,estilista
estilista:moda,roupa,desenhar,desfile,criar
brechó:roupa,usada,barata,segunda mão,loja
liquidação:desconto,loja,preço,promoção,shopping
Black Friday:novembro,desconto,compras,metade do dobro,sexta-feira
vitrine:loja,vidro,manequim,olhar,shopping
manequim:loja,roupa,boneco,vitrine,parado
provador:roupa,loja,espelho,cortina,experimentar
etiqueta:roupa,preço,tamanho,marca,coçar
nota fiscal:compra,CPF,loja,papel,garantia
cupom de desconto:compra,código,barato,promoção,iFood
código de barras:listras,preço,produto,leitor,números
QR code:câmera,quadrado,ler,celular,cardápio
frete:entrega,pagar,grátis,compra,site
carrinho de compras:supermercado,empurrar,rodas,site,produtos
iFood:entrega,comida,aplicativo,vermelho,motoqueiro
Uber:aplicativo,motorista,carro,corrida,cinco estrelas
Shein:roupa,China,barato,internet,taxa
Amazon:Bezos,compras,Alexa,livros,entrega
Mercado Livre:compras,amarelo,vender,site,entrega
OLX:usado,vender,desapega,anúncio,site
troco:dinheiro,moeda,pagar,sobra,caixa
gorjeta:garçom,dez por cento,extra,restaurante,pagar
fiado:pagar depois,bar,caderneta,amanhã,comprar
boleto:pagar,código de barras,vencimento,banco,conta
fatura:cartão,pagar,mês,valor,conta
cheque:banco,assinar,papel,sem fundo,dinheiro
caixa eletrônico:banco,sacar,dinheiro,senha,cartão
poupança:banco,guardar,render,dinheiro,juros
empréstimo:banco,dinheiro,dever,juros,pedir
dívida:dever,pagar,Serasa,dinheiro,nome sujo
cofre:banco,senha,dinheiro,guardar,porta
carro-forte:dinheiro,banco,blindado,transportar,segurança
herança:morte,família,dinheiro,testamento,deixar
mesada:pais,dinheiro,filho,mês,receber
vaquinha:dinheiro,juntar,todos,colaborar,animal
rachar a conta:dividir,restaurante,pagar,amigos,metade
rodízio de pizza:comer à vontade,fatia,garçom,restaurante,sabores
self-service:restaurante,servir,quilo,bandeja,fila
comida por quilo:restaurante,balança,peso,almoço,prato
couvert:restaurante,pão,entrada,azeitona,cobrar
sobremesa:doce,depois,almoço,pudim,sorvete
cardápio:restaurante,pratos,escolher,preço,garçom
delivery:entrega,comida,casa,pedido,motoboy
food truck:caminhão,comida,rua,hambúrguer,parque
drive-thru:carro,McDonald's,janela,pedir,lanche
buffet:festa,comida,servir,casamento,infantil
open bar:bebida,festa,à vontade,grátis,álcool
happy hour:bar,trabalho,sexta-feira,cerveja,depois
balada:festa,noite,música,dançar,romântica
pista de dança:balada,globo,luzes,música,festa
ressaca:álcool,dor de cabeça,mar,dia seguinte,beber
bêbado:álcool,cambalear,beber,sóbrio,bar
cachaça:cana,pinga,caipirinha,alambique,bebida
tequila:México,sal,limão,shot,bebida
vodca:Rússia,bebida,transparente,álcool,energético
uísque:Escócia,gelo,bebida,doze anos,malte
gim:tônica,bebida,zimbro,taça,gelo
energético:Red Bull,asas,acordado,lata,cafeína
chope:gelado,caneca,colarinho,bar,cerveja
petisco:bar,porção,comer,aperitivo,cachorro
bobó de camarão:Bahia,mandioca,dendê,creme,frutos do mar
acarajé:Bahia,dendê,baiana,vatapá,frito
moqueca:peixe,dendê,Bahia,capixaba,leite de coco
vatapá:Bahia,acarajé,camarão,creme,dendê
baião de dois:arroz,feijão,nordeste,queijo coalho,Ceará
carne de sol:nordeste,salgada,mandioca,seca,manteiga
virado à paulista:tutu,bisteca,ovo,São Paulo,segunda-feira
tutu:feijão,Minas,bailarina,farinha,saia
chimarrão:gaúcho,cuia,erva-mate,quente,bomba
tereré:gelado,erva-mate,Mato Grosso do Sul,Paraguai,guampa
caldo de cana:garapa,feira,pastel,moer,doce
guaraná:refrigerante,Amazônia,Antarctica,fruta,energia
cupuaçu:Amazônia,fruta,creme,norte,branco
bolo de rolo:Pernambuco,goiabada,fino,enrolado,camadas
romeu e julieta:queijo,goiabada,Shakespeare,casal,amor
queijo coalho:praia,espeto,assado,nordeste,orégano
misto-quente:presunto,queijo,pão,padaria,chapa
bauru:sanduíche,rosbife,tomate,cidade,pão
x-tudo:lanche,bacon,ovo,completo,hambúrguer
pão na chapa:padaria,manteiga,café,quente,manhã
nhoque:batata,massa,dia 29,Itália,dinheiro
risoto:arroz,Itália,cremoso,queijo,cogumelo
fondue:queijo,chocolate,frio,espeto,Suíça
sashimi:peixe,cru,fatia,Japão,arroz
yakisoba:macarrão,chinês,legumes,shoyu,box
miojo:três minutos,macarrão,instantâneo,tempero,estudante
wasabi:verde,ardido,sushi,japonês,raiz
shoyu:molho,preto,soja,sushi,salgado
hashi:palitinhos,japonês,comer,sushi,madeira
curry:Índia,tempero,amarelo,frango,basquete
guacamole:abacate,México,nachos,verde,limão
parmegiana:queijo,molho,filé,empanado,berinjela
tiramisu:Itália,café,sobremesa,mascarpone,cacau
petit gâteau:chocolate,sorvete,quente,derreter,sobremesa
macaron:francês,colorido,doce,amêndoa,Paris
cheesecake:queijo,torta,frutas vermelhas,sobremesa,biscoito
brownie:chocolate,nozes,bolo,quadrado,americano
cookie:biscoito,gotas,chocolate,site,aceitar
donut:rosquinha,buraco,Homer,Simpson,cobertura
cupcake:bolinho,cobertura,forminha,decorado,pequeno
pavê:pra comer,tio,bolacha,camadas,sobremesa
rabanada:Natal,pão,canela,ovo,frita
salpicão:Natal,frango,batata palha,maionese,uva passa
uva-passa:Natal,arroz,polêmica,seca,panetone
ceia de Natal:peru,meia-noite,família,mesa,dezembro
vegetariano:carne,comer,planta,soja,vegano
vegano:animal,leite,ovo,carne,planta
lactose:leite,intolerância,queijo,açúcar,barriga
glúten:trigo,pão,celíaco,intolerância,contém
caloria:comida,engordar,queimar,dieta,contar
receita:cozinha,ingredientes,médico,Ana Maria Braga,preparo
MasterChef:programa,cozinha,jurado,Band,avental
banho-maria:água quente,panela,pudim,cozinhar,derreter
marinar:tempero,carne,descansar,geladeira,molho
al dente:macarrão,ponto,cozinhar,massa,firme
queimar o arroz:panela,preto,esquecer,cheiro,fogão
congelador:gelo,freezer,geladeira,frio,sorvete
prazo de validade:vencer,data,comida,embalagem,estragado
mofo:pão,verde,umidade,parede,fungo
sobra:comida,resto,geladeira,ontem,pote
pote de sorvete:feijão,plástico,congelador,mãe,reutilizar
tupperware:pote,plástico,tampa,guardar,comida
puxadinho:casa,construir,laje,improvisado,cômodo
laje:casa,churrasco,teto,sol,encher
gambiarra:improviso,consertar,jeitinho,brasileiro,fita
jeitinho brasileiro:improvisar,malandro,resolver,Brasil,gambiarra
grupo da família:WhatsApp,tia,bom dia,mensagem,parentes
áudio de WhatsApp:voz,longo,gravar,2x,mensagem
figurinha:WhatsApp,Copa,álbum,trocar,colar
emoji:carinha,mensagem,amarelo,WhatsApp,sentimento
hashtag:jogo da velha,Twitter,marcar,símbolo,assunto
meme:engraçado,internet,imagem,viral,compartilhar
viral:internet,vídeo,espalhar,vírus,muita gente
story:Instagram,vinte e quatro horas,sumir,postar,foto
seguidor:Instagram,rede social,perfil,influenciador,número
curtida:coração,foto,like,rede social,dois toques
bloquear:contato,WhatsApp,ex,impedir,celular
cancelado:internet,famoso,polêmica,assinatura,voo
fake news:mentira,notícia,internet,compartilhar,falsa
spam:e-mail,indesejado,lixo,propaganda,caixa
e-mail:mensagem,arroba,enviar,Gmail,trabalho
arroba:e-mail,símbolo,boi,Instagram,a
print:tela,foto,captura,conversa,provar
nuvem de dados:internet,guardar,arquivos,Google Drive,backup
aplicativo:celular,baixar,loja,instalar,ícone
atualização:celular,sistema,nova versão,baixar,reiniciar
modo avião:celular,desligar,sinal,voo,configuração
bateria fraca:celular,acabar,carregador,vermelho,porcentagem
tela quebrada:celular,cair,vidro,rachar,consertar
película:celular,tela,proteger,vidro,insulfilm
capinha:celular,proteger,cair,silicone,atrás
chip:celular,operadora,número,batata,computador
operadora:Vivo,Claro,celular,sinal,telefone
Bluetooth:conectar,sem fio,fone,azul,caixa de som
Google:pesquisar,internet,site,busca,colorido
Wikipédia:enciclopédia,internet,pesquisa,trabalho,editar
ChatGPT:inteligência artificial,perguntar,robô,texto,resposta
inteligência artificial:robô,ChatGPT,máquina,futuro,pensar
Alexa:Amazon,voz,assistente,música,casa
smartwatch:relógio,pulso,passos,Apple,celular
realidade virtual:óculos,jogo,3D,imersão,Meta
PlayStation:videogame,Sony,controle,jogar,Xbox
Minecraft:blocos,quadrado,construir,jogo,picareta
Free Fire:jogo,celular,tiro,sobreviver,garena
Among Us:impostor,nave,tripulante,jogo,suspeito
Tetris:blocos,encaixar,jogo,cair,linha
Pac-Man:amarelo,fantasma,comer,labirinto,bolinhas
Sonic:azul,ouriço,rápido,anel,Sega
chefão:videogame,última fase,difícil,máfia,vencer
game over:jogo,acabar,perder,vida,tela
podcast:ouvir,entrevista,episódio,Spotify,microfone
Spotify:música,verde,ouvir,playlist,podcast
playlist:música,lista,Spotify,ouvir,ordem
maratonar:série,episódios,Netflix,fim de semana,seguidos
spoiler:contar,final,filme,estragar,série
trailer:filme,prévia,cinema,casa,lanche
legenda:filme,ler,dublado,tradução,letras
dublado:voz,legendado,filme,português,trocar
sessão da tarde:Globo,filme,Lagoa Azul,televisão,depois do almoço
Big Brother:casa,paredão,Globo,Tadeu,confinado
paredão:Big Brother,eliminação,votar,som,muro
reality show:televisão,confinado,A Fazenda,câmeras,prêmio
horário nobre:televisão,novela,noite,audiência,Globo
controle de audiência:Ibope,televisão,medir,pontos,canal
telejornal:notícia,Jornal Nacional,televisão,boa noite,bancada
comercial:propaganda,televisão,intervalo,vender,anúncio
desenho japonês:anime,Naruto,mangá,olhos grandes,Dragon Ball
Dragon Ball:Goku,esferas,anime,Kamehameha,Vegeta
Naruto:ninja,anime,raposa,laranja,correr
Os Simpsons:amarelos,Homer,Springfield,rosquinha,previsão
Tom e Jerry:gato,rato,perseguir,desenho,queijo
Scooby-Doo:cachorro,Salsicha,mistério,biscoito,van
Pantera Cor-de-Rosa:desenho,música,detetive,felina,Inspetor
Popeye:espinafre,marinheiro,Olívia,cachimbo,forte
Pernalonga:coelho,cenoura,velhinho,cinza,Patolino
Procurando Nemo:peixe-palhaço,Dory,mar,aquário,pai
Toy Story:Woody,Buzz,brinquedos,Andy,amigo
O Rei Leão:Simba,Mufasa,Hakuna Matata,Scar,Disney
Frozen:Elsa,gelo,Olaf,Let It Go,irmãs
Titanic:navio,iceberg,Jack,Rose,afundar
Star Wars:sabre de luz,Darth Vader,Yoda,força,galáxia
Jurassic Park:dinossauro,parque,Spielberg,ilha,mosquito
Matrix:óculos escuros,pílula,verde,simulação,desviar
Avatar:azul,Pandora,filme,floresta,James Cameron
O Senhor dos Anéis:Frodo,Gandalf,hobbit,Gollum,precioso
Game of Thrones:dragão,trono,inverno,Jon Snow,série
Stranger Things:Eleven,Mundo Invertido,anos 80,Netflix,série
Friends:Joey,café,seis amigos,série,Nova York
La Casa de Papel:máscara,reféns,assalto,Professor,macacão vermelho
Round 6:coreano,batatinha frita,jogos,boneca,Netflix
Cidade de Deus:Zé Pequeno,favela,filme,Rio,galinha
Tropa de Elite:Capitão Nascimento,BOPE,pede pra sair,filme,Rio
O Auto da Compadecida:Chicó,João Grilo,não sei só sei,Suassuna,nordeste
Coringa:palhaço,Batman,vilão,sorriso,cabelo verde
Mulher-Maravilha:laço,Diana,amazona,heroína,tiara
Hulk:verde,raiva,forte,esmaga,Bruce Banner
Thor:martelo,trovão,nórdico,Asgard,Loki
Capitão América:escudo,Marvel,Steve Rogers,estrela,congelado
Pantera Negra:Wakanda,Marvel,herói,África,vibranium
Deadpool:vermelho,Marvel,anti-herói,piada,máscara
Drácula:vampiro,conde,Transilvânia,sangue,caixão
Frankenstein:monstro,cientista,parafuso,verde,raio
Sherlock Holmes:detetive,Watson,cachimbo,lupa,Londres
Robin Hood:arco,rico,pobre,floresta,roubar
Rapunzel:cabelo,torre,trança,princesa,jogar
A Bela Adormecida:dormir,princesa,roca,beijo,cem anos
A Bela e a Fera:rosa,monstro,castelo,xícara,amarelo
Aladdin:lâmpada,gênio,tapete,Jasmine,Abu
Pequeno Príncipe:rosa,raposa,planeta,cativar,livro
Dom Quixote:moinho,cavaleiro,Sancho Pança,Espanha,livro
Dom Casmurro:Capitu,Bentinho,traiu,Machado,livro
Sítio do Picapau Amarelo:Emília,Monteiro Lobato,Cuca,Narizinho,Visconde
Emília:boneca,sítio,pano,Narizinho,falar
Cuca:jacaré,folclore,bruxa,sítio,bolo
curupira:pés,trás,floresta,folclore,cabelo vermelho
mula sem cabeça:fogo,folclore,padre,galopar,animal
boto cor-de-rosa:rio,Amazonas,folclore,chapéu,grávida
Iara:sereia,rio,folclore,cantar,cabelo
boitatá:cobra,fogo,folclore,olhos,mata
bicho-papão:criança,cama,medo,folclore,noite
loira do banheiro:escola,espelho,lenda,fantasma,algodão
chupa-cabra:lenda,monstro,anos 90,sangue,bode
ET de Varginha:Minas,alienígena,três meninas,1996,marrom
Triângulo das Bermudas:navio,avião,desaparecer,mistério,oceano
Atlântida:cidade,perdida,submersa,mar,lenda
Pé-Grande:peludo,floresta,pegada,lenda,Estados Unidos
centauro:cavalo,homem,metade,mitologia,sagitário
minotauro:touro,labirinto,Grécia,homem,mitologia
Medusa:cobra,cabelo,pedra,olhar,mitologia
Zeus:Grécia,raio,deus,Olimpo,pai
Hércules:forte,doze trabalhos,Grécia,semideus,herói
Cupido:flecha,amor,asas,coração,bebê
cavalo de Troia:madeira,Grécia,guerra,presente,vírus
Copa do Mundo:futebol,seleção,quatro anos,taça,países
Olimpíadas:medalha,quatro anos,atletas,tocha,anéis
Paralimpíadas:atletas,deficiência,medalha,jogos,superação
seleção brasileira:futebol,amarela,Copa,pentacampeã,CBF
final de campeonato:último,jogo,taça,decidir,campeão
pênalti:gol,onze metros,cobrar,goleiro,falta
impedimento:futebol,linha,bandeirinha,zagueiro,explicar
escanteio:futebol,canto,cobrar,bandeirinha,bola
cartão vermelho:expulsar,juiz,futebol,falta,amarelo
cartão amarelo:advertência,juiz,futebol,falta,vermelho
prorrogação:futebol,trinta minutos,empate,extra,tempo
gol contra:próprio,errado,futebol,zagueiro,time
chapéu no futebol:lençol,bola,drible,por cima,jogador
bicicleta no futebol:Pelé,gol,ar,costas,chute
drible:passar,jogador,Garrincha,bola,enganar
embaixadinha:bola,pé,cair,contar,quicar
rebaixamento:série B,cair,time,tabela,campeonato
Libertadores:futebol,América do Sul,taça,clubes,campeonato
Corinthians:Timão,preto e branco,São Paulo,Fiel,Itaquera
Flamengo:Mengão,urubu,vermelho e preto,Rio,time
Palmeiras:verde,porco,São Paulo,Allianz,time
Santos:Pelé,peixe,Vila Belmiro,praia,time
Vasco:cruz de malta,Rio,bacalhau,São Januário,time
Pelé:rei,futebol,Santos,dez,Copa
Ayrton Senna:Fórmula 1,capacete,domingo,ídolo,tema da vitória
tênis de mesa:pingue-pongue,raquete,bolinha,Hugo Calderano,rede
beach tennis:areia,raquete,praia,moda,bola
handebol:mão,gol,quadra,bola,arremesso
rugby:bola oval,Nova Zelândia,trombada,try,campo
beisebol:taco,base,home run,Estados Unidos,luva
futebol americano:Super Bowl,touchdown,capacete,oval,Estados Unidos
hóquei:gelo,taco,disco,patins,Canadá
esqui:neve,montanha,Bariloche,descer,bastão
snowboard:neve,prancha,descer,montanha,manobra
patinação artística:gelo,girar,saltar,música,dupla
esgrima:espada,máscara,ponta,branco,duelo
hipismo:cavalo,saltar,obstáculo,montar,cavaleiro
salto em altura:pular,vara,colchão,atletismo,sarrafo
revezamento:bastão,quatro,correr,passar,atletismo
maratona:quarenta e dois,correr,quilômetros,São Silvestre,longa
São Silvestre:corrida,31 de dezembro,Paulista,São Paulo,quenianos
triatlo:nadar,correr,pedalar,três,ironman
rapel:corda,descer,cachoeira,altura,aventura
tirolesa:cabo,deslizar,altura,aventura,corda
bungee jump:elástico,pular,ponte,altura,pé
escalada:montanha,subir,corda,parede,mãos
rafting:bote,rio,corredeira,remo,capacete
caiaque:remo,água,barco,rio,sentar
stand up paddle:prancha,remo,em pé,mar,equilíbrio
MMA:luta,octógono,UFC,sangue,Anderson Silva
jiu-jítsu:luta,Gracie,kimono,chão,finalização
caratê:luta,faixa,Japão,golpe,Kid
sumô:Japão,peso,luta,fralda,empurrar
acupuntura:agulhas,China,dor,pontos,terapia
massagem:relaxar,costas,mãos,óleo,dor
spa:relaxar,massagem,piscina,luxo,dia
sauna:calor,vapor,suar,toalha,madeira
depilação:pelo,cera,dor,perna,laser
manicure:unha,esmalte,salão,cutícula,alicate
chapinha:cabelo,alisar,quente,salão,progressiva
luzes no cabelo:loiro,salão,mechas,papel-alumínio,pintar
franja:cabelo,testa,cortar,arrependimento,curta
trança:cabelo,três mechas,Rapunzel,nagô,prender
rabo de cavalo:cabelo,prender,elástico,alto,animal
moicano:cabelo,punk,raspado,Neymar,crista
caspa:cabelo,branca,ombro,xampu,coçar
espinha:rosto,adolescente,espremer,peixe,pele
cravo:nariz,espremer,beijinho,preto,flor
sarda:pele,rosto,ruivo,pintinha,sol
ruga:pele,velhice,rosto,botox,testa
botox:rosto,ruga,injeção,esticar,testa
cicatriz:pele,marca,corte,Harry Potter,machucado
olheira:olho,sono,escura,corretivo,cansaço
cílios:olho,postiço,rímel,pelo,piscar
sobrancelha:olho,pinça,pelo,rosto,arquear
covinha:sorriso,bochecha,furinho,rosto,fofo
canhoto:esquerda,mão,escrever,destro,cheque
míope:longe,óculos,enxergar,grau,embaçado
daltônico:cores,verde,vermelho,enxergar,confundir
sonâmbulo:dormir,andar,noite,acordar,braços
insônia:dormir,noite,acordado,sono,carneirinhos
soluço:hic,água,susto,diafragma,parar
cãibra:perna,dor,músculo,noite,banana
torcicolo:pescoço,dor,dormir,virar,torto
alergia:espirrar,coçar,camarão,poeira,reação
asma:bombinha,respirar,ar,pulmão,falta
diabetes:açúcar,insulina,doce,sangue,doença
pressão alta:sal,coração,sangue,remédio,medir
catapora:criança,coçar,bolinhas,contagiosa,pele
dengue:mosquito,água parada,febre,doença,Aedes
raio X:osso,exame,hospital,fratura,radiação
gesso:quebrado,braço,assinar,branco,parede
muleta:perna,quebrada,andar,apoiar,axila
cadeira de rodas:andar,deficiente,rampa,empurrar,sentar
maca:hospital,ambulância,deitar,paciente,rodinhas
estetoscópio:médico,coração,ouvir,pescoço,pulmão
transplante:órgão,cirurgia,doar,coração,cabelo
doação de sangue:agulha,ajudar,tipo,hospital,bolsa
transfusão:sangue,receber,hospital,veia,bolsa
gravidez:bebê,barriga,nove meses,mulher,ultrassom
ultrassom:bebê,grávida,gel,imagem,barriga
parto:bebê,nascer,cesárea,maternidade,dor
maternidade:hospital,bebê,nascer,mãe,berçário
recém-nascido:bebê,dias,pequeno,maternidade,chorar
certidão de nascimento:documento,bebê,cartório,registro,data
cartório:documento,assinatura,firma,casamento,carimbo
carimbo:tinta,documento,passaporte,marca,cartório
RG:documento,identidade,foto,número,digital
CPF:documento,número,nota,onze,Receita
fofoca:contar,vida,vizinha,segredo,falar
mentira:verdade,Pinóquio,perna curta,enganar,falsa
segredo:contar,guardar,ninguém,sussurrar,cofre
sussurrar:baixo,ouvido,voz,segredo,falar
assobiar:boca,som,soprar,música,lábios
piscar:olho,pálpebra,flerte,luz,rápido
flertar:paquerar,olhar,xaveco,interesse,conquistar
paquera:flerte,namoro,cantada,olhar,interesse
cantada:paquera,pedreiro,frase,conquistar,música
encontro às cegas:conhecer,desconhecido,namoro,jantar,amigo
Tinder:match,aplicativo,encontro,deslizar,foto
ficar:beijar,permanecer,sem compromisso,namorar,festa
ex-namorado:passado,terminar,bloquear,antigo,voltar
pedido de casamento:anel,joelho,aceitar,noivado,surpresa
noivado:anel,casamento,antes,pedir,aliança
solteiro:sozinho,namorar,casado,livre,Tinder
divórcio:separar,casamento,advogado,ex,papel
traição:chifre,amante,infiel,Judas,casal
corno:chifre,traído,enganado,casal,último a saber
ciúme:namorado,possessivo,briga,desconfiar,sentimento
madrasta:pai,má,Cinderela,mulher,filhos
enteado:padrasto,filho,casamento,anterior,madrasta
afilhado:padrinho,batizado,madrinha,presente,criança
cunhado:irmão,esposa,família,marido,chato
tataravô:antigo,família,bisavô,geração,árvore genealógica
árvore genealógica:família,antepassados,galhos,gerações,origem
adoção:filho,pais,órfão,criança,animal
órfão:pais,sem,Batman,orfanato,criança
adolescente:doze,idade,espinha,rebelde,jovem
idoso:velho,sessenta,fila,preferencial,aposentado
fila preferencial:idoso,grávida,banco,prioridade,atendimento
apelido:nome,carinhoso,chamar,amigo,escola
sobrenome:Silva,família,nome,último,pai
xará:nome,igual,mesmo,pessoa,coincidência
sotaque:falar,região,mineiro,gaúcho,jeito
gíria:palavra,jovem,falar,informal,mano
palavrão:feio,xingar,boca,mãe,sabão
trava-língua:rato,três tigres,falar,difícil,rápido
piada:engraçada,contar,rir,português,papagaio
charada:o que é,adivinhar,resposta,Batman,pergunta
cócegas:rir,barriga,pé,mãos,axila
cafuné:cabeça,cabelo,carinho,mão,dormir
beliscão:dedos,pele,dor,sonhar,avó
tapa na cara:mão,rosto,novela,bater,briga
aperto de mão:cumprimentar,negócio,forte,direita,olá
tchau:despedida,mão,adeus,acenar,ir embora
high five:mão,bater,cinco,comemorar,alto
joinha:polegar,positivo,dedo,legal,emoji
figa:dedos,sorte,mão,polegar,cruzar
selinho:beijo,Hebe,rápido,lábios,boca
visita surpresa:casa,avisar,bagunça,campainha,chegar
tomar chuva:molhar,guarda-chuva,gripe,água,céu
perder o ônibus:correr,atrasado,ponto,esperar,motorista
esquecer a chave:trancado,porta,fora,chaveiro,casa
chaveiro:chave,abrir,cópia,porta,lembrancinha
furar fila:passar,frente,esperar,mal-educado,atrás
estourar pipoca:milho,micro-ondas,panela,cinema,óleo
trocar pneu:carro,furado,macaco,estepe,estrada
plantar uma árvore:semente,terra,buraco,livro,filho
regar as plantas:água,jardim,mangueira,flor,vaso
passear com o cachorro:coleira,rua,cocô,guia,parque
ordenhar:vaca,leite,teta,balde,fazenda
empinar pipa:vento,linha,céu,rabiola,criança
soprar velas:aniversário,bolo,pedido,apagar,parabéns
estender roupa:varal,pregador,sol,molhada,lavar
passar roupa:ferro,tábua,quente,amassada,camisa
arrumar a cama:lençol,manhã,quarto,mãe,dobrar
tirar o lixo:saco,rua,noite,cozinha,jogar
dar ré:carro,trás,marcha,estacionar,retrovisor
abastecer:gasolina,posto,carro,tanque,encher
pedir pizza:telefone,entrega,sabor,noite,domingo
fazer as malas:viagem,roupa,dobrar,zíper,guardar
bronzear:sol,praia,pele,marquinha,óleo
marquinha de biquíni:sol,praia,pele,bronzear,fita
castigo:criança,errado,quarto,mãe,sem celular
birra:criança,chorar,chão,shopping,gritar
sala de espera:médico,revista,sentar,consulta,aguardar
sala de aula:professor,aluno,carteira,lousa,escola
corredor:hotel,comprido,correr,atleta,casa
saída de emergência:incêndio,porta,placa,verde,cinema
extintor:incêndio,vermelho,apagar,parede,espuma
alarme:tocar,carro,barulho,incêndio,ladrão
câmera de segurança:filmar,vigiar,loja,sorria,ladrão
cerca elétrica:choque,muro,ladrão,casa,fio
cão de guarda:proteger,bravo,casa,latir,placa
canil:cachorro,lugar,hospedar,gaiola,abrigo
pet shop:banho e tosa,cachorro,ração,loja,gato
vira-lata:cachorro,caramelo,rua,raça,sem dono
poodle:cachorro,cacheado,tosa,raça,madame
pastor alemão:cachorro,polícia,raça,grande,Rex
salsichinha:cachorro,comprido,baixinho,raça,Cofap
pitbull:cachorro,bravo,focinheira,raça,forte
labrador:cachorro,Marley,raça,bonzinho,guia
cão-guia:cego,ajudar,coleira,cachorro,labrador
caixa de areia:gato,xixi,parque,criança,limpar
arranhador:gato,unha,sofá,torre,corda
adestrador:cachorro,treinar,senta,comando,petisco
apicultor:abelha,mel,roupa branca,colmeia,fumaça
fazendeiro:gado,terra,trator,chapéu,campo
peão de rodeio:touro,oito segundos,Barretos,montar,chapéu
rodeio:touro,peão,Barretos,arena,oito segundos
vaquejada:boi,cavalo,nordeste,derrubar,vaqueiro
colheita:plantar,fazenda,feliz,trigo,safra
horta:legumes,plantar,quintal,verduras,terra
estufa:plantas,quente,vidro,efeito,flores
adubo:planta,terra,esterco,fertilizante,crescer
curral:boi,vaca,cerca,fazenda,prender
estábulo:cavalo,fazenda,feno,dormir,madeira
moinho:vento,farinha,fazenda,girar,pás
tulipa:flor,Holanda,copo,chope,colorida
orquídea:flor,vaso,cara,delicada,regar
margarida:flor,branca,bem me quer,Pato Donald,amarela
samambaia:planta,varanda,pendurada,verde,anos 80
bambu:panda,oco,planta,varinha,China
suculenta:planta,pequena,água,carne,vasinho
bonsai:árvore,pequena,Japão,Karatê Kid,podar
ipê:árvore,amarelo,flor,roxo,Brasil
pau-brasil:árvore,vermelho,portugueses,extração,nome
eucalipto:árvore,coala,cheiro,sauna,papel
hortelã:chá,menta,folha,bala,refrescante
manjericão:pizza,marguerita,folha,tempero,pesto
orégano:pizza,tempero,seco,verde,polvilhar
gengibre:raiz,garganta,sushi,quentão,ardido
quentão:festa junina,cachaça,gengibre,quente,cravo
vinho quente:festa junina,maçã,cravo,bebida,frio
correio elegante:festa junina,bilhete,amor,anônimo,recado
quadrilha:festa junina,dançar,balancê,bandidos,caipira
pescaria de festa junina:peixe,areia,prenda,vara,barraca
casamento caipira:festa junina,noiva,padre,delegado,grávida
balão de São João:festa junina,céu,fogo,proibido,papel
folia de reis:janeiro,magos,música,tradição,Natal
Dia das Mães:maio,domingo,presente,almoço,filhos
Dia dos Namorados:junho,casal,presente,jantar,amor
Dia das Crianças:outubro,brinquedo,Aparecida,presente,doze
Dia da Mentira:abril,primeiro,enganar,pegadinha,verdade
Dia do Trabalho:maio,primeiro,feriado,trabalhador,folga
Independência do Brasil:sete de setembro,Dom Pedro,Ipiranga,grito,Portugal
Proclamação da República:novembro,Deodoro,feriado,imperador,quinze
Tiradentes:enforcado,Minas,abril,dentista,Inconfidência
Dom Pedro:imperador,Ipiranga,independência,grito,Portugal
Pedro Álvares Cabral:descobrir,Brasil,1500,português,caravelas
Santos Dumont:avião,14-Bis,inventor,relógio,Paris
Cleópatra:Egito,rainha,cobra,leite,Marco Antônio
faraó:Egito,rei,pirâmide,múmia,Tutancâmon
esfinge:Egito,nariz,leão,enigma,estátua
gladiador:Roma,Coliseu,lutar,espada,arena
viking:capacete,chifre,navio,nórdico,barba
samurai:Japão,espada,guerreiro,honra,armadura
cavaleiro medieval:armadura,espada,castelo,cavalo,rei
bobo da corte:rei,guizo,rir,chapéu,castelo
guilhotina:cabeça,cortar,França,revolução,lâmina
catapulta:pedra,castelo,lançar,guerra,medieval
caravela:navio,Cabral,português,vela,descobrimento
trem-bala:rápido,Japão,trilho,velocidade,transporte
Monalisa:Da Vinci,sorriso,Louvre,quadro,mulher
Torre de Pisa:torta,Itália,inclinada,foto,segurar
Taj Mahal:Índia,amor,branco,palácio,Jorge Ben
Machu Picchu:Peru,incas,montanha,lhama,ruínas
carta de baralho:ás,rei,naipe,jogar,copas
cubo mágico:cores,girar,seis lados,Rubik,resolver
tamagotchi:bichinho virtual,anos 90,cuidar,morrer,botões
pogobol:pular,anos 80,bola,Estrela,brinquedo
bichinho de pelúcia:fofo,garra,máquina,abraçar,brinquedo
máquina de pelúcia:garra,ficha,pegar,shopping,moeda
fliperama:ficha,jogo,máquina,anos 90,botões
orelhão:telefone,ficha,rua,azul,Oi
lista telefônica:nomes,páginas amarelas,números,grossa,antiga
máquina de escrever:teclas,papel,antiga,barulho,datilografar
locadora:filme,fita,alugar,rebobinar,Blockbuster
videocassete:fita,aparelho,filme,rebobinar,gravar
Orkut:comunidade,scrap,rede social,depoimento,antigo
MSN:mensagem,chamar atenção,status,apelido,antigo
lan house:computador,internet,hora,jogar,Counter-Strike
polaroid:foto,instantânea,balançar,papel,câmera
antena parabólica:televisão,telhado,sinal,prato,interior
Havaianas:chinelo,todo mundo usa,borracha,marca,praia
Casas Bahia:quer pagar quanto,carnê,loja,móveis,baianinho
SBT:Silvio Santos,canal,televisão,Chaves,Roda a Roda
Silvio Santos:SBT,baú,aviãozinho,microfone,dinheiro
porta-retrato:foto,moldura,mesa,família,vidro
álbum de figurinhas:Copa,colar,trocar,pacotinho,Panini
bolha de sabão:soprar,ar,estourar,criança,detergente
óculos escuros:sol,lente,preta,praia,rosto
bengala:apoiar,idoso,andar,madeira,cego
andaime:obra,subir,prédio,pedreiro,ferro
betoneira:cimento,girar,obra,caminhão,misturar
guindaste:levantar,obra,pesado,alto,cabo
trena:medir,metros,esticar,obra,fita
escavadeira:buraco,terra,obra,máquina,amarela
capacete:cabeça,moto,proteger,obra,bicicleta
colete salva-vidas:barco,boiar,laranja,avião,afogar
kit de primeiros socorros:curativo,caixa,emergência,cruz,gaze
feijão-tropeiro:Minas,farinha,torresmo,couve,ovo
torresmo:porco,frito,crocante,bar,gordura
galinhada:arroz,frango,panela,Goiás,açafrão
pequi:Goiás,espinho,roer,cheiro,arroz
arroz carreteiro:gaúcho,charque,tropeiro,panela,carne
barreado:Paraná,carne,panela de barro,farinha,Morretes
tacacá:Pará,cuia,jambu,camarão,quente
pato no tucupi:Pará,Círio,jambu,mandioca,amarelo
maniçoba:Pará,folha,sete dias,mandioca,porco
cuscuz:milho,nordeste,vapor,ovo,amarelo
buchada de bode:nordeste,tripa,sertão,estômago,prato
sarapatel:miúdos,sangue,porco,nordeste,prato
mocotó:pé de boi,caldo,geleia,osso,forte
rabada:boi,agrião,polenta,carne,cauda
dobradinha:bucho,feijão branco,dupla,boi,prato
escondidinho:carne-seca,purê,mandioca,queijo,forno
bolinho de chuva:avó,açúcar,canela,frito,tarde
bolo de fubá:milho,café,festa junina,amarelo,erva-doce
pé de moleque:amendoim,rapadura,festa junina,duro,criança
bem-casado:casamento,doce,lembrancinha,recheio,par
goiabada cascão:queijo,goiaba,pedaço,lata,doce
cajuzinho:amendoim,festa,caju,docinho,aniversário
olho de sogra:ameixa,coco,docinho,festa,mãe do marido
brigadeiro de colher:panela,chocolate,comer,sofá,granulado
sacolé:geladinho,saquinho,gelado,chupar,calor
dindim:geladinho,saquinho,nordeste,gelado,chupar
guaraná natural:copo,Amazônia,amendoim,energia,bater
mate gelado:praia,Rio,galão,limão,biscoito
biscoito de polvilho:Globo,praia,crocante,saco,Rio
pão com mortadela:Mercadão,São Paulo,lanche,rosa,manifestação
pingado:café,leite,copo americano,padaria,manhã
cafezinho:visita,xícara,oferecer,quente,garrafa térmica
copo americano:boteco,cerveja,vidro,café,Nadir
boteco:bar,cerveja,esquina,petisco,mesa
saideira:última,cerveja,bar,ir embora,mais uma
caldinho de feijão:boteco,copinho,torresmo,quente,entrada
espetinho de rua:churrasco,calçada,carne,farofa,gato
quermesse:igreja,barraca,festa,prenda,junho
Festa do Peão:Barretos,rodeio,touro,sertanejo,agosto
Círio de Nazaré:Belém,procissão,corda,outubro,santa
Festival de Parintins:boi,Garantido,Caprichoso,Amazonas,azul e vermelho
bumba meu boi:Maranhão,dança,folclore,ressuscitar,colorido
maracatu:Pernambuco,tambor,rei e rainha,dança,carnaval
Galo da Madrugada:Recife,bloco,sábado,carnaval,gigante
bonecos de Olinda:gigantes,carnaval,Pernambuco,ladeira,frevo
Sapucaí:escola de samba,desfile,avenida,Rio,arquibancada
porta-bandeira:mestre-sala,escola de samba,girar,pavilhão,saia
bateria de escola de samba:recuo,tamborim,mestre,rainha,som
carro alegórico:desfile,destaque,carnaval,empurrar,enorme
samba-enredo:escola,letra,desfile,cantar,tema
bloco de rua:carnaval,fantasia,multidão,seguir,cerveja
abadá:trio elétrico,camiseta,carnaval,Salvador,corda
fitinha do Bonfim:Salvador,três nós,pedido,pulso,igreja
baiana do acarajé:turbante,tabuleiro,Salvador,saia,dendê
Festa de Iemanjá:mar,fevereiro,flores,branco,barquinho
Elevador Lacerda:Salvador,cidade baixa,subir,ponto turístico,Bahia
Farol da Barra:Salvador,pôr do sol,praia,luz,carnaval
Chapada Diamantina:Bahia,trilha,cachoeira,gruta,parque
Bonito:Mato Grosso do Sul,água cristalina,flutuação,peixes,feio
Jalapão:Tocantins,fervedouro,dunas,deserto,capim dourado
Ouro Preto:Minas,ladeira,igreja,estudantes,histórica
Campos do Jordão:frio,serra,São Paulo,inverno,chocolate
Aparecida do Norte:santuário,padroeira,romeiro,promessa,basílica
Theatro Amazonas:Manaus,ópera,borracha,cúpula,palco
Beto Carrero World:parque,Penha,Santa Catarina,brinquedos,chapéu
Hopi Hari:parque,montanha-russa,São Paulo,brinquedo,excursão
Porto de Galinhas:Pernambuco,piscina natural,jangada,praia,ave
Ipanema:garota,praia,Rio,Posto 9,Tom Jobim
Minhocão:São Paulo,viaduto,domingo,bicho,elevado
25 de Março:São Paulo,compras,barato,lotada,rua
Mercadão de São Paulo:mortadela,frutas,vitral,centro,sanduíche
Ponte Estaiada:São Paulo,cabos,Marginal,X,telejornal
Arcos da Lapa:Rio,bondinho,boemia,branco,aqueduto
favela:morro,comunidade,barraco,Rio,laje
sertão:seco,nordeste,cangaço,mandacaru,vaqueiro
mandacaru:cacto,sertão,flor,seca,espinho
caatinga:nordeste,seco,bioma,cacto,sertão
cerrado:bioma,Goiás,tatu,árvore torta,seco
pororoca:onda,rio,Amazonas,encontro,surfar
vitória-régia:Amazônia,planta,redonda,rio,boiar
boto:rio,rosa,Amazônia,golfinho,festa
pirarucu:peixe,Amazônia,gigante,escama,rio
tucunaré:peixe,pescaria,rio,Amazônia,listras
lobo-guará:duzentos reais,cerrado,pernas compridas,laranja,animal
mico-leão-dourado:vinte reais,macaco,extinção,juba,Mata Atlântica
garça:cinco reais,branca,ave,pescoço,lagoa
vira-lata caramelo:cachorro,rua,símbolo,duzentos reais,amarelo
nota de cem reais:garoupa,azul,dinheiro,peixe,troco
seriema:ave,cerrado,cantar,pernas,cobra
Lampião e Maria Bonita:cangaço,casal,sertão,nordeste,bando
Padre Cícero:Juazeiro,Ceará,romaria,estátua,batina
Zumbi dos Palmares:quilombo,Consciência Negra,novembro,resistência,líder
Princesa Isabel:Lei Áurea,abolição,1888,assinar,escravidão
bandeirantes:São Paulo,ouro,canal,explorar,estátua
Monteiro Lobato:Emília,Sítio,escritor,Taubaté,infantil
Machado de Assis:escritor,Dom Casmurro,Capitu,óculos,academia
Mauricio de Sousa:Mônica,gibi,desenhar,Cebolinha,criador
Tarsila do Amaral:Abaporu,pintora,modernismo,quadro,artista
Oscar Niemeyer:arquiteto,Brasília,curvas,concreto,prédio
Tom Jobim:bossa nova,Ipanema,piano,aeroporto,maestro
Luiz Gonzaga:sanfona,baião,Asa Branca,chapéu,nordeste
Raul Seixas:Maluco Beleza,toca,barba,rock,Bahia
Mamonas Assassinas:Brasília Amarela,avião,banda,1996,engraçado
Os Trapalhões:Didi,Dedé,Mussum,Zacarias,humor
Mussum:Trapalhões,cachaça,is,sambista,humor
Chacrinha:buzina,bacalhau,calouro,programa,Velho Guerreiro
Xuxa:rainha,baixinhos,nave,loira,beijinho
Faustão:domingo,erre,relógio,ô loco,Globo
Fantástico:domingo,Globo,noite,revista,música
Jornal Nacional:Globo,boa noite,Bonner,oito e meia,notícia
Ana Maria Braga:Louro José,receita,manhã,Mais Você,café
Louro José:papagaio,Ana Maria Braga,verde,boneco,Tom Veiga
Carminha:Avenida Brasil,vilã,lixão,novela,Nina
Odete Roitman:vilã,quem matou,Vale Tudo,rica,novela
Zeca Pagodinho:samba,cerveja,Xerém,Deixa a Vida,sambista
Topa Tudo por Dinheiro:Silvio Santos,SBT,pegadinha,aviãozinho,programa
Show do Milhão:Silvio Santos,pergunta,universitários,prêmio,SBT
pegadinha:câmera escondida,susto,televisão,enganar,rir
Castelo Rá-Tim-Bum:Nino,Morgana,TV Cultura,coruja,infantil
novela das nove:Globo,noite,capítulo,vilã,depois do jornal
novela mexicana:SBT,dublada,Maria do Bairro,drama,chorar
seleção de 1970:Pelé,tricampeã,México,Copa,Tostão
sete a um:Alemanha,Mineirão,2014,goleada,vexame
Marta:rainha,futebol feminino,dez,camisa,melhor do mundo
Garrincha:pernas tortas,Botafogo,drible,passarinho,ponta
Ronaldo Fenômeno:careca,2002,dentes,Cascão,centroavante
Botafogo:estrela solitária,Rio,preto e branco,time,cachorro
Fluminense:tricolor,Laranjeiras,Rio,time,pó de arroz
Grêmio:tricolor,gaúcho,Porto Alegre,time,Arena
Internacional:colorado,gaúcho,Beira-Rio,time,vermelho
Atlético Mineiro:Galo,Minas,preto e branco,time,Reinaldo
Bahia tricolor:time,Salvador,Fonte Nova,azul,Esquadrão
pelada:futebol,campinho,amigos,domingo,nua
campo de várzea:futebol,bairro,terra,amador,domingo
futevôlei:praia,rede,pé,bola,areia
frango do goleiro:falha,gol,passar,mãos,vexame
três dentro três fora:futebol,rua,brincadeira,gol,goleiro
gol a gol:chute,rua,dois,brincadeira,bola
bobinho:roda,meio,passe,bola,brincadeira
taco na rua:bete,casinha,bola,brincadeira,lata
carrinho de rolimã:ladeira,madeira,descer,rolamento,rua
pipa com cerol:cortar,linha,perigoso,vidro,céu
bafo:figurinha,bater,virar,mão,hálito
elástico:pular,meninas,perna,recreio,cabelo
cinco-marias:saquinhos,pedrinhas,jogar,mão,brincadeira
adoleta:mãos,recreio,bater,música,brincadeira
ciranda cirandinha:roda,cantar,mãos,volta e meia,criança
Atirei o Pau no Gato:música,Dona Chica,infantil,berro,cantiga
Cai Cai Balão:música,mão,cantiga,junina,criança
caneta azul:música,Manoel Gomes,viral,escrever,perder
carro do ovo:rua,alto-falante,bandeja,dúzia,vizinhança
carro da pamonha:rua,alto-falante,Piracicaba,milho,vender
carro de som:rua,anúncio,alto,eleição,propaganda
feira livre:barraca,fruta,pastel,rua,sacola
xepa:feira,fim,barato,sobra,fruta
sacolão:frutas,verduras,barato,bairro,quilo
lotérica:jogar,pagar conta,fila,Mega-Sena,casa
jogo do bicho:apostar,animais,ilegal,bicheiro,milhar
bicheiro:jogo,contraventor,corrente,escola de samba,apostar
rifa:número,sorteio,bilhete,prêmio,nome
bolão:apostar,juntos,Copa,firma,grupo
carnê:loja,parcela,pagar,papel,móveis
crediário:loja,prestação,parcelar,nome,comprar
pechincha:desconto,preço,barganhar,feira,negociar
vale-transporte:ônibus,empresa,bilhete,trabalhador,desconto
bilhete único:ônibus,metrô,catraca,cartão,São Paulo
cobrador:ônibus,catraca,troco,passagem,sentado
pau de arara:caminhão,nordeste,retirante,viagem,apertado
van lotada:transporte,perua,cobrador,apertado,passageiro
mototáxi:garupa,capacete,favela,corrida,passageiro
Fusca azul:soco,carro,brincadeira,primeiro,braço
Brasília amarela:carro,Mamonas,Volkswagen,portas abertas,antiga
orelha de freira:doce,pastel,convento,religiosa,cera
Vitória da Conquista:Bahia,cidade,frio,sudoeste,batalha
rodoviária:ônibus,viagem,passagem,mala,interior
puxar conversa:elevador,falar,tempo,desconhecido,assunto
tiozão do churrasco:pavê,piada,bermuda,família,brasa
marmiteiro:quentinha,entrega,almoço,bicicleta,comida
vendedor de mate:praia,Rio,galão,gelado,areia
flanelinha:carro,vaga,rua,moeda,vigiar
camarote:festa,vista,caro,pulseira,carnaval
pulseirinha VIP:festa,camarote,entrada,liberado,pulso
gato na luz:energia,ligação,clandestino,poste,conta
chuveiro queimado:banho frio,resistência,elétrico,trocar,inverno
resistência do chuveiro:queimar,trocar,elétrica,banho,água fria
filtro de barro:água,fresca,cozinha,vela,cerâmica
garrafão de água:vinte litros,galão,trocar,bebedouro,entrega
botijão de gás:cozinha,fogão,acabar,entrega,azul
capa de botijão:gás,crochê,enfeite,cozinha,avó
galinha de porcelana:enfeite,cozinha,ovos,louça,avó
pinguim de geladeira:enfeite,cozinha,porcelana,cima,ave
cadeira de plástico:bar,branca,empilhar,quebrar,churrasco
cadeira na calçada:interior,vizinha,fofoca,tarde,sentar
chinelo voador:mãe,arremessar,correr,filho,mira
sacola de sacolas:cozinha,plástico,guardar,supermercado,mãe
pano de prato:cozinha,louça,secar,bordado,dias da semana
rodinho de pia:cozinha,água,puxar,louça,pequeno
fita do Senhor do Bonfim no carro:retrovisor,amarrar,pulso,Bahia,colorida
`;
CARTAS.d = `
liberdade:livre,preso,estátua,escolha,direito
justiça:tribunal,balança,cega,direito,lei
igualdade:mesmo,direitos,todos,diferença,igual
democracia:voto,povo,governo,eleição,ditadura
ditadura:militar,democracia,poder,censura,autoritário
censura:proibir,cortar,ditadura,idade,imprensa
esperança:última,verde,morrer,fé,acreditar
fé:acreditar,religião,Deus,montanha,esperança
coragem:medo,bravo,leão,enfrentar,herói
honestidade:verdade,sincero,mentir,caráter,correto
humildade:simples,modesto,arrogância,pobre,virtude
arrogância:superior,humilde,metido,orgulho,nariz
orgulho:sentir,preconceito,pavão,vaidade,feliz
vaidade:espelho,beleza,pecado,aparência,orgulho
inveja:querer,outro,pecado,verde,olho gordo
ganância:dinheiro,querer mais,rico,ambição,egoísta
ambição:querer,crescer,sucesso,ganância,objetivo
gula:comer,pecado,exagero,comida,fome
luxúria:pecado,desejo,sexo,carne,sensual
avareza:dinheiro,pecado,pão-duro,guardar,mesquinho
ira:raiva,pecado,fúria,ódio,explodir
pecado capital:sete,gula,preguiça,inveja,igreja
paciência:esperar,calma,jogo,cartas,perder
tolerância:aceitar,respeitar,diferente,zero,lactose
respeito:educação,consideração,outros,limite,bom
empatia:sentir,lugar,outro,compreender,sapatos
solidariedade:ajudar,doação,próximo,união,campanha
generosidade:dar,compartilhar,bondoso,egoísmo,doar
egoísmo:si mesmo,só,pensar,dividir,próprio
altruísmo:ajudar,outros,egoísmo,sem interesse,bondade
gratidão:obrigado,agradecer,sentimento,reconhecer,hashtag
perdão:desculpa,erro,perdoar,Deus,mágoa
vingança:troco,prato frio,dar,ódio,revanche
remorso:culpa,arrependimento,sentir,errado,consciência
culpa:responsável,erro,remorso,inocente,cachorro
arrependimento:voltar atrás,erro,decisão,matar,culpa
nostalgia:saudade,passado,lembrança,infância,antigo
melancolia:tristeza,triste,profunda,sentimento,chuva
angústia:aflição,peito,ansiedade,sentimento,aperto
ansiedade:nervoso,futuro,preocupação,roer unhas,remédio
tédio:nada,chato,fazer,entediado,domingo
euforia:alegria,intensa,feliz,série,exagerada
êxtase:prazer,intenso,alegria,droga,máximo
serenidade:calma,paz,tranquilo,mar,sereno
apatia:indiferença,sem vontade,emoção,desânimo,nada
indiferença:tanto faz,ligar,desprezo,importar,ignorar
desprezo:ignorar,inferior,nojo,indiferença,sentimento
decepção:expectativa,frustrado,esperar,triste,amigo
expectativa:esperar,realidade,futuro,imaginar,criar
frustração:conseguir,decepção,plano,sentimento,raiva
otimismo:copo meio cheio,positivo,esperança,pessimista,bom
pessimismo:copo meio vazio,negativo,otimista,ruim,pior
ironia:contrário,sarcasmo,dizer,destino,duplo sentido
sarcasmo:ironia,zombar,ácido,humor,dizer
hipocrisia:falso,fingir,pregar,contradição,dizer
ingenuidade:inocente,enganar,bobo,acreditar,criança
malícia:segunda intenção,maldade,inocente,piada,esperto
sabedoria:conhecimento,velho,coruja,inteligente,Salomão
ignorância:saber,conhecimento,grosso,bênção,falta
intuição:sexto sentido,sentir,mulher,razão,palpite
sexto sentido:intuição,palpite,cinco,pressentir,filme
instinto:animal,natural,materno,reação,selvagem
consciência:grilo falante,saber,pesada,mente,limpa
inconsciente:Freud,desmaiado,mente,sonhos,desacordado
subconsciente:mente,abaixo,sonho,pensamento,escondido
ego:Freud,eu,inflado,superego,vaidade
autoestima:gostar,si mesmo,confiança,baixa,espelho
personalidade:jeito,ser,forte,caráter,pessoa
caráter:índole,honesto,pessoa,moral,letra
ética:moral,certo,valores,conduta,filosofia
moral:ética,história,fábula,costumes,valores
preconceito:julgar,antes,discriminação,orgulho,diferente
estereótipo:imagem,generalizar,rótulo,grupo,clichê
clichê:repetido,comum,filme,óbvio,frase
paradoxo:contradição,tempo,lógica,impossível,filosofia
dilema:escolha,difícil,dois,rede social,decisão
utopia:perfeito,imaginário,sociedade,impossível,ideal
distopia:futuro,pesadelo,ruim,utopia,ficção
destino:futuro,traçado,sina,chegada,escolha
coincidência:acaso,mesmo tempo,destino,igual,sem querer
acaso:sorte,destino,sem querer,coincidência,aleatório
azar:sorte,gato preto,treze,espelho,falta
sorte:azar,trevo,loteria,ganhar,boa
eternidade:sempre,tempo,infinito,fim,vida
infinito:oito deitado,fim,sem,número,além
nada:tudo,vazio,zero,coisa,nenhum
vazio:cheio,nada,espaço,oco,dentro
silêncio:barulho,som,quieto,biblioteca,falar
eco:repetir,som,caverna,voz,montanha
futuro:passado,amanhã,prever,tempo,depois
passado:futuro,ontem,antes,história,presente
rotina:todo dia,sempre,mesma,repetir,casamento
hábito:costume,freira,repetir,rotina,vício
vício:dependente,cigarro,parar,droga,hábito
tradição:costume,família,passado,geração,cultura
cultura:arte,costumes,povo,conhecimento,museu
patrimônio:bens,histórico,herança,cultural,UNESCO
privacidade:particular,invadir,sozinho,intimidade,dados
intimidade:próximo,casal,particular,confiança,pessoal
anonimato:nome,desconhecido,identidade,esconder,secreto
identidade:documento,RG,quem,secreta,pessoa
reputação:fama,imagem,opinião,nome,falar bem
fama:famoso,conhecido,celebridade,sucesso,má
sucesso:vencer,fracasso,conquistar,fama,hit
fracasso:sucesso,perder,falhar,derrota,fiasco
derrota:perder,vitória,jogo,fracasso,time
vitória:ganhar,derrota,Espírito Santo,campeão,dedos
empate:igual,zero a zero,pontos,jogo,ninguém
rivalidade:rival,clássico,disputa,times,inimigo
competição:disputa,ganhar,vencer,campeonato,adversário
cooperação:juntos,ajudar,trabalho,equipe,colaborar
liderança:chefe,líder,guiar,equipe,primeiro
autoridade:poder,mandar,polícia,obedecer,respeito
obediência:ordem,cumprir,cachorro,seguir,pais
rebeldia:adolescente,regras,contra,causa,desobedecer
disciplina:regra,militar,matéria,Legião Urbana,foco
responsabilidade:dever,adulto,compromisso,assumir,poder
compromisso:marcar,agenda,relacionamento,dever,sério
confiança:acreditar,confiar,quebrar,amigo,seguro
lealdade:fiel,cachorro,amigo,trair,confiança
fidelidade:trair,cartão,casal,cachorro,programa
cumplicidade:juntos,crime,casal,parceiro,entender
hospitalidade:receber,visita,bem,casa,mineiro
gentileza:educado,gera,favor,delicado,obrigado
etiqueta social:boas maneiras,mesa,educação,talheres,comportamento
constrangimento:vergonha,saia justa,situação,embaraço,mico
gafe:erro,falar,vergonha,social,cometer
saia justa:situação,constrangedora,GNT,roupa,difícil
mico:pagar,vergonha,macaco,dourado,passar
climão:silêncio,briga,situação,estranho,desconforto
deboche:zombar,rir,ironia,humor,desdém
bajulação:puxa-saco,elogiar,chefe,interesse,agradar
puxa-saco:chefe,bajular,elogiar,agradar,sacola
elogio:falar bem,bonito,crítica,parabéns,positivo
crítica:falar mal,construtiva,opinião,cinema,negativa
opinião:achar,pensar,ponto de vista,pessoal,dar
argumento:debate,convencer,razão,defender,discussão
persuasão:convencer,vender,influenciar,argumento,argumentar
manipulação:controlar,pessoa,enganar,farmácia,fantoche
chantagem:ameaça,dinheiro,emocional,segredo,revelar
suborno:propina,corrupção,dinheiro,guarda,comprar
corrupção:político,dinheiro,propina,desvio,Lava Jato
burocracia:papel,carimbo,cartório,governo,demora
impunidade:crime,castigo,livre,punir,lei
delação premiada:contar,crime,pena,Lava Jato,entregar
habeas corpus:soltar,preso,advogado,latim,liberdade
prisão domiciliar:casa,tornozeleira,preso,juiz,cumprir
tornozeleira eletrônica:preso,perna,casa,monitorar,sinal
júri popular:tribunal,sete,culpado,cidadãos,julgamento
álibi:crime,provar,lugar,inocente,desculpa
perjúrio:mentir,juramento,tribunal,crime,testemunha
veredito:juiz,decisão,culpado,júri,final
fiança:pagar,preso,soltar,delegado,dinheiro
indenização:pagar,dano,processo,dinheiro,moral
testamento:morte,herança,Bíblia,deixar,bens
usucapião:terra,posse,tempo,dono,ocupar
pensão alimentícia:filho,pagar,pai,preso,divórcio
guarda compartilhada:filho,pais,separados,dividir,divórcio
procuração:documento,representar,cartório,assinar,poder
cláusula:contrato,regra,item,parágrafo,letra
contrato:assinar,acordo,papel,trabalho,partes
constituição:lei,país,1988,artigos,direitos
impeachment:presidente,tirar,Collor,Dilma,processo
plebiscito:votar,povo,consulta,sim ou não,decidir
referendo:votar,povo,confirmar,armas,lei
coligação:partidos,união,eleição,política,juntos
nepotismo:parente,cargo,contratar,família,política
diplomacia:países,embaixador,negociar,relações,Itamaraty
embaixada:país,diplomata,estrangeiro,visto,representar
asilo político:fugir,país,perseguido,proteção,embaixada
refugiado:guerra,fugir,país,abrigo,barco
imigração:país,mudar,estrangeiro,entrar,italianos
globalização:mundo,países,conectado,economia,comércio
capitalismo:lucro,dinheiro,socialismo,mercado,consumo
socialismo:igualdade,Marx,capitalismo,Estado,Cuba
comunismo:Marx,vermelho,foice,Cuba,União Soviética
anarquia:governo,sem,caos,A,ordem
monarquia:rei,coroa,país,rainha,república
república:presidente,estudantes,monarquia,casa,país
feudalismo:Idade Média,senhor,servo,castelo,terra
escravidão:trabalho,forçado,Princesa Isabel,liberdade,abolição
abolição:Princesa Isabel,Lei Áurea,maio,fim,1888
colonização:Portugal,Brasil,ocupar,território,explorar
revolução:mudança,francesa,povo,industrial,derrubar
Revolução Francesa:guilhotina,Bastilha,Maria Antonieta,liberdade,1789
Revolução Industrial:máquina,Inglaterra,fábrica,vapor,século
Renascimento:Da Vinci,Itália,arte,Michelangelo,nascer de novo
Iluminismo:razão,luzes,filósofos,século,Voltaire
Idade Média:castelo,feudal,peste,trevas,cavaleiro
Idade da Pedra:caverna,Flintstones,fogo,pré-história,ferramenta
Guerra Fria:Estados Unidos,União Soviética,muro,nuclear,espião
Muro de Berlim:Alemanha,1989,derrubar,separar,cair
Segunda Guerra Mundial:Hitler,1945,nazismo,Hiroshima,conflito
Cruzadas:palavras,Jerusalém,cristãos,Idade Média,guerra
Inquisição:igreja,fogueira,bruxas,herege,espanhola
peste negra:rato,Europa,doença,Idade Média,pulga
pandemia:Covid,máscara,mundo,vírus,isolamento
quarentena:isolado,quarenta,Covid,casa,dias
imunidade:defesa,corpo,parlamentar,rebanho,anticorpo
placebo:remédio,efeito,falso,teste,açúcar
efeito colateral:remédio,bula,reação,indesejado,adverso
genérico:remédio,barato,marca,G,farmácia
bula:remédio,papel,ler,letras,caixa
tarja preta:remédio,controlado,receita,faixa,calmante
hipocondríaco:doença,achar,remédio,mania,médico
claustrofobia:elevador,fechado,medo,espaço,pequeno
aracnofobia:aranha,medo,teia,pavor,patas
acrofobia:altura,medo,prédio,vertigem,alto
vertigem:tontura,altura,labirintite,girar,desequilíbrio
labirintite:tontura,ouvido,girar,equilíbrio,enjoo
amnésia:memória,esquecer,perder,lembrar,pancada
Alzheimer:memória,esquecer,idoso,doença,lembrar
déjà vu:já visto,sensação,antes,francês,Matrix
alucinação:ver,irreal,droga,miragem,imaginar
miragem:deserto,ilusão,água,calor,oásis
oásis:deserto,água,banda,palmeira,miragem
ilusão de ótica:olho,imagem,enganar,ver,parece
hipnose:relógio,dormir,pêndulo,olhos,olhar fixo
meditação:silêncio,respirar,mente,relaxar,sentado
nirvana:budismo,Kurt Cobain,iluminação,banda,paz
reencarnação:vida passada,morrer,voltar,espírito,alma
milagre:santo,impossível,Deus,Jesus,acontecer
profecia:prever,futuro,profeta,fim do mundo,Nostradamus
apocalipse:fim do mundo,Bíblia,zumbi,cavaleiros,quatro
paraíso:céu,Adão,anjos,inferno,perfeito
purgatório:céu,inferno,pecado,alma,meio
batismo:água,igreja,padrinho,bebê,cabeça
jejum:comer,sem,exame de sangue,religião,intermitente
peregrinação:caminhar,religião,Aparecida,Santiago,fé
romaria:Aparecida,fé,caminhar,santo,Renato Teixeira
promessa:cumprir,prometer,santo,político,dívida
sacrifício:oferecer,abrir mão,deuses,esforço,animal
tentação:resistir,desejo,maçã,pecado,dieta
superação:vencer,dificuldade,obstáculo,limite,história
resiliência:suportar,adaptar,superar,dificuldade,material
perseverança:desistir,continuar,persistir,insistir,tentar
procrastinação:adiar,depois,amanhã,enrolar,tarefa
prioridade:importante,primeiro,urgente,fila,ordem
urgência:rápido,agora,emergência,hospital,pressa
pontualidade:hora,atraso,britânica,chegar,relógio
improviso:planejar,na hora,jazz,sem ensaio,criar
planejamento:plano,organizar,futuro,metas,estratégia
estratégia:plano,xadrez,guerra,vencer,tática
criatividade:ideias,inventar,imaginação,artista,novo
inspiração:ideia,artista,respirar,musa,criar
imaginação:mente,criar,criança,fantasia,inventar
curiosidade:gato,saber,matar,perguntar,descobrir
genialidade:Einstein,inteligente,gênio,brilhante,QI
talento:dom,nascer,habilidade,show,artista
vocação:carreira,profissão,chamado,nascer para,dom
sabotagem:prejudicar,estragar,plano,inimigo,autossabotagem
rascunho:primeira versão,papel,texto,passar a limpo,borrão
esboço:desenho,rascunho,lápis,inicial,ideia
protótipo:modelo,primeiro,teste,produto,inventar
inflação:preço,subir,dinheiro,economia,IPCA
recessão:economia,crise,PIB,queda,desemprego
desemprego:trabalho,vaga,sem,crise,demitido
juros:banco,Selic,porcentagem,cartão,empréstimo
taxa Selic:juros,Banco Central,economia,Copom,subir
bolsa de valores:ações,investir,B3,economia,touro
ações da empresa:bolsa,comprar,investir,vender,lucro
dividendos:ações,lucro,empresa,investidor,distribuir
renda fixa:investir,banco,CDB,Tesouro,juros
criptomoeda:bitcoin,digital,blockchain,investir,carteira
pirâmide financeira:golpe,dinheiro,esquema,recrutar,base
lavagem de dinheiro:crime,sujo,legal,empresa de fachada,esconder
sonegação:imposto,crime,Receita,pagar,esconder
Imposto de Renda:Leão,Receita,declarar,abril,restituição
restituição:imposto,receber,devolver,Receita,lote
orçamento:gasto,preço,dinheiro,planejar,obra
déficit:gastar,negativo,contas,superávit,falta
subsídio:governo,ajuda,dinheiro,pagar,setor
privatização:vender,governo,estatal,empresa,público
estatal:governo,empresa,Petrobras,Correios,pública
licitação:governo,concorrência,compra,edital,empresa
edital:concurso,regras,publicar,inscrição,licitação
concurso público:prova,estabilidade,vaga,estudar,edital
estabilidade:concurso,equilíbrio,emprego,seguro,firme
monopólio:única,empresa,mercado,concorrência,jogo
concorrência:mercado,empresas,disputar,rival,preço
oferta e demanda:preço,mercado,procura,economia,produto
exportação:país,vender,fora,navio,importação
importação:país,comprar,fora,taxa,exportação
sócio:empresa,parceiro,dividir,negócio,clube
startup:empresa,inovação,unicórnio,investidor,tecnologia
investidor-anjo:negócio,dinheiro,apostar,empresa,asas
franquia:loja,marca,McDonald's,rede,filme
patente:invenção,registro,direito,militar,exclusivo
direitos autorais:músicas,obra,copiar,autor,ECAD
plágio:copiar,trabalho,autor,roubar,texto
pirataria:cópia,falso,ilegal,DVD,navio
marketing:propaganda,vender,marca,publicidade,digital
slogan:frase,marca,propaganda,empresa,curta
logotipo:marca,símbolo,desenho,empresa,imagem
público-alvo:cliente,mira,propaganda,vender,marketing
fidelização:cliente,cartão,voltar,marca,programa
networking:contatos,conhecer,profissional,LinkedIn,evento
LinkedIn:rede social,emprego,profissional,currículo,vaga
feedback:retorno,avaliação,chefe,crítica,sanduíche
brainstorm:ideias,reunião,grupo,tempestade,criar
deadline:prazo,entregar,data,trabalho,limite
burnout:trabalho,cansaço,esgotamento,estresse,excesso
estresse:cansaço,trabalho,nervoso,tensão,pressão
assédio moral:trabalho,chefe,humilhar,abuso,processo
terceirizado:empresa,contratar,serviço,outra,funcionário
hierarquia:chefe,níveis,pirâmide,ordem,exército
meritocracia:mérito,esforço,merecer,sistema,justo
diversidade:diferente,variado,inclusão,misturado,cultura
inclusão:todos,diferentes,acessibilidade,exclusão,incluir
acessibilidade:rampa,deficiência,cadeira de rodas,inclusão,todos
sustentabilidade:meio ambiente,futuro,recursos,verde,reciclar
biodiversidade:espécies,natureza,variedade,Amazônia,vida
extinção:espécie,dinossauro,desaparecer,animal,ameaçado
evolução:Darwin,macaco,espécie,mudar,Pokémon
seleção natural:Darwin,forte,sobreviver,evolução,espécie
cadeia alimentar:predador,comer,presa,animais,topo
fotossíntese:planta,luz,sol,oxigênio,clorofila
clorofila:verde,planta,folha,fotossíntese,sol
metamorfose:borboleta,transformar,lagarta,ambulante,Raul Seixas
hibernação:urso,dormir,inverno,meses,frio
camuflagem:esconder,exército,camaleão,cor,ambiente
simbiose:relação,espécies,dois,benefício,juntos
parasita:hospedeiro,verme,lombriga,viver,sugar
bactéria:micróbio,doença,antibiótico,pequena,iogurte
vírus:doença,computador,gripe,infectar,Covid
antibiótico:bactéria,remédio,receita,infecção,dias
DNA:genética,hélice,teste,herança,sangue
genética:DNA,herdar,genes,pais,Mendel
clone:cópia,Dolly,igual,novela,idêntico
mutação:gene,X-Men,mudança,DNA,alteração
célula-tronco:embrião,corpo,tratamento,pesquisa,transformar
metabolismo:corpo,acelerado,energia,emagrecer,lento
colesterol:gordura,sangue,ovo,exame,bom e ruim
hormônio:corpo,glândula,adolescente,TPM,testosterona
adrenalina:susto,radical,coração,hormônio,emoção
testosterona:hormônio,homem,músculo,masculino,bomba
melatonina:sono,hormônio,dormir,noite,gotas
serotonina:felicidade,hormônio,cérebro,humor,prazer
dopamina:prazer,cérebro,recompensa,vício,celular
sinapse:neurônio,cérebro,conexão,elétrico,impulso
neurônio:cérebro,célula,pensar,queimar,sinapse
átomo:pequeno,partícula,núcleo,elétron,matéria
molécula:átomos,água,química,junção,H2O
elétron:átomo,negativo,próton,carga,girar
radiação:nuclear,raio X,Chernobyl,sol,celular
energia nuclear:usina,Angra,urânio,Chernobyl,bomba
bomba atômica:Hiroshima,cogumelo,guerra,nuclear,Oppenheimer
gravidade:maçã,Newton,cair,Terra,situação
inércia:parado,Newton,movimento,física,corpo
atrito:esfregar,superfície,força,briga,fricção
relatividade:Einstein,tempo,E=mc²,teoria,física
teoria do caos:borboleta,efeito,desordem,imprevisível,matemática
efeito borboleta:asas,caos,consequência,filme,furacão
buraco negro:espaço,luz,sugar,Interestelar,estrela
Big Bang:explosão,universo,origem,teoria,Sheldon
via láctea:galáxia,leite,estrelas,Terra,espaço
galáxia:estrelas,Via Láctea,espaço,universo,planetas
ano-luz:distância,espaço,velocidade,Buzz,estrela
constelação:estrelas,Cruzeiro do Sul,desenho,céu,Três Marias
Cruzeiro do Sul:estrelas,constelação,bandeira,céu,hemisfério
órbita:planeta,girar,volta,satélite,sol
satélite:espaço,girar,lua,sinal,Terra
equinócio:primavera,dia,noite,iguais,outono
solstício:verão,inverno,sol,dia,longo
latitude:mapa,longitude,linhas,coordenadas,Equador
altitude:altura,mar,Campos do Jordão,avião,montanha
placa tectônica:terremoto,mover,continente,terra,Pangeia
Pangeia:continente,único,separar,antigo,terra
erosão:solo,chuva,vento,desgaste,terra
fóssil:dinossauro,pedra,antigo,osso,arqueólogo
estalactite:caverna,teto,pingar,pedra,ponta
iceberg:gelo,Titanic,ponta,mar,submerso
geleira:gelo,derreter,montanha,frio,branca
evaporação:água,vapor,calor,gasoso,secar
velocidade da luz:rápido,física,trezentos mil,Einstein,espaço
temperatura ambiente:grau,normal,quarto,vinte e cinco,vinho
ponto de ebulição:ferver,cem,água,graus,calor
oxidação:ferrugem,ferro,maçã,química,oxigênio
ferrugem:ferro,laranja,velho,tétano,oxidar
combustão:queimar,fogo,oxigênio,motor,espontânea
decibel:som,barulho,medir,volume,alto
frequência:rádio,onda,vezes,hertz,sempre
porcentagem:cem,desconto,símbolo,parte,matemática
probabilidade:chance,dado,estatística,moeda,matemática
estatística:números,dados,gráfico,média,IBGE
média:soma,dividir,nota,café com leite,estatística
raiz quadrada:matemática,número,nove,três,planta
teorema de Pitágoras:triângulo,hipotenusa,catetos,quadrado,matemática
hipotenusa:triângulo,Pitágoras,catetos,lado,maior
número pi:três vírgula catorze,círculo,infinito,matemática,grego
fração:dividir,parte,meio,denominador,pizza
equação:x,matemática,igual,Bhaskara,resolver
Bhaskara:fórmula,delta,equação,matemática,raiz
algoritmo:computador,sequência,Instagram,programação,passos
número primo:dividir,sete,parente,matemática,ele mesmo
número romano:X,V,letras,século,Roma
simetria:igual,lados,espelho,metade,eixo
perspectiva:ponto de vista,desenho,profundidade,fuga,visão
geometria:formas,matemática,triângulo,ângulo,círculo
metáfora:comparação,figura de linguagem,sentido,como,literatura
eufemismo:suavizar,palavra,morrer,amenizar,figura
hipérbole:exagero,figura de linguagem,mil vezes,morrer de rir,aumentar
pleonasmo:subir pra cima,repetir,redundância,figura,sair pra fora
onomatopeia:som,palavra,quadrinhos,bum,tic-tac
antítese:oposto,contrário,figura,ideias,tese
sinônimo:igual,palavra,significado,antônimo,mesmo
antônimo:oposto,contrário,palavra,sinônimo,significado
palíndromo:trás pra frente,palavra,arara,ler,igual
anagrama:letras,trocar,palavra,embaralhar,amor e Roma
neologismo:palavra,nova,inventar,criar,língua
vírgula:pausa,pontuação,texto,respirar,ponto
crase:acento,a,grave,preposição,contrário
hífen:tracinho,palavras,guarda-chuva,acordo,separar
trema:pinguim,dois pontinhos,linguiça,acordo,u
parágrafo:texto,espaço,começo,redação,linha
ponto e vírgula:pontuação,pausa,texto,programação,duas
entrelinhas:ler,texto,implícito,espaço,meio
sujeito oculto:frase,verbo,gramática,escondido,predicado
verbo:ação,conjugar,palavra,gramática,sujeito
soneto:poema,catorze,versos,Camões,Shakespeare
fábula:animais,moral,história,Monteiro Lobato,cigarra
crônica:jornal,texto,cotidiano,doença,Verissimo
biografia:vida,livro,pessoa,história,famoso
autobiografia:vida,própria,livro,escrever,história
best-seller:livro,mais vendido,sucesso,lista,autor
prefácio:livro,começo,introdução,antes,autor
epílogo:fim,livro,prólogo,final,última
pseudônimo:nome,falso,autor,artista,escritor
manuscrito:mão,escrever,antigo,letra,texto
pergaminho:papel,antigo,enrolado,pele,tesouro
hieróglifo:Egito,desenho,escrita,antigo,pirâmide
alfabeto:letras,vinte e seis,ABC,escola,ordem
braile:cego,pontos,dedos,ler,relevo
Libras:mãos,surdo,sinais,língua,intérprete
código Morse:pontos,traços,telégrafo,SOS,sinal
criptografia:segredo,código,mensagem,WhatsApp,chave
idioma:língua,falar,inglês,país,Duolingo
tradução:idioma,inglês,Google,outra língua,legenda
sotaque carioca:Rio,chiado,s,falar,biscoito
eloquência:falar bem,discurso,orador,palavras,convencer
discurso:falar,público,político,microfone,palanque
monólogo:um,falar,sozinho,teatro,ator
diálogo:conversa,dois,falar,travessão,pessoas
retórica:pergunta,falar,persuadir,discurso,arte
rumor:boato,fofoca,espalhar,ouvir,dizem
lenda urbana:história,loira do banheiro,mito,contar,assustador
mito:Grécia,lenda,história,verdade,falso
folclore:saci,lendas,agosto,cultura,popular
símbolo:representar,sinal,imagem,significado,logo
surrealismo:Dalí,relógio,sonho,arte,movimento
cubismo:Picasso,formas,geométrico,arte,quadro
impressionismo:Monet,pintura,luz,arte,França
barroco:Aleijadinho,ouro,igreja,Minas,arte
modernismo:1922,Tarsila,semana,arte,movimento
Semana de Arte Moderna:1922,São Paulo,Tarsila,Theatro Municipal,Mário de Andrade
Abaporu:Tarsila,pé,quadro,grande,amarelo
arte abstrata:formas,entender,quadro,rabisco,sem figura
natureza-morta:frutas,quadro,pintura,vaso,mesa
autorretrato:pintura,si mesmo,Frida,selfie,quadro
grafite:muro,spray,rua,lápis,arte
pichação:muro,spray,vandalismo,rua,ilegal
vandalismo:destruir,quebrar,público,pichar,crime
mosaico:pedacinhos,cores,azulejo,montar,arte
aquarela:tinta,água,pintura,Toquinho,papel
origami:dobrar,papel,Japão,tsuru,arte
vitral:igreja,vidro,colorido,luz,janela
escultura:estátua,mármore,argila,artista,três dimensões
caricatura:desenho,exagerado,rosto,nariz,engraçado
coreografia:dança,passos,ensaiar,música,movimento
partitura:música,notas,ler,papel,clave
refrão:música,repetir,letra,cantar,parte
melodia:música,notas,som,harmonia,canção
afinação:instrumento,cantar,nota,tom,violão
sinfonia:orquestra,Beethoven,música,clássica,maestro
trilha sonora:filme,música,novela,fundo,cena
efeitos especiais:filme,computador,explosão,Marvel,tela verde
tela verde:efeito,fundo,cinema,chroma key,filme
plano-sequência:cena,sem corte,filme,câmera,contínuo
flashback:passado,filme,lembrar,cena,voltar
protagonista:principal,filme,personagem,novela,herói
antagonista:vilão,contra,personagem,protagonista,rival
vilão:mau,herói,novela,Nazaré,matar
coadjuvante:ator,secundário,principal,filme,Oscar
clímax:auge,história,ponto alto,filme,emoção
suspense:final,filme,tensão,mistério,medo
comédia romântica:filme,casal,rir,beijo,final feliz
final feliz:viveram para sempre,filme,princesa,história,casal
tragédia grega:Édipo,teatro,morte,final,drama
documentário:filme,real,natureza,informar,verdade
Easter egg:escondido,filme,ovo,referência,jogo
remake:filme,refazer,versão,novela,antigo
sequência de filme:parte dois,continuação,segundo,cinema,franquia
pagar o pato:culpa,outro,ave,injusto,responsabilidade
engolir sapo:calar,aguentar,animal,garganta,chefe
quebrar o galho:ajudar,árvore,favor,resolver,improvisar
segurar vela:casal,sobrar,terceiro,sozinho,acompanhar
dar com a língua nos dentes:segredo,contar,falar,boca,revelar
colocar a mão no fogo:confiar,queimar,garantir,pessoa,certeza
ficar a ver navios:esperar,nada,mar,decepção,porto
chorar pelo leite derramado:arrepender,passado,adiantar,vaca,inútil
tempestade em copo d'água:exagero,problema,pequeno,chuva,drama
cutucar a onça com vara curta:provocar,perigo,risco,animal,mexer
descascar o abacaxi:problema,resolver,fruta,difícil,faca
enfiar o pé na lama:sujar,erro,chuva,afundar,exagerar
matar dois coelhos com uma cajadada:resolver,duas coisas,vez,animal,golpe
água mole em pedra dura:tanto bate,fura,insistir,ditado,persistência
quem não tem cão caça com gato:improvisar,ditado,substituir,animal,alternativa
cão que ladra não morde:ameaça,cachorro,ditado,latir,medo
Deus ajuda quem cedo madruga:acordar,ditado,manhã,trabalho,tarde
de grão em grão:galinha,papo,encher,pouco,poupar
pimenta nos olhos dos outros:refresco,ditado,arder,sofrimento,alheio
a grama do vizinho é mais verde:inveja,comparar,jardim,outro,melhor
cavalo dado não se olha os dentes:presente,reclamar,ditado,ganhar,animal
em casa de ferreiro:espeto,pau,ditado,profissão,contrário
filho de peixe:peixinho,é,pai,igual,herdar
macaco velho:experiente,cumbuca,esperto,mão,animal
mais vale um pássaro na mão:dois,voando,ditado,garantido,seguro
quem com ferro fere:será ferido,ditado,karma,vingança,volta
apressado come cru:pressa,ditado,esperar,quente,rápido
santo de casa não faz milagre:ditado,família,valorizar,igreja,próximo
gato escaldado:água fria,medo,ditado,experiência,queimado
saco vazio não para em pé:fome,comer,ditado,avó,fraco
roupa suja se lava em casa:briga,família,ditado,público,privado
a pressa é inimiga da perfeição:rápido,ditado,calma,errar,devagar
o barato sai caro:economizar,preço,ditado,qualidade,prejuízo
mentira tem perna curta:descobrir,ditado,verdade,Pinóquio,anda
olho por olho:dente,vingança,Hamurabi,igual,ditado
farinha do mesmo saco:iguais,pessoas,ruins,trigo,parecidos
farinha pouca:meu pirão,primeiro,ditado,egoísta,dividir
fazer vista grossa:fingir,ver,ignorar,olhos,deixar passar
fazer das tripas coração:esforço,máximo,órgão,sacrifício,conseguir
estar com a faca e o queijo na mão:poder,oportunidade,cortar,pronto,ditado
estar com a pulga atrás da orelha:desconfiar,inseto,suspeita,coçar,cachorro
estar com a corda no pescoço:dívida,apertado,forca,problema,desespero
estar com dor de cotovelo:ciúme,inveja,braço,ex,sofrer
estar com a cabeça nas nuvens:distraído,sonhar,céu,lua,atenção
estar no mundo da lua:distraído,espaço,Luccas,atenção,astronauta
bater na mesma tecla:repetir,insistir,piano,assunto,sempre
bater as botas:morrer,falecer,sapato,morte,fim
vestir o paletó de madeira:morrer,caixão,terno,morte,enterro
abotoar o paletó:morrer,terno,botão,morte,roupa
comer capim pela raiz:morrer,enterrado,grama,morte,boi
ir pro beleléu:morrer,acabar,perder,sumir,longe
lavar as mãos:Pilatos,responsabilidade,água,sabão,sujas
pôr as cartas na mesa:revelar,verdade,baralho,sinceridade,jogo
virar a casaca:trocar,time,lado,roupa,torcer
virar o jogo:ganhar,mudar,perder,placar,reverter
vender o peixe:convencer,propaganda,feira,falar,defender
trocar seis por meia dúzia:mesma coisa,igual,número,mudar,nada
tirar o cavalinho da chuva:desistir,esperar,animal,molhar,esperança
tirar leite de pedra:difícil,impossível,vaca,pouco,milagre
tirar de letra:fácil,conseguir,alfabeto,simples,facilidade
subir pelas paredes:nervoso,lagartixa,Homem-Aranha,ansioso,desejo
soltar os cachorros:brigar,gritar,raiva,bravo,xingar
soltar a franga:dançar,extravasar,festa,galinha,animado
sem pé nem cabeça:sentido,confuso,corpo,história,absurdo
rodar a baiana:brigar,escândalo,saia,barraco,brava
queimar o filme:reputação,imagem,vergonha,câmera,mal
pisar na bola:erro,falhar,futebol,decepcionar,pé
pisar em ovos:cuidado,delicado,galinha,quebrar,falar
pôr lenha na fogueira:provocar,briga,fogo,piorar,madeira
pôr o carro na frente dos bois:pressa,ordem,antes,inverter,adiantar
pôr a mão na massa:trabalhar,começar,pão,fazer,ação
pendurar as chuteiras:aposentar,futebol,parar,jogador,carreira
pagar mico:vergonha,passar,macaco,público,ridículo
onde Judas perdeu as botas:longe,distante,lugar,apóstolo,fim do mundo
nadar contra a corrente:difícil,oposto,maioria,rio,peixe
morrer na praia:quase,nadar,final,perder,esforço
meter os pés pelas mãos:confusão,atrapalhar,errar,trocar,precipitar
meter o bedelho:intrometer,opinião,chamado,nariz,assunto
maria vai com as outras:influenciável,opinião,seguir,nome,grupo
levar um bolo:encontro,esperar,aparecer,combinado,festa
levar um fora:rejeição,não,namoro,paquera,terminar
levar gato por lebre:enganado,comprar,coelho,golpe,falso
lágrimas de crocodilo:fingir,falso,chorar,animal,tristeza
jogar verde:colher maduro,descobrir,indireta,perguntar,cor
jogar conversa fora:papo,falar,bobagem,bar,tempo
jogar a toalha:desistir,boxe,banho,perder,luta
ir catar coquinho:mandar embora,praia,chato,irritar,palmeira
gastar saliva:falar,à toa,boca,convencer,cuspe
fazer um barraco:briga,gritar,público,escândalo,armar
falar pelos cotovelos:muito,tagarela,braço,conversar,parar
falar abobrinha:besteira,legume,bobagem,verde,sem sentido
entrar pelo cano:dar errado,mal,esgoto,Mario,encanador
entrar numa fria:problema,encrenca,filme,gelo,situação
encher linguiça:enrolar,texto,prova,porco,tempo
dormir no ponto:perder,oportunidade,ônibus,distraído,táxi
dormir com as galinhas:cedo,noite,poleiro,cama,animal
dar um tempo:casal,relógio,pausa,namoro,separar
dar nó em pingo d'água:esperto,difícil,habilidoso,impossível,amarrar
dar murro em ponta de faca:insistir,machucar,inútil,soco,difícil
dar mole:paquerar,facilitar,bobear,descuidar,interesse
dar a volta por cima:superar,recuperar,samba,vencer,levantar
dar a mão à palmatória:admitir,erro,reconhecer,escola,castigo
da boca pra fora:falar,sério,sentir,verdade,dizer
custar os olhos da cara:caro,preço,dinheiro,rosto,muito
com o pé atrás:desconfiado,passo,cauteloso,confiar,frente
comprar briga:confusão,discussão,entrar,loja,defender
colocar os pingos nos is:esclarecer,letra,explicar,resolver,detalhes
chover no molhado:repetir,óbvio,água,redundante,inútil
chegar de mãos abanando:nada,visita,presente,vazio,levar
cheio de dedos:cuidado,receio,falar,mão,delicado
carregar o piano:trabalho pesado,esforço,instrumento,equipe,costas
cair a ficha:entender,perceber,orelhão,demorar,telefone
cair do cavalo:surpresa,decepção,montar,errar,chão
cair na real:realidade,acordar,perceber,ilusão,verdade
cair a máscara:revelar,falso,verdade,rosto,descobrir
cabeça de vento:distraído,esquecer,avoado,ar,memória
cabeça dura:teimoso,insistir,opinião,crânio,mudar
cara de pau:sem-vergonha,madeira,óleo de peroba,descarado,rosto
cara de paisagem:fingir,disfarçar,expressão,entender,nada
coração mole:bondoso,chorar,emotivo,peito,sensível
mão de vaca:pão-duro,dinheiro,gastar,econômico,pata
mão furada:derrubar,goleiro,deixar cair,objeto,buraco
língua afiada:falar,crítica,resposta,faca,maldosa
nariz empinado:metido,arrogante,cima,rosto,orgulhoso
olho maior que a barriga:gula,comida,prato,exagero,fome
braço direito:ajudante,confiança,chefe,membro,principal
dedo podre:escolher,namorado,errado,azar,mão
pé-frio:azar,time,torcer,meia,perder
pé-quente:sorte,time,torcer,ganhar,meia
pé-rapado:pobre,dinheiro,sapato,lama,classe
pé de valsa:dançar,bailarino,música,salão,bem
pé de meia:economizar,guardar,dinheiro,poupança,futuro
barriga de aluguel:grávida,bebê,outra,útero,casal
boca livre:festa,grátis,comida,evento,penetra
boca suja:palavrão,falar,sabão,xingar,limpar
penetra:festa,convidado,entrar,sem convite,casamento
arroz de festa:evento,sempre,presente,aparecer,grão
figurinha carimbada:conhecido,sempre,álbum,presente,rara
bode expiatório:culpa,outro,animal,responsabilizar,injusto
ovelha negra:família,diferente,Rita Lee,rebelde,lã
elefante branco:obra,inútil,grande,estádio,cara
galinha dos ovos de ouro:lucro,fábula,dinheiro,valiosa,animal
gato de luz:energia,roubar,poste,ilegal,fio
vaca magra:crise,tempo,dinheiro,gorda,Egito
burro de carga:trabalho,explorado,animal,pesado,carregar
zebra no futebol:surpresa,favorito,inesperado,perder,azarão
amigo da onça:falso,traidor,animal,companheiro,prejudicar
abraço de urso:apertado,forte,braços,animal,traição
memória de elefante:lembrar,esquecer,animal,boa,cabeça
fome de leão:comer,muita,animal,rei,barriga
sangue de barata:calmo,reagir,inseto,raiva,frio
formigueiro humano:multidão,gente,lotado,inseto,25 de Março
hora da onça beber água:decisivo,momento,difícil,animal,verdade
conversa pra boi dormir:mentira,enrolar,desculpa,animal,história
papo de pescador:mentira,peixe,exagero,história,vara
história da carochinha:mentira,criança,conto,barata,inventada
conto do vigário:golpe,enganar,padre,mentira,cair
presente de grego:Troia,cavalo,ruim,ganhar,indesejado
calcanhar de Aquiles:ponto fraco,pé,grego,herói,vulnerável
caixa de Pandora:abrir,males,mitologia,mundo,curiosidade
toque de Midas:ouro,rei,transformar,mão,rico
complexo de Édipo:mãe,Freud,pai,filho,grego
síndrome de Estocolmo:sequestro,refém,gostar,Suécia,sequestrador
síndrome do impostor:fraude,capaz,trabalho,achar,merecer
síndrome de Peter Pan:crescer,adulto,criança,Terra do Nunca,imaturo
narcisismo:espelho,si mesmo,vaidade,lago,ego
psicopata:assassino,frio,empatia,mentiroso,manipulador
assassino em série:matar,vítimas,Dexter,padrão,vários
crime perfeito:rastro,matar,descobrir,pistas,impossível
impressão digital:dedo,crime,identificar,tinta,única
detector de mentiras:polígrafo,verdade,máquina,interrogatório,fios
interrogatório:polícia,perguntas,suspeito,sala,luz
retrato falado:desenho,polícia,suspeito,rosto,testemunha
cena do crime:polícia,fita amarela,corpo,CSI,pistas
mordomo:culpado,servir,mansão,Alfred,casa
queima de arquivo:matar,testemunha,crime,silêncio,papel
bala perdida:tiro,acertar,sem querer,Rio,vítima
toque de recolher:horário,rua,casa,proibido,noite
estado de sítio:guerra,governo,emergência,direitos,lei
golpe de Estado:governo,militar,derrubar,poder,tanque
cessar-fogo:guerra,parar,trégua,armas,paz
trégua:pausa,guerra,paz,parar,briga
tratado de paz:guerra,assinar,fim,países,acordo
crime de guerra:Haia,soldado,civis,tribunal,matar
campo minado:bomba,explodir,Windows,pisar,jogo
trincheira:guerra,soldado,buraco,Primeira,proteger
torre de Babel:línguas,Bíblia,altura,confusão,céu
dilúvio:Noé,chuva,arca,água,quarenta
terra prometida:Moisés,Bíblia,Israel,deserto,povo
dez mandamentos:Moisés,Bíblia,pedra,não matarás,Deus
Santo Graal:cálice,Jesus,Indiana Jones,procurar,última ceia
última ceia:Jesus,apóstolos,Da Vinci,mesa,Judas
Judas:trair,Jesus,moedas,malhar,apóstolo
rei Salomão:sábio,bebê,Bíblia,cortar,templo
Davi e Golias:gigante,pedra,funda,Bíblia,pequeno
Sansão e Dalila:cabelo,força,cortar,Bíblia,forte
efeito dominó:peças,cair,consequência,sequência,derrubar
efeito manada:grupo,seguir,todos,animais,multidão
bola de neve:crescer,dívida,rolar,problema,inverno
ponta do iceberg:pequena parte,gelo,Titanic,começo,submerso
luz no fim do túnel:esperança,saída,solução,morte,escuro
divisor de águas:marco,mudança,antes e depois,momento,rio
gota d'água:limite,última,Chico Buarque,copo,transbordar
beco sem saída:problema,rua,solução,preso,fechado
círculo vicioso:repetir,ciclo,sair,ruim,roda
faca de dois gumes:cortar,lados,vantagem,perigo,lâmina
tiro no pé:prejudicar,próprio,arma,erro,contra
tiro pela culatra:contrário,plano,arma,errado,sair
advogado do diabo:contra,argumentar,filme,Keanu Reeves,discordar
santo do pau oco:falso,fingir,ouro,igreja,madeira
lobo em pele de cordeiro:disfarce,falso,mau,ovelha,enganar
água com açúcar:romance,acalmar,filme,bobo,copo
balde de água fria:decepção,animação,cortar,desafio,gelo
banho de loja:roupa,transformação,comprar,visual,shopping
chá de cadeira:esperar,sentado,demora,atraso,recepção
chá de sumiço:desaparecer,sumir,bebida,ninguém,encontrar
café com leite:brincadeira,não vale,café,bebida,pequeno
marmelada:doce,jogo comprado,fruta,armação,resultado
maracutaia:armação,trapaça,política,ilegal,esquema
mutreta:trapaça,enganar,armação,golpe,ilícito
trambique:golpe,enganar,trapaça,desonesto,malandro
malandragem:esperto,Rio,Cássia Eller,ginga,enganar
picuinha:implicar,briga,pequena,provocar,birra
fuzuê:confusão,bagunça,barulho,festa,novela
muvuca:gente,multidão,aglomeração,confusão,cheio
perrengue:dificuldade,aperto,chique,situação,passar
xodó:querido,carinho,Dominguinhos,preferido,amor
chamego:carinho,abraço,forró,agarrado,dengo
dengo:carinho,manha,mimo,Bahia,baiano
borogodó:charme,algo mais,encanto,especial,atração
ziriguidum:samba,telecoteco,carnaval,ginga,ritmo
balacobaco:ótimo,festa,animada,samba,do
quiproquó:confusão,engano,latim,briga,mal-entendido
mal-entendido:confusão,interpretar,errado,comunicação,explicar
nhenhenhém:reclamar,falar,resmungo,chato,repetir
lero-lero:conversa,enrolação,Cássia Eller,fiado,blá-blá-blá
blá-blá-blá:falar,conversa,repetir,etc,chato
mequetrefe:qualidade,ruim,insignificante,sujeito,barato
xexelento:feio,velho,ruim,nojento,desagradável
cafona:brega,moda,feio,gosto,roupa
brega:cafona,Reginaldo Rossi,romântico,Pará,mau gosto
chique:elegante,rico,luxo,fino,bem
pindaíba:dinheiro,sem,pobre,duro,falta
mufunfa:dinheiro,grana,gíria,nota,bufunfa
piripaque:Chaves,desmaio,treco,passar mal,ataque
chilique:escândalo,nervoso,gritar,drama,ataque
faniquito:nervoso,chilique,ataque,histeria,dar
siricutico:agitação,vontade,nervoso,inquieto,dar
cafundó:longe,distante,Judas,interior,lugar
tabefe:tapa,mão,bater,rosto,bofetada
safanão:empurrão,puxão,bater,mão,tapa
esculhambação:bagunça,bronca,desordem,zona,humilhar
patavina:nada,entender,coisa nenhuma,entendi,bulhufas
supimpa:ótimo,legal,antigo,bacana,excelente
estrambólico:esquisito,estranho,extravagante,diferente,exagerado
paralelepípedo:pedra,rua,geometria,seis faces,palavra difícil
otorrinolaringologista:ouvido,nariz,garganta,médico,comprido
pneumoultramicroscopicossilicovulcanoconiótico:maior palavra,dicionário,vulcão,pulmão,doença
inconstitucionalissimamente:palavra,comprida,lei,maior,advérbio
estoicismo:filosofia,firmeza,controle,aceitar,calma
filosofia:Sócrates,pensar,Platão,sabedoria,matéria
mito da caverna:filósofo,sombras,filosofia,luz,prisioneiros
penso logo existo:filósofo,frase,filosofia,cérebro,ser
livre-arbítrio:escolha,Deus,decidir,liberdade,destino
carpe diem:aproveitar,dia,latim,viver,agora
status quo:latim,atual,estado,manter,situação
persona non grata:latim,indesejada,pessoa,país,bem-vinda
alter ego:outro eu,Batman,identidade,personalidade,latim
habitat:lugar,animal,natural,viver,ambiente
método científico:hipótese,experimento,ciência,testar,Galileu
hipótese:teste,ciência,suposição,teoria,talvez
empirismo:experiência,filosofia,prática,conhecimento,observar
ceticismo:duvidar,acreditar,prova,ateu,filosofia
dogma:igreja,verdade,questionar,crença,religião
heresia:igreja,Inquisição,contra,religião,fogueira
blasfêmia:Deus,ofender,religião,pecado,palavras
ateu:Deus,acreditar,religião,não,crer
agnóstico:Deus,dúvida,saber,religião,ateu
sincretismo:religiões,mistura,santos,orixás,Bahia
ecumenismo:religiões,união,igrejas,diálogo,cristãos
canonização:santo,papa,igreja,milagre,virar
exorcismo:demônio,padre,possuído,filme,cabeça girando
estigma:marca,preconceito,Cristo,social,mancha
ostracismo:esquecido,exílio,Grécia,isolado,famoso
exílio:país,expulso,fora,ditadura,canção
êxodo rural:campo,cidade,mudança,migração,Moisés
diáspora:povo,dispersão,judeus,africana,espalhar
genocídio:povo,extermínio,matar,crime,massa
holocausto:judeus,nazismo,campo de concentração,Alemanha,guerra
apartheid:África do Sul,Mandela,separação,racial,regime
segregação:separar,raça,grupo,apartheid,excluir
xenofobia:estrangeiro,ódio,preconceito,país,imigrante
feminismo:mulheres,direitos,igualdade,movimento,Maria da Penha
machismo:homem,mulher,superior,preconceito,sociedade
patriarcado:homem,pai,poder,sociedade,família
sufrágio:voto,direito,mulheres,universal,eleição
lugar de fala:opinião,vivência,Djamila,autoridade,debate
representatividade:ver,grupo,minoria,importa,identificar
protagonismo:principal,papel,assumir,liderar,destaque
populismo:povo,político,líder,carisma,Vargas
demagogia:político,promessa,povo,enganar,discurso
oligarquia:poucos,poder,governo,grupo,elite
elite:ricos,classe,tropa,alta,poder
burguesia:Cazuza,rico,classe,Marx,proletário
proletariado:trabalhador,Marx,classe,burguesia,operário
mais-valia:Marx,lucro,trabalho,patrão,exploração
luta de classes:Marx,rico,trabalhador,burguesia,conflito
sociedade de consumo:comprar,capitalismo,produtos,propaganda,excesso
obsolescência programada:durar,produto,quebrar,trocar,celular
economia circular:reciclar,reutilizar,lixo,sustentável,ciclo
pegada de carbono:CO2,emissão,ambiente,medir,avião
crédito de carbono:CO2,compensar,empresa,vender,ambiente
camada de ozônio:buraco,sol,ultravioleta,proteger,CFC
chuva ácida:poluição,estátua,céu,corrosão,enxofre
desertificação:solo,seco,areia,virar,clima
assoreamento:rio,areia,fundo,sedimento,raso
aquífero:água,subterrânea,Guarani,reserva,solo
lençol freático:água,subterrânea,poço,solo,cama
transposição:rio,São Francisco,obra,desviar,água
hidrelétrica:água,Itaipu,energia,usina,barragem
barragem:água,romper,Brumadinho,represa,conter
matriz energética:fontes,país,renovável,elétrica,petróleo
pré-sal:petróleo,Petrobras,profundo,mar,camada
nanotecnologia:pequeno,minúsculo,ciência,escala,átomos
computação quântica:qubit,rápido,física,computador,futuro
matéria escura:universo,invisível,espaço,galáxia,energia
multiverso:universos,paralelos,Marvel,Doutor Estranho,vários
quarta dimensão:tempo,espaço,três,física,além
viagem no tempo:máquina,voltar,passado,futuro,paradoxo
teletransporte:sumir,aparecer,lugar,instantâneo,Star Trek
telepatia:pensamento,mente,ler,comunicar,Professor Xavier
premonição:prever,futuro,sonho,filme,sentir
clarividência:ver,futuro,vidente,mente,sentido
projeção astral:corpo,sair,alma,dormir,espírito
aura:energia,cor,corpo,espiritual,volta
chakra:energia,corpo,sete,yoga,Naruto
feng shui:energia,casa,móveis,chinês,harmonia
yin-yang:preto e branco,equilíbrio,China,opostos,símbolo
vodu:boneco,agulha,Haiti,espetar,religião
alquimia:ouro,chumbo,transformar,elixir,química
pedra filosofal:Harry Potter,ouro,alquimia,imortal,elixir
elixir da juventude:velho,jovem,eterno,beber,fonte
imortalidade:morrer,viver,sempre,eterno,vampiro
longevidade:viver,muito,idade,anos,saúde
senilidade:velho,idade,esquecer,mente,avançada
puberdade:adolescente,corpo,mudança,voz,hormônio
menopausa:mulher,calor,cinquenta,menstruação,fim
maioridade:dezoito,adulto,idade,penal,legal
emancipação:menor,dezoito,pais,independência,legal
ninho vazio:filhos,sair,casa,pais,pássaro
crise de meia-idade:quarenta,carro esportivo,homem,envelhecer,moto
zona de conforto:sair,acomodado,mudança,coach,segurança
ponto de virada:mudança,momento,decisivo,história,antes
ponto cego:retrovisor,carro,ver,ângulo,moto
ponto final:frase,acabar,ônibus,texto,encerrar
prova de fogo:teste,difícil,queimar,desafio,superar
prova dos nove:conferir,conta,matemática,confirmar,verificar
golpe de mestre:genial,jogada,inteligente,plano,filme
golpe de sorte:acaso,ganhar,inesperado,destino,trevo
carta na manga:truque,mágico,surpresa,baralho,reserva
carta branca:liberdade,autorização,poder,decidir,permissão
lista negra:proibido,nomes,inimigos,banido,preto
mercado negro:ilegal,vender,contrabando,órgãos,clandestino
contrabando:ilegal,Paraguai,fronteira,cigarro,muamba
muamba:Paraguai,contrabando,sacoleiro,eletrônicos,trazer
caixa dois:político,dinheiro,campanha,ilegal,escondido
rachadinha:político,salário,gabinete,dividir,funcionários
foro privilegiado:político,julgamento,STF,autoridade,crime
imunidade parlamentar:deputado,processo,proteção,político,crime
medida provisória:presidente,lei,congresso,urgente,sessenta
veto:presidente,lei,não,proibir,barrar
quórum:mínimo,votação,presentes,reunião,número
lobista:político,interesse,empresa,influência,Brasília
sabatina:perguntas,senado,ministro,avaliar,aprovar
CPI:comissão,investigar,congresso,inquérito,depoimento
bancada:deputados,cozinha,jornal,grupo,pia
centrão:partidos,política,congresso,apoio,cargos
voto secreto:urna,eleição,ninguém,saber,cabine
voto nulo:eleição,branco,anular,candidato,protesto
boca de urna:eleição,pesquisa,santinho,proibido,votar
curral eleitoral:voto,controle,coronel,política,gado
coronelismo:nordeste,poder,terra,voto,cabresto
cangaço:Lampião,nordeste,Maria Bonita,sertão,bando
Lampião:cangaço,Maria Bonita,luz,sertão,chapéu
Canudos:Antônio Conselheiro,guerra,Bahia,sertão,Euclides
Quilombo dos Palmares:Zumbi,escravos,fuga,Alagoas,resistência
Inconfidência Mineira:Tiradentes,Ouro Preto,revolta,ouro,Portugal
capitanias hereditárias:Brasil,terra,dividir,Portugal,colônia
Tratado de Tordesilhas:Portugal,Espanha,linha,dividir,1494
quinto do ouro:imposto,Portugal,Minas,vinte por cento,colônia
República Velha:café com leite,1889,Vargas,oligarquia,início
Era Vargas:Getúlio,CLT,ditadura,1930,trabalhador
anos de chumbo:ditadura,Médici,repressão,tortura,militar
AI-5:ditadura,1968,ato,censura,militar
Diretas Já:voto,1984,eleição,presidente,amarelo
Plano Real:moeda,FHC,inflação,1994,Itamar
confisco da poupança:Collor,dinheiro,banco,1990,governo
efeito estufa:aquecimento,gases,planeta,calor,CO2
El Niño:clima,oceano,Pacífico,quente,chuva
sismógrafo:terremoto,medir,agulha,tremor,papel
barômetro:pressão,medir,atmosférica,tempo,ar
ampulheta:areia,tempo,vidro,virar,relógio
astrolábio:navegar,estrelas,antigo,medir,portugueses
ábaco:contar,bolinhas,China,calcular,antigo
caleidoscópio:cores,espelho,girar,tubo,formas
periscópio:submarino,ver,espelho,cima,água
metrônomo:música,ritmo,tempo,pêndulo,piano
diapasão:afinar,nota,lá,metal,música
catalisador:reação,carro,acelerar,química,escapamento
pasteurização:leite,calor,bactéria,Pasteur,processo
fermentação:pão,cerveja,vinho,levedura,crescer
destilação:álcool,cachaça,separar,vapor,alambique
osmose:água,membrana,célula,aprender,passar
fagocitose:célula,comer,bactéria,englobar,defesa
mitocôndria:célula,energia,respiração,biologia,usina
cromossomo:DNA,X e Y,quarenta e seis,genética,célula
gene recessivo:genética,dominante,olho azul,herdar,esconder
ornitorrinco:bico,ovo,mamífero,Perry,Austrália
fênix:cinzas,renascer,pássaro,fogo,Dumbledore
Pégaso:cavalo,asas,mitologia,voar,Grécia
Narciso:lago,espelho,flor,reflexo,mitologia
Ícaro:asas,sol,cera,cair,voar
oráculo:prever,Delfos,Matrix,futuro,consultar
ambrosia:deuses,doce,comida,Grécia,leite
canto da sereia:ilusão,Ulisses,atrair,perigo,mar
odisseia:Ulisses,viagem,longa,Homero,aventura
epopeia:poema,herói,Camões,longa,grandiosa
Os Lusíadas:Camões,Portugal,Vasco da Gama,poema,mar
fluxo de consciência:Clarice,pensamento,literatura,Lispector,mente
epifania:revelação,Clarice,entender,súbito,momento
catarse:emoção,alívio,teatro,liberar,Aristóteles
sublime:belo,elevado,grandioso,perfeito,arte
efêmero:passageiro,curto,durar,rápido,tempo
perene:durar,sempre,eterno,permanente,planta
prolixo:falar,muito,longo,resumir,palavras
conciso:curto,resumido,breve,texto,direto
ambíguo:dois sentidos,dúvida,claro,interpretação,duplo
redundante:repetir,desnecessário,óbvio,excesso,pleonasmo
subjetivo:opinião,pessoal,objetivo,interpretação,cada um
abstrato:concreto,tocar,arte,substantivo,ideia
implícito:explícito,dito,entrelinhas,claro,subentendido
hipotético:imaginar,se,suposição,real,exemplo
lei de Murphy:dar errado,pode,torrada,vai,azar
lei da selva:forte,sobreviver,animal,regras,Tarzan
lei do menor esforço:preguiça,fácil,trabalhar,mínimo,energia
lei do silêncio:barulho,vizinho,22 horas,som,noite
lei de Gérson:vantagem,cigarro,levar,jogador,propaganda
viés de confirmação:acreditar,opinião,buscar,informação,concordar
dissonância cognitiva:contradição,crença,desconforto,mente,atitude
bolha social:grupo,algoritmo,mesma opinião,redes,isolado
pós-verdade:fatos,emoção,fake news,crença,política
cultura do cancelamento:internet,boicote,famoso,rede social,erro
detox digital:celular,desligar,redes,limpeza,parar
deepfake:vídeo,falso,rosto,inteligência artificial,trocar
metaverso:virtual,computador,avatar,óculos,mundo
captcha:robô,semáforo,imagem,provar,site
engenharia social:golpe,enganar,senha,hacker,manipular
cavalo de pau:carro,girar,freio,derrapar,manobra
marcha fúnebre:enterro,música,Chopin,morto,triste
minuto de silêncio:homenagem,morte,estádio,parar,calar
obituário:morte,jornal,anúncio,falecer,nota
epitáfio:túmulo,Titãs,frase,morte,lápide
eutanásia:morte,assistida,paciente,sofrimento,médico
autópsia:corpo,morto,causa,médico legista,exame
necromancia:mortos,magia,invocar,falar,espírito
taxidermia:empalhar,animal,morto,museu,parede
filatelia:selos,colecionar,correio,carta,hobby
numismática:moedas,colecionar,antiga,notas,hobby
enologia:vinho,estudar,uva,taça,degustar
sommelier:vinho,taça,restaurante,provar,especialista
barista:café,cappuccino,Starbucks,máquina,desenho
despachante:documento,carro,Detran,burocracia,intermediário
leiloeiro:martelo,lance,vendido,quem dá mais,arrematar
taquígrafo:escrever,rápido,símbolos,tribunal,discurso
perito:crime,especialista,análise,laudo,CSI
lampejo:ideia,luz,repentino,rápido,brilho
marasmo:parado,tédio,monótono,nada,acontecer
burburinho:barulho,gente,conversa,vozes,baixo
alvoroço:agitação,confusão,barulho,bagunça,multidão
penumbra:luz,escuro,meia,sombra,pouca
crepúsculo:pôr do sol,vampiro,Bella,anoitecer,filme
alvorada:amanhecer,sol,Cartola,palácio,manhã
lusco-fusco:entardecer,luz,escuro,noite,hora
beira do abismo:cair,fundo,perigo,precipício,limite
encruzilhada:caminhos,escolher,estrada,cruzar,despacho
labuta:trabalho,duro,dia a dia,luta,esforço
façanha:feito,heroico,conquista,incrível,realizar
peripécia:aventura,acontecimento,história,imprevisto,confusão
artimanha:truque,esperteza,plano,astúcia,enganar
subterfúgio:desculpa,fugir,pretexto,evitar,escapar
ficar na pindura:dinheiro,sem,duro,dever,mês
dar um jeitinho:resolver,brasileiro,improvisar,regra,esperto
acabar em pizza:nada,político,punição,investigação,impune
pra inglês ver:aparência,fingir,fachada,fazer de conta,lei
fazer uma vaquinha:juntar,dinheiro,cada um,animal,colaborar
dar zebra:errado,imprevisto,animal,listras,futebol
ir para o brejo:vaca,dar errado,perder,fracassar,lama
a vaca foi pro brejo:perdido,deu errado,animal,fracasso,já era
dar uma de joão sem braço:fingir,desentendido,escapar,ajudar,preguiça
cheio de nove-horas:frescura,chato,exigente,relógio,manha
do tempo do onça:antigo,velho,ultrapassado,animal,época
onde o vento faz a curva:longe,distante,fim,ar,lugar
com a faca nos dentes:raça,determinado,garra,luta,lâmina
correr atrás do prejuízo:recuperar,compensar,dinheiro,perda,esforço
vestir a camisa:time,empresa,dedicar,roupa,comprometido
suar a camisa:esforço,trabalhar,time,molhada,dedicação
dar o sangue:esforço,máximo,time,veia,dedicar
chutar cachorro morto:covardia,criticar,vencido,animal,fraco
cachorro que caiu da mudança:perdido,confuso,caminhão,sem rumo,desorientado
mais feliz que pinto no lixo:contente,alegre,galinha,animado,sujeira
liso igual quiabo:escorregadio,esperto,escapar,baba,sem dinheiro
engolir a seco:aguentar,calar,garganta,água,ofensa
encher a bola:elogiar,exaltar,futebol,ar,pessoa
baixar a bola:calma,humilde,exibido,futebol,acalmar
baixar o santo:incorporar,terreiro,mudar,espírito,imagem
chamar o Hugo:vomitar,bêbado,privada,enjoo,passar mal
bater perna:passear,andar,rua,shopping,caminhar
bater boca:discutir,brigar,falar,gritar,vizinha
bater um papo:conversar,amigo,falar,prosa,café
botar pra quebrar:arrasar,animar,festa,destruir,intenso
botar o bloco na rua:começar,carnaval,agir,mostrar,sair
fazer cera:enrolar,tempo,jogador,vela,demorar
fazer corpo mole:preguiça,esforço,enrolar,trabalho,lento
fazer boca de siri:segredo,calar,guardar,animal,contar
fazer ouvidos de mercador:ignorar,escutar,fingir,orelha,vendedor
entrar de gaiato:navio,sem saber,enganado,música,entrar
entrar com o pé direito:sorte,começar bem,ano-novo,esquerdo,superstição
levantar com o pé esquerdo:mau humor,azar,cama,dia ruim,direito
amarrar o bode:cara feia,emburrado,animal,corda,mau humor
amarrar a cara:bravo,emburrado,sério,rosto,sorrir
arrancar os cabelos:desespero,nervoso,careca,cabeça,preocupado
arrastar a asa:paquerar,flertar,ave,interesse,conquistar
arregaçar as mangas:trabalhar,começar,camisa,esforço,braço
aos trancos e barrancos:dificuldade,devagar,tropeçando,conseguir,mal
às mil maravilhas:perfeito,ótimo,bem,número,excelente
trocar as bolas:confundir,errado,misturar,engano,futebol
tapar o sol com a peneira:esconder,fingir,problema,luz,inútil
tomar chá de sumiço:desaparecer,ninguém,procurar,bebida,evaporar
unha e carne:inseparáveis,amigos,dedo,próximos,juntos
farinha é pouca:meu pirão primeiro,egoísmo,comida,mandioca,dividir
rapadura é doce mas não é mole:difícil,fácil,cana,dura,vida
quem canta seus males espanta:música,tristeza,alegria,ditado,voz
quem não chora não mama:pedir,bebê,reclamar,conseguir,ditado
quem tem boca vai a Roma:perguntar,caminho,ditado,falar,chegar
quem casa quer casa:morar,noivos,ditado,sogra,matrimônio
quem vê cara não vê coração:aparência,julgar,ditado,rosto,sentimento
cada macaco no seu galho:lugar,intrometer,árvore,ditado,função
cobra que não anda não engole sapo:agir,esforço,ditado,animal,parado
devagar se vai ao longe:calma,pressa,ditado,tartaruga,chegar
um dia é da caça:outro do caçador,sorte,virar,ditado,perder
papagaio come milho:periquito leva a fama,culpa,ditado,ave,crédito
passarinho que come pedra:sabe,consequência,ditado,ave,arriscar
boi na linha:problema,telefone,trem,interferência,animal
boi de piranha:sacrificar,distração,rio,isca,animal
canto do cisne:último,despedida,final,ave,fim
gol de placa:bonito,Pelé,Maracanã,futebol,jogada
complexo de vira-lata:brasileiro,inferior,Nelson Rodrigues,estrangeiro,cachorro
homem cordial:Sérgio Buarque,brasileiro,educado,Raízes,emoção
antropofagia:canibal,Oswald,comer,modernismo,gente
tropicalismo:Caetano,Gil,movimento,1968,música
literatura de cordel:nordeste,corda,verso,xilogravura,folheto
xilogravura:madeira,cordel,carimbo,arte,nordeste
repente:viola,desafio,improviso,nordeste,verso
azulejo português:azul e branco,parede,igreja,cerâmica,decorado
Grande Sertão Veredas:Guimarães Rosa,Riobaldo,Diadorim,jagunço,livro
Vidas Secas:Graciliano,Baleia,Fabiano,retirante,livro
Capitães da Areia:Jorge Amado,meninos,Salvador,rua,livro
Memórias Póstumas de Brás Cubas:Machado,defunto,verme,livro,emplasto
O Cortiço:Aluísio,João Romão,moradia,naturalismo,livro
Macunaíma:preguiça,herói,Mário de Andrade,caráter,indígena
Morte e Vida Severina:João Cabral,retirante,Pernambuco,poema,sertão
Gabriela Cravo e Canela:Jorge Amado,Ilhéus,Nacib,telhado,livro
Guerra de Canudos:Conselheiro,sertão,Bahia,Euclides,arraial
Revolta da Vacina:Oswaldo Cruz,Rio,1904,obrigatória,varíola
Guerra do Paraguai:Solano López,Caxias,aliança,1870,batalha
Farroupilha:gaúcho,revolução,Bento Gonçalves,trapos,Rio Grande do Sul
Coluna Prestes:marcha,tenentes,comunista,cavaleiro da esperança,1925
ciclo da borracha:Amazônia,seringueira,Manaus,látex,riqueza
ciclo do café:fazenda,barão,exportar,São Paulo,imigrantes
engenho de açúcar:cana,senhor,moer,colônia,nordeste
corrida do ouro:Serra Pelada,garimpo,Minas,riqueza,buscar
Serra Pelada:garimpo,Pará,ouro,formigueiro,lama
garimpo:ouro,bateia,ilegal,rio,mercúrio
quilombola:comunidade,descendente,Palmares,terra,escravizados
sesmaria:terra,colônia,doação,Portugal,lote
voto de cabresto:coronel,obrigar,eleição,controle,cavalo
jabuti em cima da árvore:alguém colocou,político,lei,animal,subir
funcionário fantasma:gabinete,salário,trabalhar,assombração,emprego
orçamento secreto:emenda,deputado,dinheiro,congresso,escondido
nome sujo:dívida,SPC,crédito,pagar,limpar
custo Brasil:imposto,caro,empresa,burocracia,produzir
fuga de cérebros:cientista,exterior,sair,talento,país
`;
CARTAS.x = `
caralho:palavrão,pênis,espanto,cacete,porra
porra:palavrão,esperma,raiva,caralho,xingar
merda:cocô,palavrão,teatro,boa sorte,bosta
bosta:merda,cocô,palavrão,vaca,fezes
cacete:pau,palavrão,bater,caralho,armado
cu:ânus,bunda,buraco,palavrão,tomar
foda-se:palavrão,ligar,botão,importar,dane-se
foda:sexo,transar,difícil,palavrão,incrível
puta merda:palavrão,espanto,caramba,cocô,nossa
puta que pariu:palavrão,raiva,mandar,PQP,longe
vai tomar no cu:VTNC,mandar,palavrão,xingar,bunda
vai se foder:mandar,palavrão,xingar,VSF,raiva
cuzão:covarde,xingar,otário,bunda,palavrão
arrombado:xingar,porta,buraco,aberto,palavrão
otário:trouxa,xingar,enganado,bobo,idiota
babaca:idiota,xingar,otário,chato,homem
trouxa:otário,enganado,bobo,Harry Potter,roupa
bundão:covarde,medroso,grande,xingar,traseiro
cagão:medroso,covarde,cocô,medo,xingar
cagada:cocô,erro,sorte,merda,besteira
cagar:banheiro,cocô,privada,merda,necessidade
mijar:xixi,banheiro,urina,poste,bêbado
peidar:pum,cheiro,gás,barulho,bunda
diarreia:cocô,líquida,banheiro,barriga,correr
punheta:mão,masturbação,homem,bacalhau,sozinho
siririca:masturbação,dedo,mulher,sozinha,clitóris
masturbação:sozinho,prazer,mão,sexo,pornô
sexo:transar,cama,prazer,camisinha,fazer
transar:sexo,cama,pelados,fazer,casal
trepar:sexo,árvore,subir,transar,planta
rapidinha:sexo,tempo,pressa,transar,minutos
sexo oral:boca,chupar,língua,meia nove,prazer
boquete:boca,chupar,oral,pênis,joelhos
meia nove:número,posição,oral,sexo,69
sexo anal:bunda,atrás,lubrificante,cu,posição
suruba:grupo,sexo,muita gente,orgia,festa
ménage:três,sexo,casal,francês,convidar
swing:casal,troca,casa,sexo,festa
orgia:suruba,bacanal,sexo,grupo,festa
orgasmo:gozar,prazer,clímax,fingir,sexo
gozar:orgasmo,ejacular,prazer,sexo,rir
orgasmo fingido:gemer,mentira,atriz,prazer,cama
ejaculação precoce:rápido,gozar,homem,segundos,sexo
gemido:som,sexo,áudio,WhatsApp,prazer
gemidão do WhatsApp:áudio,pegadinha,alto,vergonha,som
preliminares:antes,sexo,esquentar,beijo,carícia
beijo de língua:boca,saliva,molhado,namorado,demorado
amasso:beijo,pegação,carro,papel,sarro
pegação:beijo,balada,amasso,festa,mão
mão boba:tocar,passar,namorado,escorregar,atrevida
chupão:pescoço,marca,roxo,boca,esconder
tesão:desejo,sexo,excitado,vontade,vaca
excitado:tesão,duro,sexo,animado,vontade
ereção:duro,pênis,homem,Viagra,manhã
barraca armada:ereção,calça,homem,duro,camping
pau duro:ereção,pênis,homem,excitado,madeira
broxar:pênis,falhar,mole,primeira vez,homem
Viagra:azul,comprimido,ereção,idoso,coração
pênis:homem,órgão,pinto,ereção,cueca
pinto:pênis,galinha,amarelo,homem,pequeno
rola:pênis,ave,pombo,rolar,pinto
piroca:pênis,pinto,palavrão,rola,homem
pica:pênis,mosquito,pau,palavrão,agulha
bilau:pênis,pinto,apelido,homem,cueca
saco escrotal:bolas,homem,testículos,pele,chute
testículos:saco,bolas,ovos,homem,dois
chute no saco:dor,homem,bolas,ajoelhar,briga
vagina:mulher,órgão,parto,ginecologista,buceta
buceta:vagina,palavrão,mulher,xoxota,perereca
xoxota:vagina,mulher,buceta,perereca,apelido
clitóris:mulher,prazer,encontrar,botão,vagina
ponto G:mulher,prazer,encontrar,letra,orgasmo
peitos:seios,sutiã,mulher,silicone,mamas
mamilo:peito,bico,polêmico,seio,rosa
silicone:peito,implante,cirurgia,mamas,bunda
nádegas:bunda,sentar,duas,traseiro,glúteo
bunda grande:rebolar,silicone,academia,calça,traseira
pelos pubianos:depilar,íntimo,virilha,cera,cabelo
pentelho:pelo,íntimo,chato,sabonete,virilha
virilha:depilar,perna,cera,íntima,cavada
nudes:foto,pelado,mandar,vazar,celular
manda nudes:foto,pelada,pedir,WhatsApp,carente
strip-tease:tirar roupa,dançar,sensual,música,cadeira
stripper:dançar,tirar roupa,despedida de solteiro,palco,poste
gogo boy:sunga,dançar,despedida de solteira,musculoso,óleo
pole dance:barra,dançar,girar,sensual,poste
motel:sexo,cama redonda,pernoite,espelho,teto
cama redonda:motel,girar,colchão,espelho,formato
espelho no teto:motel,cama,ver,reflexo,cima
pernoite:motel,manhã,preço,dormir,horas
quarto escuro:festa,luz,pegação,sexo,foto
camisinha:preservativo,látex,proteger,pênis,sabor
camisinha estourada:furar,susto,gravidez,látex,pílula
preservativo:camisinha,proteger,farmácia,látex,sexo
pílula do dia seguinte:gravidez,farmácia,susto,evitar,comprimido
anticoncepcional:pílula,gravidez,evitar,mulher,cartela
teste de gravidez:dois risquinhos,xixi,farmácia,positivo,susto
DIU:cobre,útero,anticoncepcional,evitar,T
vasectomia:homem,cirurgia,filhos,cortar,canal
coito interrompido:tirar,antes,fora,gravidez,gozar
tabelinha:dias,fértil,calendário,futebol,gravidez
menstruação:mês,sangue,absorvente,cólica,mulher
camisola:dormir,renda,sensual,seda,mulher
lingerie:renda,calcinha,sutiã,sensual,íntima
fio-dental na praia:biquíni,bunda,pequeno,areia,dente
cinta-liga:meia,lingerie,perna,sensual,prender
sex shop:loja,vibrador,produtos,adulto,gel
vibrador:pilha,sex shop,tremer,prazer,mulher
consolo:borracha,sex shop,pênis,conforto,brinquedo
plug anal:sex shop,bunda,brinquedo,joia,tomada
algema de pelúcia:sex shop,prender,rosa,cama,polícia
lubrificante:gel,deslizar,sexo,KY,motor
óleo de massagem:corpo,sensual,mãos,deslizar,costas
calcinha comestível:sex shop,doce,lingerie,boca,sabor
boneca inflável:encher,ar,plástico,sex shop,sozinho
fantasia sensual:vestir,sex shop,personagem,cama,casal
chicote:couro,bater,cavalo,sadomasoquismo,Indiana Jones
sadomasoquismo:dor,couro,chicote,prazer,dominador
Cinquenta Tons de Cinza:Grey,livro,chicote,filme,Anastasia
fetiche:pé,desejo,fantasia,sexo,estranho
podolatria:pé,fetiche,dedos,chulé,adorar
voyeur:olhar,espiar,janela,prazer,escondido
exibicionista:mostrar,pelado,público,corpo,sobretudo
nudismo:pelado,praia,roupa,natural,Tambaba
praia de nudismo:pelado,sem roupa,areia,Tambaba,sunga
pelado:roupa,sem,nu,banho,mão no bolso
Kama Sutra:posições,livro,Índia,sexo,ilustrado
papai e mamãe:posição,sexo,tradicional,básico,família
de quatro:posição,joelhos,cachorrinho,sexo,atrás
de ladinho:posição,conchinha,deitado,sexo,preguiçosa
conchinha:dormir,abraçar,casal,atrás,praia
cavalgada:posição,cima,cavalo,Roberto Carlos,sexo
frango assado:posição,pernas,padaria,domingo,galinha
sexo na praia:areia,mar,noite,drink,incomodar
sexo no carro:banco,vidro embaçado,apertado,estacionado,buzina
sexo no chuveiro:água,escorregar,molhado,banheiro,em pé
sexo no elevador:câmera,botão,parar,prédio,rápido
sexo virtual:internet,câmera,mensagem,distância,digitar
sexo casual:compromisso,noite,desconhecido,aplicativo,só
sexo de reconciliação:briga,pazes,casal,depois,melhor
sexo selvagem:cama,animal,barulho,quebrar,intenso
primeira vez:virgindade,nervoso,perder,sexo,inesquecível
virgem:sexo,nunca,signo,Maria,azeite
virgindade:perder,primeira vez,sexo,nunca,hímen
abstinência:sexo,sem,parar,tempo,droga
seca sexual:tempo,sem,ninguém,transar,deserto
pornô:filme,sexo,site,assistir,adulto
Xvideos:site,pornô,vídeos,aba anônima,adulto
aba anônima:navegador,histórico,pornô,esconder,computador
OnlyFans:assinatura,fotos,pelado,site,pagar
filme pornô:encanador,atores,história,sexo,adulto
Playboy:revista,coelhinha,capa,pelada,mansão
revista masculina:Playboy,banheiro,pelada,páginas coladas,esconder
amante:traição,casado,escondido,secreto,armário
amante no armário:marido,esconder,traição,roupa,chegar
chifrudo:corno,traído,boi,testa,enganado
corno manso:traído,sabe,aceita,chifre,calmo
pular a cerca:trair,casado,amante,fora,vizinho
amizade colorida:benefícios,ficar,compromisso,amigo,sexo
contatinho:WhatsApp,ficar,lista,agenda,sair
crush:paixão,gostar,secreto,interesse,refrigerante
sair com o ex:recaída,passado,arrependimento,bêbado,voltar
recaída:ex,voltar,vício,novamente,mensagem
mensagem para o ex:bêbado,madrugada,oi sumido,saudade,arrepender
oi sumido:mensagem,ex,madrugada,voltar,emoji
ficar de pau mole:broxar,falhar,ereção,desculpa,isso nunca aconteceu
barulho do vizinho transando:cama,parede,gemer,ouvir,prédio
cama rangendo:barulho,sexo,vizinho,madeira,mover
cueca freada:marrom,suja,lavar,cocô,marca
cofrinho aparecendo:calça baixa,bunda,encanador,agachar,moeda
dar uma cagada no trabalho:banheiro,pago,empresa,horário,cocô
porre:beber,bêbado,álcool,vomitar,ressaca
vomitar:bêbado,boca,enjoo,privada,passar mal
gorfar:vomitar,bebê,bêbado,boca,golfada
dar PT:bêbado,perda total,vomitar,festa,beber
maconha:baseado,verde,fumar,larica,Jamaica
baseado:maconha,fumar,seda,enrolar,fatos reais
larica:fome,maconha,comer,madrugada,doce
foder tudo:estragar,errar,palavrão,dar errado,acabar
estou fodido:ferrado,problema,dívida,palavrão,lascado
é foda:difícil,complicado,legal,palavrão,incrível
do caralho:incrível,muito bom,palavrão,legal,demais
nem fodendo:nunca,negar,palavrão,jamais,recusar
pra caralho:muito,quantidade,palavrão,bastante,demais
puto da vida:raiva,bravo,irritado,nervoso,zangado
encher o saco:irritar,chato,paciência,Papai Noel,perturbar
pé no saco:chato,chute,irritante,bolas,pessoa
de saco cheio:cansado,paciência,Papai Noel,irritado,vazio
cu do mundo:longe,distante,lugar,fim,mapa
cu doce:difícil,fingir,querer,açúcar,charme
tirar o cu da reta:responsabilidade,fugir,culpa,escapar,desviar
com o cu na mão:medo,assustado,nervoso,segurar,apavorado
quem tem cu tem medo:ditado,coragem,receio,todos,bunda
cagar e andar:ligar,importar,indiferente,cavalo,desfile
cagar na entrada:erro,saída,começo,estragar,ditado
enfiar o pé na jaca:beber,exagerar,festa,fruta,novela
passar cheque:trair,bunda,cocô,acidente,sexo
fio terra:dedo,homem,elétrico,próstata,tomada
exame de próstata:dedo,homem,médico,novembro azul,quarenta anos
exame de fezes:potinho,cocô,laboratório,colher,médico
supositório:remédio,bunda,colocar,forma,cera
hemorroida:sentar,dor,bunda,pomada,boia
afogar o ganso:sexo,transar,ave,homem,água
molhar o biscoito:sexo,transar,café,bolacha,homem
descabelar o palhaço:masturbação,homem,circo,mão,cabelo
cinco contra um:masturbação,mão,dedos,homem,luta
rala e rola:sexo,cama,transar,queijo,casal
dar no couro:sexo,desempenho,cama,homem,idade
fazer nas coxas:malfeito,perna,sexo,mal,telha
tirar o atraso:sexo,tempo,sem,transar,recuperar
dar uns pegas:beijar,ficar,amasso,festa,mão
sacanagem:sexo,safadeza,injusto,maldade,filme
safado:sem-vergonha,sexo,tarado,cachorro,atrevido
filho da mãe:xingar,palavrão leve,malandro,raiva,parente
merda nenhuma:nada,palavrão,nem,coisa,cocô
porra nenhuma:nada,palavrão,nem,coisa,caralho
que porra é essa:espanto,palavrão,pergunta,confusão,o quê
vai à merda:mandar,xingar,palavrão,cocô,raiva
vai cagar:mandar,xingar,cocô,banheiro,sai daqui
cagou no pau:erro,falhou,estragou,cocô,madeira
cabaço:virgem,virgindade,perder,inexperiente,fruto
caganeira:diarreia,banheiro,correr,barriga,cocô
piriri:diarreia,barriga,banheiro,comida estragada,correr
pau mandado:obedecer,chefe,capacho,ordem,madeira
porra-louca:maluco,irresponsável,doido,palavrão,festa
dormir de conchinha pelado:abraçar,roupa,casal,cama,calor
botar pra foder:arrasar,palavrão,intenso,tudo,destruir
gozou fora:sorte,gravidez,tirar,rir,bacia
`;
CARTAS.k = `
gatinho:miar,bigode,rato
cavalo:galope,montar,fazenda
vaca:leite,muuu,fazenda
porquinho:lama,rosa,rabo
galinha:ovo,pintinho,penas
pintinho:amarelo,galinha,piu
pato:quack,lagoa,nadar
sapo:pular,verde,lagoa
coelho:cenoura,orelha,Páscoa
leão:rei,juba,rugir
elefante:tromba,grande,orelha
girafa:pescoço,alta,manchas
macaco:banana,pular,árvore
zebra:listras,preto,cavalo
urso:mel,peludo,floresta
panda:bambu,preto,urso
tartaruga:casco,devagar,mar
jacaré:dentes,verde,rio
cobra:rastejar,comprida,veneno
tubarão:mar,dentes,peixe
baleia:mar,grande,água
golfinho:mar,pular,nadar
polvo:oito,mar,braços
peixe:água,nadar,aquário
caranguejo:praia,lado,garra
pinguim:gelo,frio,ave
papagaio:falar,verde,pena
coruja:noite,olhos,ave
borboleta:asas,lagarta,voar
abelha:mel,picar,voar
formiga:açúcar,pequena,fila
joaninha:vermelha,bolinhas,inseto
minhoca:terra,comprida,mole
caracol:casca,devagar,lesma
aranha:teia,oito,pernas
canguru:bolsa,pular,filhote
hamster:roda,gaiola,pequeno
ovelha:lã,bééé,fazenda
burrinho:orelha,cavalo,fazenda
capivara:rio,grama,grande
dinossauro:extinto,grande,osso
unicórnio:chifre,cavalo,mágico
dragão:fogo,voar,castelo
sereia:mar,cauda,cantar
fada:varinha,asas,mágica
bruxa:vassoura,chapéu,feitiço
princesa:castelo,coroa,vestido
príncipe:princesa,castelo,beijo
rei:coroa,rainha,castelo
castelo:rei,torre,princesa
pirata:navio,tesouro,tapa-olho
tesouro:pirata,ouro,baú
mágico:coelho,cartola,truque
palhaço:circo,nariz,rir
circo:palhaço,mágico,lona
fantasma:lençol,susto,buu
robô:máquina,metal,futuro
monstro:medo,feio,cama
gigante:grande,alto,pé de feijão
super-herói:capa,poder,voar
astronauta:espaço,lua,foguete
foguete:espaço,lua,voar
extraterrestre:espaço,verde,nave
Papai Noel:Natal,presente,barba
árvore de Natal:bolinha,luzes,presente
boneco de neve:frio,cenoura,branco
Chapeuzinho Vermelho:lobo,vovó,cesta
Branca de Neve:maçã,anões,bruxa
Cinderela:sapato,abóbora,meia-noite
Três Porquinhos:lobo,casa,soprar
Pinóquio:nariz,mentira,madeira
Patinho Feio:cisne,lagoa,história
Lobo Mau:porquinhos,vovó,soprar
Turma da Mônica:gibi,Cebolinha,Cascão
Mônica:coelho,dente,vermelho
Cascão:banho,sujo,Mônica
Magali:comer,melancia,Mônica
Chico Bento:roça,chapéu,galinha
saci:perna,gorro,cachimbo
sorvete:gelado,casquinha,calor
picolé:palito,gelado,calor
brigadeiro:chocolate,festa,bolinha
bolo:festa,vela,fatia
pipoca:milho,cinema,estourar
pizza:queijo,redonda,fatia
hambúrguer:pão,carne,queijo
batata frita:óleo,palito,ketchup
cachorro-quente:salsicha,pão,molho
macarrão:molho,massa,comprido
chocolate:doce,Páscoa,marrom
pirulito:palito,doce,chupar
chiclete:mascar,bola,grudar
algodão-doce:rosa,parque,açúcar
gelatina:mole,tremer,colorida
pão de queijo:bolinha,quente,Minas
melancia:verde,vermelha,caroço
banana:macaco,amarela,casca
morango:vermelho,fruta,pequeno
abacaxi:coroa,espinho,fruta
uva:cacho,roxa,fruta
maçã:vermelha,fruta,árvore
laranja:suco,fruta,redonda
limão:azedo,verde,fruta
cenoura:coelho,laranja,legume
milho:pipoca,amarelo,espiga
brócolis:verde,árvore,legume
arroz:feijão,branco,prato
ovo:galinha,casca,fritar
leite:vaca,branco,beber
suco:fruta,beber,copo
biscoito:recheio,pacote,comer
queijo:rato,amarelo,leite
sopa:colher,quente,prato
bola:chutar,redonda,jogar
boneca:brinquedo,vestir,cabelo
carrinho:brinquedo,roda,rua
pipa:vento,linha,céu
bambolê:girar,cintura,redondo
ioiô:subir,descer,fio
quebra-cabeça:peças,montar,figura
massinha:mole,colorida,modelar
videogame:jogar,controle,televisão
patins:roda,pé,gelo
patinete:roda,empurrar,pé
bicicleta:pedalar,roda,capacete
skate:roda,manobra,equilibrar
balanço:parque,empurrar,alto
escorregador:parque,descer,subir
gangorra:parque,sobe,desce
pula-pula:saltar,festa,alto
cama elástica:pular,alto,festa
piscina:nadar,água,boia
boia:nadar,piscina,redonda
castelo de areia:praia,balde,construir
bolha de sabão:soprar,estourar,água
balão:festa,encher,estourar
urso de pelúcia:abraçar,dormir,fofo
dado:jogar,números,seis
pega-pega:correr,pegar,fugir
esconde-esconde:contar,procurar,achar
amarelinha:pular,números,chão
pular corda:bater,pé,girar
dança das cadeiras:música,sentar,parar
batata quente:música,passar,queimar
estátua:parado,mexer,música
morto-vivo:abaixar,levantar,brincadeira
corrida do saco:pular,festa,chegar
telefone sem fio:falar,ouvido,errado
cabo de guerra:puxar,corda,força
pedra, papel e tesoura:mão,ganhar,três
festa do pijama:dormir,amigos,noite
festa de aniversário:bolo,parabéns,vela
presente:embrulho,ganhar,laço
piquenique:toalha,cesta,parque
acampamento:barraca,fogueira,dormir
parque de diversões:brinquedos,roda-gigante,fila
roda-gigante:alta,girar,parque
montanha-russa:rápida,gritar,parque
carrossel:cavalinho,girar,parque
zoológico:animais,leão,visitar
praia:areia,mar,sol
fazenda:animais,vaca,campo
cinema:filme,pipoca,escuro
escola:professora,estudar,aula
recreio:escola,lanche,brincar
professora:escola,ensinar,aula
mochila:escola,costas,caderno
lápis:escrever,apontar,desenhar
lápis de cor:pintar,desenho,caixa
borracha:apagar,lápis,erro
apontador:lápis,ponta,girar
tesoura:cortar,papel,ponta
cola:grudar,papel,branca
caderno:escrever,folha,escola
livro:ler,história,página
lousa:giz,escrever,professora
régua:medir,reta,escola
tinta:pintar,pincel,cor
giz de cera:pintar,desenho,cor
lancheira:comida,escola,levar
uniforme:escola,roupa,igual
sol:quente,amarelo,céu
lua:noite,céu,redonda
estrela:céu,noite,brilhar
nuvem:céu,branca,chuva
chuva:água,molhar,cair
arco-íris:cores,chuva,céu
trovão:barulho,chuva,raio
neve:fria,branca,boneco
vento:soprar,ar,pipa
mar:água,praia,onda
rio:água,peixe,barco
cachoeira:água,cair,alta
montanha:alta,subir,grande
vulcão:lava,quente,explodir
floresta:árvores,animais,mato
árvore:folha,galho,sombra
flor:jardim,cheiro,pétala
girassol:amarelo,flor,grande
folha:árvore,verde,cair
pedra:dura,chão,jogar
ilha:mar,coqueiro,água
planeta Terra:azul,mundo,redonda
carro:dirigir,roda,rua
ônibus:grande,motorista,ponto
trem:trilho,vagão,piuí
avião:voar,asa,céu
helicóptero:voar,hélice,céu
barco:água,remar,mar
navio:mar,grande,pirata
submarino:fundo,mar,água
caminhão:grande,carga,rua
caminhão de bombeiro:fogo,vermelho,sirene
ambulância:hospital,sirene,doente
trator:fazenda,terra,roda
moto:capacete,duas rodas,barulho
bombeiro:fogo,água,sirene
médico:doente,hospital,remédio
dentista:dente,boca,cadeira
veterinário:animais,médico,cuidar
cozinheira:comida,panela,chapéu
bailarina:dançar,ponta,saia
cantora:música,voz,microfone
pintor:tinta,quadro,parede
jogador de futebol:bola,gol,time
goleiro:gol,bola,luva
gol:futebol,bola,rede
medalha:ganhar,ouro,pescoço
troféu:ganhar,campeão,taça
cama:dormir,quarto,deitar
travesseiro:cabeça,dormir,cama
cobertor:frio,cama,quente
sofá:sentar,sala,televisão
televisão:assistir,desenho,controle
geladeira:frio,comida,cozinha
mesa:comer,cadeira,prato
colher:sopa,comer,garfo
janela:vidro,abrir,olhar
porta:abrir,chave,entrar
escada:subir,descer,degrau
espelho:ver,vidro,rosto
relógio:hora,ponteiro,tempo
vassoura:varrer,chão,bruxa
guarda-chuva:chuva,abrir,molhar
óculos:ver,rosto,lente
chapéu:cabeça,sol,usar
meia:pé,sapato,par
sapato:pé,calçar,cadarço
pijama:dormir,noite,roupa
fantasia:festa,vestir,super-herói
coroa:rei,rainha,cabeça
tênis de correr:pé,cadarço,rápido
escova de dente:boca,pasta,limpar
sabonete:banho,lavar,espuma
chuveiro:banho,água,cair
nariz:cheiro,rosto,espirro
orelha:ouvir,cabeça,brinco
barriga:umbigo,comida,corpo
umbigo:barriga,buraquinho,meio
joelho:perna,dobrar,ralar
dente de leite:cair,fada,boca
bebê:chorar,fralda,mamadeira
vovó:mãe,neto,idosa
vovô:pai,neto,idoso
irmão:família,mãe,brigar
melhor amigo:brincar,gostar,escola
abraço:braços,apertar,carinho
beijinho:boca,bochecha,carinho
cócegas:rir,mão,barriga
espirro:nariz,atchim,saúde
soluço:hic,susto,água
bocejo:sono,boca,abrir
susto:medo,buu,assustar
careta:cara,língua,feia
risada:rir,engraçado,piada
sonho:dormir,noite,imaginar
medo do escuro:luz,noite,apagar
tomar banho:água,sabonete,chuveiro
soltar pipa:vento,linha,céu
andar de bicicleta:pedalar,roda,capacete
jogar bola:chutar,futebol,gol
dormir:cama,noite,olhos
nadar:água,piscina,braço
dançar:música,corpo,festa
cantar:música,voz,parabéns
desenhar:lápis,papel,pintar
correr:rápido,perna,andar
pular:alto,pé,chão
assobiar:boca,soprar,som
bater palmas:mão,barulho,parabéns
contar até dez:números,um,esconde-esconde
arrumar o quarto:brinquedos,bagunça,cama
plantar bananeira:mãos,cabeça,pernas
violão:tocar,corda,música
tambor:bater,barulho,música
piano:teclas,tocar,música
flauta:soprar,música,furinhos
apito:soprar,barulho,juiz
microfone:cantar,voz,falar
celular:ligar,tela,jogo
lanterna:luz,escuro,noite
ímã:geladeira,grudar,metal
mapa:tesouro,caminho,lugar
`;
