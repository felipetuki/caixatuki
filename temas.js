// Temas do Stop. Um por linha. Cada pessoa diz uma palavra do tema que comece com uma letra livre.
window.TEMAS = `
Fruta
Animal
Nome de mulher
Nome de homem
Cidade do Brasil
País
Comida
Bebida
Profissão
Cor
Marca famosa
Objeto da cozinha
Objeto do banheiro
Objeto do quarto
Coisa de escola
Coisa de escritório
Parte do corpo
Peça de roupa
Esporte
Instrumento musical
Cantor ou cantora
Banda ou dupla musical
Filme
Série ou novela
Desenho animado
Personagem famoso
Ator ou atriz
Jogador de futebol
Time de futebol
Doce ou sobremesa
Salgado de festa
Sabor de sorvete
Sabor de pizza
Verdura ou legume
Tempero
Flor ou planta
Bicho que voa
Bicho da fazenda
Bicho do mar
Inseto
Bicho pequeno
Bicho perigoso
Meio de transporte
Marca de carro
Coisa que tem roda
Coisa que voa
Coisa redonda
Coisa quente
Coisa gelada
Coisa macia
Coisa dura
Coisa pequena
Coisa enorme
Coisa cara
Coisa barata
Coisa de vidro
Coisa de madeira
Coisa de metal
Coisa de plástico
Coisa de papel
Coisa que quebra
Coisa que fura
Coisa que corta
Coisa que gruda
Coisa que cheira bem
Coisa que cheira mal
Coisa que faz barulho
Coisa que dá medo
Coisa que dá sono
Coisa que dá saudade
Coisa que dá raiva
Coisa que dá alegria
Coisa que dá vergonha
Coisa que acaba rápido
Coisa que demora
Coisa que se perde
Coisa que se empresta
Coisa que se conserta
Coisa que se abre
Coisa que se guarda na gaveta
Coisa que se leva na mala
Coisa que se leva para a praia
Coisa que cabe no bolso
Coisa que cabe na bolsa
Coisa que fica na geladeira
Coisa que fica no telhado ou no céu
Coisa que tem na rua
Coisa que tem no jardim
Coisa que tem no carro
Coisa que tem no circo
Coisa que tem no hospital
Coisa que tem no supermercado
Coisa que tem na farmácia
Coisa que tem na padaria
Coisa que tem na feira
Coisa que tem na igreja
Coisa que tem na academia
Coisa que tem no aeroporto
Coisa que tem na fazenda
Coisa que tem na floresta
Coisa que tem no fundo do mar
Coisa que tem no parque
Coisa que tem no salão de beleza
Coisa que tem no sítio
Coisa que tem em casa de vó
Coisa que tem em hotel
Coisa que tem em casamento
Coisa que tem em velório
Coisa que tem em aniversário
Coisa que tem em churrasco
Coisa que tem em festa junina
Coisa de Natal
Coisa de Carnaval
Coisa de Páscoa
Coisa de Ano-Novo
Coisa de Dia das Bruxas
Coisa de criança
Coisa de bebê
Coisa de adolescente
Coisa de gente rica
Coisa de gente antiga
Coisa de gente chique
Coisa de gente preguiçosa
Coisa de brasileiro
Coisa de acampamento
Coisa de pescador
Coisa de médico
Coisa de professor
Coisa de cozinheiro
Coisa de motorista
Coisa de polícia
Coisa de pirata
Coisa de bruxa
Coisa de princesa
Coisa de super-herói
Coisa de detetive
Coisa de astronauta
Presente de aniversário
Presente ruim
Presente de Dia das Mães
Presente de Natal
Brinquedo
Brincadeira de infância
Jogo
Matéria da escola
Ferramenta
Móvel da casa
Eletrodoméstico
Produto de limpeza
Material de construção
Joia ou acessório
Maquiagem ou perfumaria
Sapato ou o que se usa no pé
Tecido ou estampa
Remédio ou o que cura
Doença ou mal-estar
Qualidade de uma pessoa
Defeito de uma pessoa
Elogio
Xingamento leve
Apelido carinhoso
Apelido engraçado
Sentimento
Mania
Medo
Sonho de consumo
Hobby
Desculpa para chegar atrasado
Desculpa para não ir à festa
Motivo para chorar
Motivo para rir
Motivo para faltar ao trabalho
Motivo para brigar
Motivo para comemorar
O que se faz de manhã
O que se faz à noite
O que se faz no fim de semana
O que se faz nas férias
O que se faz escondido
O que se faz no celular
O que se faz com as mãos
O que se faz com a boca
O que se faz na chuva
O que se faz na praia
O que se faz na cozinha
O que se come no café da manhã
O que se come com a mão
O que se come com colher
O que se come frio
O que se põe no pão
O que se põe na salada
O que se põe no churrasco
O que se bebe quente
Palavra que se diz a um bebê
Palavra de amor
Palavra em inglês
Palavra com mais de três sílabas
Palavra de duas sílabas
Palavra que termina em “ão”
Verbo
Adjetivo
Lugar para viajar
Lugar para namorar
Lugar cheio de gente
Lugar silencioso
Lugar assustador
Estado ou capital do Brasil
Ponto turístico
Praia ou rio
Bairro ou rua
Loja
Aplicativo ou site
Programa de televisão
Apresentador ou apresentadora
Música
Estilo de música ou dança
Livro ou autor
Vilão
Personagem de desenho
Personagem de contos de fadas
Personagem da Turma da Mônica
Pessoa famosa do Brasil
Pessoa famosa da história
Nome de cachorro
Nome de gato
Nome de vó ou vô
Nome de novela mexicana
Sobrenome
Raça de cachorro
Santo ou santa
Coisa amarela
Coisa vermelha
Coisa verde
Coisa azul
Coisa branca
Coisa preta
Coisa transparente
Coisa que brilha
Coisa que pula
Coisa que derrete
Coisa que cresce
Coisa que estraga
Coisa que tem botão
Coisa que tem tampa
Coisa que tem pilha ou bateria
Coisa que tem rabo ou cabo
Coisa que tem dente
Coisa que se joga fora
Coisa que se coleciona
Coisa que se compra pela internet
Coisa que se veste no frio
Coisa que se usa na cabeça
Coisa que se usa no calor
Coisa que o cachorro come
Coisa que ninguém gosta
Coisa que todo mundo gosta
Coisa que a mãe sempre fala
Coisa que se acha no chão
Coisa que não existe
Coisa proibida
`.trim().split('\n');
// Pares do Impostor: duas palavras parecidas. O jogo sorteia qual delas fica com os civis.
window.PARES = `
praia:piscina
café:chá
cachorro:lobo
gato:tigre
pizza:esfirra
coxinha:risole
brigadeiro:beijinho
futebol:futsal
violão:guitarra
bateria:pandeiro
avião:helicóptero
barco:navio
moto:bicicleta
ônibus:metrô
táxi:Uber
hospital:posto de saúde
médico:enfermeiro
dentista:médico
professor:diretor
escola:faculdade
cinema:teatro
novela:série
televisão:computador
celular:tablet
relógio:despertador
óculos:lente de contato
chapéu:boné
sapato:tênis
chinelo:sandália
camisa:camiseta
calça:bermuda
saia:vestido
meia:luva
cama:sofá
cadeira:banco
mesa:escrivaninha
geladeira:freezer
fogão:micro-ondas
faca:tesoura
garfo:colher
copo:xícara
prato:tigela
sabonete:xampu
toalha:lençol
escova de dentes:fio dental
espelho:janela
porta:portão
chave:senha
vela:lanterna
ventilador:ar-condicionado
vassoura:aspirador de pó
martelo:machado
prego:parafuso
laranja:tangerina
limão:maracujá
maçã:pera
melancia:melão
uva:jabuticaba
morango:cereja
abacaxi:coco
batata:mandioca
arroz:macarrão
feijão:lentilha
pão de queijo:pão francês
bolo:torta
sorvete:picolé
açaí:sorvete
chocolate:caramelo
pudim:gelatina
pipoca:amendoim
hambúrguer:cachorro-quente
churrasco:feijoada
sushi:temaki
queijo:manteiga
leite:iogurte
refrigerante:suco
cerveja:vinho
caipirinha:cachaça
água:gelo
sol:lua
estrela:planeta
chuva:neve
nuvem:neblina
trovão:fogos de artifício
montanha:vulcão
rio:lago
mar:cachoeira
floresta:jardim
deserto:praia
ilha:continente
fazenda:sítio
hotel:pousada
castelo:palácio
igreja:mosteiro
museu:biblioteca
padaria:confeitaria
restaurante:lanchonete
bar:balada
shopping:feira
supermercado:farmácia
banco:lotérica
parque de diversões:circo
zoológico:aquário
elevador:escada rolante
ponte:túnel
semáforo:faixa de pedestres
carnaval:festa junina
Natal:Ano-Novo
Páscoa:Natal
aniversário:casamento
Papai Noel:coelho da Páscoa
noiva:madrinha
padre:pastor
bruxa:fada
vampiro:lobisomem
fantasma:zumbi
sereia:tubarão
pirata:marinheiro
rei:presidente
princesa:rainha
palhaço:mágico
detetive:policial
bombeiro:salva-vidas
piloto:motorista
cozinheiro:garçom
cabeleireiro:barbeiro
manicure:maquiador
pedreiro:pintor
cantor:ator
goleiro:zagueiro
juiz de futebol:técnico de futebol
Pelé:Neymar
Batman:Homem-Aranha
Super-Homem:Homem de Ferro
Mônica:Magali
Cebolinha:Cascão
Harry Potter:Senhor dos Anéis
Titanic:Avatar
Barbie:Polly
Chaves:Chapolin
Silvio Santos:Faustão
Xuxa:Angélica
Ivete Sangalo:Claudia Leitte
Rio de Janeiro:Salvador
São Paulo:Curitiba
Paris:Roma
Argentina:Uruguai
Estados Unidos:Canadá
Instagram:TikTok
WhatsApp:Telegram
YouTube:Netflix
e-mail:carta
livro:revista
jornal:rádio
lápis:caneta
borracha:corretivo
caderno:agenda
mochila:mala
bolsa:carteira
dinheiro:cartão de crédito
cofre:carteira
anel:brinco
colar:pulseira
perfume:desodorante
batom:esmalte
barba:bigode
cabelo:peruca
olho:óculos
mão:pé
dente:unha
coração:cérebro
gripe:alergia
injeção:comprimido
dor de cabeça:dor de dente
abelha:vespa
borboleta:mariposa
barata:rato
mosquito:mosca
aranha:escorpião
cobra:minhoca
sapo:lagarto
galinha:pato
papagaio:arara
coruja:morcego
pinguim:foca
golfinho:baleia
cavalo:burro
vaca:búfalo
ovelha:cabra
porco:javali
macaco:gorila
leão:onça
urso:panda
elefante:rinoceronte
coelho:hamster
tartaruga:jabuti
rosa:girassol
árvore:arbusto
grama:areia
fogueira:lareira
cobertor:travesseiro
pijama:roupão
biquíni:maiô
guarda-chuva:guarda-sol
piscina:banheira
chuveiro:mangueira
natação:surfe
vôlei:basquete
tênis:pingue-pongue
boxe:judô
xadrez:dama
baralho:dominó
esconde-esconde:pega-pega
pipa:balão
boneca:ursinho de pelúcia
videogame:fliperama
balanço:gangorra
patins:skate
samba:pagode
forró:sertanejo
rock:funk
piano:teclado
flauta:gaita
fotografia:pintura
selfie:vídeo
beijo:abraço
namoro:casamento
sogra:tia
avó:mãe
primo:irmão
vizinho:colega de trabalho
bebê:criança
sonho:pesadelo
riso:choro
segredo:mentira
fofoca:segredo
medo:susto
preguiça:sono
fome:sede
férias:feriado
segunda-feira:domingo
trabalho:lição de casa
reunião:aula
prova:entrevista de emprego
academia:caminhada
dieta:jejum
`.trim().split('\n').map(l => l.split(':'));
// Bons Sonhos: só palavras concretas, fáceis de imaginar e de encaixar numa história.
window.SONHOS = `
gato rato coelho cavalo vaca porco ovelha cabra galinha galo pato leão tigre elefante girafa macaco zebra urso lobo raposa jacaré cobra tartaruga sapo tubarão baleia golfinho polvo caranguejo pinguim papagaio coruja pombo águia avestruz pavão borboleta abelha formiga mosquito barata aranha caracol camelo canguru panda rinoceronte capivara onça tucano morcego dinossauro unicórnio dragão tatu bicho-preguiça gorila lhama búfalo pantera hiena foca lagosta água-viva piranha flamingo cisne urubu corvo periquito joaninha grilo vaga-lume escorpião lagartixa camaleão pônei esquilo beija-flor
abacaxi banana laranja limão melancia morango coco abacate cenoura batata tomate alface cebola alho milho pizza hambúrguer cachorro-quente coxinha pastel brigadeiro bolo sorvete chocolate pudim gelatina pipoca queijo ovo café leite churrasco linguiça lasanha sopa feijoada chiclete pirulito mel pimenta paçoca omelete panqueca sushi abóbora berinjela cogumelo bacon algodão-doce churros torta vinho champanhe azeitona castanha
cama travesseiro cobertor sofá cadeira mesa geladeira fogão liquidificador panela colher garfo faca copo prato garrafa esponja vassoura balde aspirador chuveiro sabonete toalha privada espelho pente tapete cortina janela porta chave campainha escada elevador telhado lâmpada vela ventilador relógio despertador vaso almofada gaveta berço mamadeira chupeta fralda banheira torneira lareira chaminé
camisa vestido saia meia sapato chinelo bota chapéu óculos luva cachecol pijama biquíni cueca gravata anel colar bolsa mochila mala guarda-chuva botão zíper peruca máscara fantasia coroa capacete avental bengala
nariz boca orelha dente língua dedo umbigo joelho pé bigode barba osso esqueleto cérebro
sol lua estrela nuvem chuva arco-íris raio neve fogo vento praia areia onda rio cachoeira ilha montanha vulcão floresta deserto árvore flor cacto pedra lama planeta foguete eclipse meteoro furacão caverna
escola professora caderno lápis borracha régua tesoura cola livro mapa globo jornal carta calendário microscópio telescópio
carro moto bicicleta ônibus caminhão trem avião helicóptero barco navio submarino táxi ambulância trator patinete skate patins pneu semáforo ponte túnel canoa paraquedas carroça bondinho limusine guindaste
bola goleiro medalha troféu apito pipa pião boneca videogame baralho dominó xadrez dado balanço escorregador bambolê palhaço circo mágico balão presente carnaval carrossel roda-gigante montanha-russa boliche fantoche
noiva rei rainha princesa castelo bruxa fantasma vampiro zumbi múmia monstro fada sereia pirata robô extraterrestre ninja cavaleiro gigante lobisomem anjo diabo saci cupido espantalho gladiador
médico dentista enfermeira bombeiro policial ladrão garçom padeiro cabeleireiro motorista piloto astronauta cantor pintor pescador carteiro detetive espião juiz veterinário fotógrafo bailarina
hospital farmácia supermercado padaria restaurante cinema teatro banco igreja zoológico fazenda hotel aeroporto prisão museu biblioteca cemitério garagem jardim labirinto farol moinho iglu cabana
telefone computador televisão rádio câmera violão piano bateria flauta tambor pandeiro microfone sanfona violino trompete sino martelo prego serrote furadeira corda cadeado lanterna bússola binóculo ímã agulha
bebê vovó gêmeos beijo abraço lágrima espirro soluço cócegas xixi pum tatuagem perfume batom dinheiro moeda cofre ouro diamante tesouro termômetro injeção curativo lixo fumaça fogueira gaiola aquário ninho coleira pena asa escudo espada canhão bomba âncora caixão presépio trenó algema sirene
`.trim().split(/\s+/);
