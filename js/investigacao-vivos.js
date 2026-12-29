/* O que a pessoa pode verificar em cada caso da Rotina do dia, na ordem amostra, lote e reagentes, equipamento e paciente.
   BASE: verificações da família com o achado comum (nada fora do esperado). CAUSA: só o que muda em cada causa.
   Verificação: id: [rótulo, minutos, achado]. Na causa: id: 'achado' (comum) ou ['achado', 1] (fora do esperado).
   certo: conclusão de cada etapa (0 sim, 1 não, null quando as duas são defensáveis).
   Regra: o rótulo nunca antecipa a causa; o achado é o dado cru, sem interpretação. */
(function () {
const HEMA_L = { ctl: ['Abrir os controles de hoje', 2, 'Três níveis às 7h, todos dentro de 2 desvios padrão.'], rea: ['Conferir diluente e lisante: lote, validade e abertura', 2, 'Mesmo lote há 9 dias, no prazo. Conexões firmes.'], car: ['Ver a carta de controle do mês', 2, 'Pontos distribuídos dos dois lados da média, sem tendência.'], ctr: ['Passar o controle de novo, agora', 6, 'Os três níveis dentro de 2 desvios padrão.'] };
/* o mesmo controle repetido sai um pouco diferente */
const menos = k => '+' + (parseFloat(String(k).replace('+', '').replace(',', '.')) - .1).toFixed(1).replace('.', ',');
const POC_L = { car: ['Conferir o cartucho: validade e conservação', 2, 'No prazo. Saiu da geladeira às 5h, como pede a instrução de uso.'], ctl: ['Abrir o controle do dia', 1, 'Dois níveis às 6h40, dentro da faixa.'], lot: ['Ver se algum lote mudou nesta semana', 1, 'Nenhum lote mudou.'] };
window.INV_VIVOS = {
plaq: {
  base: [
    { vol: ['Conferir tubo, volume e etiqueta', 1, 'Tubo roxo na marca. Nome e código conferem.'], inc: ['Inclinar o tubo devagar, contra a luz', 1, 'O sangue escorre liso pela parede.'], col: ['Ler a ficha da coleta', 2, 'Coleta hoje, primeira punção, sem observações.'] },
    HEMA_L,
    { ala: ['Ler os alarmes desta amostra', 1, 'Nenhum alarme.'], out: ['Ver o resto do hemograma', 1, '@tela'], viz: ['Comparar com as amostras de antes e de depois', 2, 'Valores variados, sem padrão entre elas.'], rep: ['Homogeneizar e repetir esta amostra', 4, k => 'Deu ' + k + ' mil/µL de novo.'], lam: ['Fazer e olhar a lâmina', 12, 'Plaquetas em quantidade e tamanho normais.'] },
    { ant: ['Procurar resultados anteriores', 1, 'Nenhum hemograma anterior no sistema.'], ped: ['Ler o pedido', 1, 'Pedido de rotina, sem observação.'], lig: ['Ligar para quem pediu ou para o setor', 5, 'Sem manchas roxas e sem sangramento.'] }],
  causa: {
    agreg: { certo: [null, 0, 1, 1], ala: ['Alarme: “agregados de plaquetas?”.', 1], rep: [k => 'Deu ' + (+k + 6) + ' mil/µL, com o mesmo alarme.', 1], lam: ['Muitas plaquetas em grumos, na cauda da lâmina.', 1], ant: ['Há 6 meses: 224 mil/µL.', 1] },
    coag: { certo: [1, 0, null, 1], inc: ['Algo pequeno e escuro desce pela parede, inteiro.', 1], col: 'Coleta hoje. Anotação: “fluxo lento”.', ala: ['Alarme de aspiração nesta amostra.', 1], rep: [k => 'Deu ' + (+k + 23) + ' mil/µL. Antes, ' + k + '.', 1], lam: 'Poucas plaquetas e fios de fibrina entre as células.', ant: ['Há 3 meses: 231 mil/µL.', 1], ped: 'Check-up.' },
    real: { certo: [0, 0, 0, 0], lam: 'Poucas plaquetas, sem nenhum grumo.', ant: 'Há 4 dias: 46 mil/µL.', ped: 'Serviço de oncologia. Quimioterapia em curso.', lig: 'A gengiva sangrou hoje cedo.' },
    abert: { certo: [0, 1, 1, null], ctr: ['Plaquetas e hemácias abaixo de −3 desvios padrão, nos três níveis.', 1], viz: ['Nas últimas sete amostras, plaquetas, hemácias e leucócitos estão baixos. As de antes, não.', 1], ala: ['Sem alarme. O tempo de contagem subiu de 9 para 13 segundos.', 1], rep: k => 'Deu ' + (+k - 4) + ' mil/µL.', lam: ['Plaquetas em quantidade normal, bem distribuídas.', 1], ped: 'Pedido de rotina. Os outros pacientes com plaquetas baixas hoje são de setores diferentes.', lig: 'Sem sangramento. Os outros pacientes com plaquetas baixas hoje também estão bem.' } } },
ttpa: {
  base: [
    { vol: ['Conferir o tubo azul: marca de enchimento e etiqueta', 1, 'Sangue até a marca. Nome e código conferem.'], inc: ['Inclinar o tubo, procurando coágulo', 1, 'Nenhum coágulo.'], pla: ['Olhar a coluna depois de centrifugar', 1, 'Plasma límpido, pouco mais da metade da coluna.'], col: ['Ler a ficha da coleta', 2, () => 'Punção no braço, sem observações. Colhido há 40 minutos.'] },
    { ctl: ['Abrir os controles de hoje', 2, 'Normal e patológico às 7h, dentro de 2 desvios padrão.'], rea: ['Conferir reagente e cloreto de cálcio: preparo e estabilidade', 2, 'Preparados hoje, dentro da estabilidade. Mesmo lote do mês.'], ctr: ['Passar o controle de novo, agora', 6, 'Normal e patológico dentro de 2 desvios padrão.'] },
    { ala: ['Ler os alarmes desta amostra', 1, 'Nenhum alarme.'], viz: ['Comparar com os outros TTPa da corrida', 2, 'Os outros estão na faixa habitual.'], out: ['Ver os outros exames da mesma amostra', 1, '@tela'], rep: ['Repetir esta amostra', 5, k => /^>/.test(k) ? 'De novo, acima de 150 s.' : 'Deu ' + (+k + 1) + ' s.'], tro: ['Acrescentar um tempo de trombina', 8, '17 s. Valor de referência: 14 a 21 s.'] },
    { ant: ['Procurar resultados anteriores', 1, 'Nenhum TTPa anterior no sistema.'], ped: ['Ler o pedido', 1, 'Pré-operatório.'], lig: ['Ligar para o setor ou para quem pediu', 5, 'Nunca teve sangramento e não usa anticoagulante.'] }],
  causa: {
    volu: { certo: [1, 0, 0, 1], vol: ['O sangue parou na metade do caminho até a marca.', 1], col: 'Veia difícil. A coleta foi interrompida.', lig: ['Nunca teve sangramento e não usa anticoagulante.', 1] },
    hepa: { certo: [1, 0, 0, 1], col: ['Colhido do cateter, por falta de veia.', 1], tro: ['Não coagulou até o limite do aparelho.', 1], ant: ['Há 5 dias, colhido do braço: 31 s.', 1], ped: 'Internado, com cateter central.', lig: 'Sem nenhum sangramento. O cateter é mantido com heparina.' },
    hcto: { certo: [null, 0, 0, 1], pla: ['Pouco plasma: a parte vermelha passa bem da metade da coluna.', 1], ped: 'Doença pulmonar antiga. Hemograma pedido junto.', ant: ['Há 2 anos: 32 s, com hematócrito de 47%.', 1] },
    real: { certo: [0, 0, 0, 0], ant: 'Há um ano: 68 s.', ped: 'Hemofilia em acompanhamento.', lig: 'Sem sangramento hoje. Vai fazer um procedimento na semana que vem.' } } },
glic: {
  base: [
    { sor: ['Olhar o soro no tubo', 1, 'Amarelo-claro, límpido, volume suficiente.'], hor: ['Comparar as horas da coleta e da centrifugação', 2, 'Colhida às 6h15 e centrifugada às 6h50.'], tub: ['Conferir o tubo e a etiqueta', 1, 'Tubo com gel. Nome e código conferem.'] },
    { ctl: ['Abrir os controles de hoje', 2, 'Dois níveis às 7h, dentro de 2 desvios padrão.'], rea: ['Conferir o reagente a bordo: lote, validade e dias de uso', 2, 'Aberto há 6 dias. A instrução de uso permite 28.'], cal: ['Ver a última calibração', 1, 'Há 6 dias, aceita, junto com o frasco em uso.'], ctr: ['Passar o controle de novo, agora', 8, 'Dois níveis dentro de 2 desvios padrão.'] },
    { ala: ['Ler os alarmes desta amostra', 1, 'Nenhum alarme.'], viz: ['Comparar com as outras glicoses da corrida', 2, 'Na faixa habitual do setor.'], out: ['Ver os outros exames da mesma amostra', 1, '@tela'], rep: ['Repetir esta amostra', 8, k => 'Deu ' + (+k + 1) + ' mg/dL.'] },
    { ant: ['Procurar resultados anteriores', 1, 'Há um ano: 88 mg/dL.'], ped: ['Ler o pedido', 1, 'Check-up.'], lig: ['Ligar para o paciente ou para quem pediu', 5, 'Está bem, sem nenhum sintoma.'] }],
  causa: {
    tard: { certo: [1, 0, 0, 1], hor: ['Colhida ontem às 17h20, no posto. Centrifugada aqui, hoje, às 7h10.', 1], viz: ['As colhidas aqui estão na faixa habitual. As outras cinco do mesmo posto também vieram baixas.', 1], ant: ['Há um ano: 88 mg/dL.', 1], lig: ['Está bem, sem nenhum sintoma.', 1] },
    reag: { certo: [0, 1, 1, 1], ctl: 'Dois níveis às 7h: −1,8 e −1,9 desvio padrão.', rea: ['Frasco a bordo há 41 dias. A instrução de uso permite 28.', 1], cal: ['Há 41 dias, na abertura do frasco.', 1], ctr: ['Os dois níveis abaixo de −3 desvios padrão.', 1], viz: ['Todas da corrida estão mais baixas que o habitual do setor.', 1], ant: ['Há 8 meses: 84 mg/dL.', 1], lig: ['Está bem, sem nenhum sintoma.', 1] },
    real: { certo: [0, 0, 0, 0], ant: 'Nos últimos meses, entre 140 e 210 mg/dL.', ped: 'Diabetes, em uso de insulina.', lig: 'Aplicou a insulina, não tomou café e está suando frio.' },
    espu: { certo: [null, 0, 1, 1], sor: ['Amarelo-claro, com espuma na superfície.', 1], out: ['@tela', 1], rep: [k => 'Deu ' + (+k + 19) + ' mg/dL. Antes, ' + k + '.', 1], ant: ['No ano passado: 90 mg/dL.', 1], lig: ['Está bem, sem nenhum sintoma.', 1] } } },
cont: {
  tit: ['Frasco do controle', 'Lotes, calibração e alvos', 'Analisador de bioquímica', 'O que está esperando'],
  perg: [['O frasco do controle está adequado para uso?', ['Adequado', 'Inadequado']], ['Lote, calibração e valores-alvo estão conformes?', ['Conformes', 'Não conformes']], null, ['A rotina pode ser liberada agora?', ['Pode', 'Não pode']]],
  agora: ['Comece pelo frasco do controle, na triagem', 'Siga para os lotes, a calibração e os alvos', 'Siga para o equipamento', 'Veja o que está esperando, no computador'],
  base: [
    { pre: ['Ler a etiqueta do frasco', 1, 'Preparado ontem às 7h, 5,0 mL de água reagente, com assinatura.'], vis: ['Olhar o frasco', 1, 'Líquido homogêneo, sem espuma e sem pó no fundo.'], con: ['Ver onde o frasco passou a noite', 1, 'Na geladeira, fechado, dentro da estabilidade depois de preparado.'] },
    { rea: ['Ver o que foi aberto ou trocado hoje', 2, 'Nada mudou desde ontem.'], cal: ['Ver as últimas calibrações', 2, 'Aceitas, com os lotes em uso.'], alv: ['Comparar os alvos do sistema com a bula do lote', 3, 'Lote, médias e desvios conferem.'], car: ['Ver a carta de controle do mês', 2, 'Pontos distribuídos dos dois lados da média até ontem.'] },
    { ala: ['Ler os alarmes', 1, 'Nenhum alarme.'], out: ['Ver os outros exames do mesmo frasco', 1, '@tela'], niv: ['Ver o outro nível', 1, 'Nível 1 dentro de 2 desvios padrão em todos os exames.'], man: ['Ver o registro de manutenção e a lâmpada', 2, 'Manutenção em dia. Lâmpada com 900 horas; o limite é 2.000.'], rep: ['Repetir o controle do mesmo frasco', 8, 'Os mesmos valores.'] },
    { esp: ['Ver a fila', 1, '@fila', 1], ult: ['Ver se algo já foi liberado hoje', 1, 'Nada foi liberado desde o controle aprovado de ontem.'], urg: ['Perguntar se há urgência', 2, 'Uma do pronto atendimento, que pode esperar 40 minutos.'] }],
  causa: {
    reco: { certo: [1, 0, 0, 1], pre: ['Preparado hoje às 6h40. O volume de água não foi anotado.', 1], con: 'Aberto hoje. Os frascos de ontem acabaram.', niv: 'Nível 1, de outro frasco, preparado ontem: dentro de 2 desvios padrão.', esp: ['32 pacientes esperando a primeira corrida.', 1] },
    lote: { certo: [0, 1, 0, 1], rea: ['Reagente de creatinina de outro lote, aberto hoje às 6h30.', 1], cal: ['Creatinina: há 24 dias. Glicose e ureia: há 10 dias.', 1], niv: 'Nível 1: a creatinina também subiu. Glicose e ureia, na faixa.', esp: ['18 creatininas esperando a primeira corrida.', 1] },
    lamp: { certo: [0, 0, 1, 1], car: ['ALT e AST descendo um pouco por dia, há nove dias.', 1], niv: 'Nível 1: ALT e AST também baixas. Glicose na faixa.', man: ['Lâmpada com 2.140 horas; o limite é 2.000. O branco em 340 nm subiu.', 1], out: ['@tela', 1], esp: ['21 pacientes com enzimas pedidas.', 1] },
    alvo: { certo: [0, 1, 0, 1], pre: 'Preparado hoje às 6h30, 5,0 mL de água reagente, com assinatura.', rea: ['Controle de outro lote, a partir de hoje. Reagentes iguais aos de ontem.', 1], alv: ['O lote no frasco não é o mesmo que está cadastrado no sistema.', 1], niv: 'Nível 1: também fora, cada exame para um lado.', con: 'Aberto hoje, dentro da estabilidade.', esp: ['27 pacientes esperando a primeira corrida.', 1] } } },
chcm: {
  base: [
    { vol: ['Conferir tubo, volume e etiqueta', 1, 'Tubo roxo na marca. Nome e código conferem.'], inc: ['Inclinar o tubo devagar, contra a luz', 1, 'O sangue escorre liso pela parede.'], pls: ['Deixar decantar e olhar o plasma', 8, 'Amarelo-claro, transparente.'], col: ['Ler a ficha da coleta', 2, 'Coleta hoje, sem observações.'] },
    HEMA_L,
    { ala: ['Ler os alarmes desta amostra', 1, 'Nenhum alarme.'], out: ['Ver o resto do hemograma', 1, '@tela'], viz: ['Comparar com as amostras de antes e de depois', 2, 'CHCM entre 32 e 35 g/dL em todas.'], lam: ['Fazer e olhar a lâmina', 12, 'Hemácias de tamanho e cor normais.'], rep: ['Repetir esta amostra', 4, k => 'Deu ' + k + ' g/dL de novo.'] },
    { ant: ['Procurar resultados anteriores', 1, 'Nenhum hemograma anterior no sistema.'], ped: ['Ler o pedido', 1, 'Pedido de rotina.'], lig: ['Ligar para quem pediu', 5, 'O paciente está bem.'] }],
  causa: {
    lipe: { certo: [null, 0, 1, null], pls: ['Branco, leitoso.', 1], ala: ['Alarme: turvação na leitura da hemoglobina.', 1], ant: ['Na semana passada: triglicerídeos de 1.180 mg/dL.', 1] },
    crio: { certo: [null, 0, 1, 1], inc: ['Pequenos grumos vermelhos ficam na parede. O tubo está frio.', 1], ala: ['Alarme: VCM de 134 fL, acima do limite.', 1], lam: ['Hemácias agrupadas em cachos.', 1], ant: ['Há 3 meses: CHCM de 33,7 g/dL e 4,3 milhões de hemácias/µL.', 1], lig: 'Teve pneumonia há duas semanas. Está corado e sem cansaço.' },
    real: { certo: [0, 0, 0, 0], lam: 'Muitas hemácias pequenas, redondas, sem o centro claro.', ant: 'Há 5 meses: 36,9 g/dL.', ped: 'Esferocitose hereditária em acompanhamento.', lig: 'Mesmo quadro de sempre, sem queixa nova.' } } },
gaso: {
  base: [
    { ser: ['Olhar a seringa', 1, 'Vedada, sem ar, com volume suficiente.'], tem: ['Comparar as horas da coleta e da medida', 1, 'Medida 8 minutos depois da coleta.'], hep: ['Perguntar que seringa foi usada', 2, 'Seringa própria para gasometria, com heparina balanceada seca.'] },
    POC_L,
    { ala: ['Ler os alarmes do aparelho', 1, 'Nenhum alarme.'], out: ['Ver os outros resultados da mesma amostra', 1, '@tela'], ult: ['Ver a gasometria anterior, de outro paciente', 1, 'Coerente com o quadro daquele paciente.'], rep: ['Repetir a mesma seringa', 4, 'Praticamente o mesmo valor.'] },
    { oxi: ['Perguntar a saturação e o oxigênio em uso', 2, '97% no oxímetro, em ar ambiente.'], est: ['Perguntar como o paciente está', 2, 'Estável, corada, com pressão normal.'], lab: ['Comparar com os exames do laboratório', 2, 'Hemoglobina de hoje: 12,4 g/dL. Cálcio total de ontem, normal.'] }],
  causa: {
    bolh: { certo: [1, 0, 0, 1], ser: ['Sem tampa. Há uma bolha grande junto do êmbolo.', 1], oxi: ['86% no oxímetro, em ar ambiente.', 1], est: 'Respirando mais rápido que o normal.' },
    demo: { certo: [1, 0, 0, 1], tem: ['Medida 1 hora e 50 minutos depois da coleta. Ficou no balcão, sem gelo.', 1], rep: ['Um pouco mais alto que antes.', 1], est: ['Estável, corada, com pressão normal.', 1] },
    hepl: { certo: [1, 0, 0, 1], ser: ['Pouco sangue. O líquido do bico é transparente.', 1], hep: ['Seringa comum, preparada na hora com heparina do frasco.', 1], lab: ['Hemoglobina de hoje: 12,4 g/dL. Cálcio total de ontem, normal.', 1], est: 'Sem cãibras nem formigamento.' },
    real: { certo: [0, 0, 0, 0], oxi: '84% no oxímetro, em ar ambiente.', est: 'Com muita falta de ar.' } } },
gluc: {
  base: [
    { ded: ['Perguntar como o dedo foi preparado', 1, 'Lavado com água e sabão e bem seco.'], got: ['Perguntar como a gota foi colhida', 1, 'Gota cheia, sem apertar o dedo.'], ide: ['Conferir de quem é a medida', 1, 'Leito, nome e hora conferem.'] },
    { tir: ['Abrir o frasco de tiras', 1, 'Aberto há 3 semanas, com data no rótulo e tampa firme. No prazo.'], ctl: ['Passar a solução controle', 3, 'Dentro da faixa impressa no frasco.'], lot: ['Comparar o lote da tira com o aparelho', 1, 'Confere.'] },
    { mem: ['Ver a memória do aparelho', 2, 'Cada paciente com um valor, sem padrão.'], lim: ['Ler os limites do aparelho na instrução de uso', 2, 'Glicose de 20 a 600 mg/dL. Hematócrito de 20% a 65%.'], out: ['Comparar com a glicose do laboratório', 2, '@tela'], rep: ['Repetir a medida, pelo mesmo procedimento', 2, k => 'Deu ' + (+k + 4) + ' mg/dL.'] },
    { est: ['Perguntar como o paciente está', 2, 'Bem, sem sede e sem outros sintomas.'], ped: ['Ler o prontuário', 2, 'Sem diagnóstico de diabetes.'], hto: ['Ver o último hemograma', 1, 'De ontem: hematócrito de 38%.'] }],
  causa: {
    tira: { certo: [0, 1, null, 1], tir: ['Sem data de abertura no rótulo. A tampa não fecha. A equipe acha que faz uns 5 meses.', 1], ctl: ['Fora da faixa impressa no frasco. Repetida: fora de novo.', 1], mem: ['Os três pacientes anteriores da enfermaria também passaram de 190 mg/dL.', 1], est: ['Bem, sem sede e sem outros sintomas.', 1] },
    dedo: { certo: [1, 0, 0, 1], ded: ['Estava descascando uma laranja. Passaram só um algodão.', 1], out: ['@tela', 1], est: ['Bem, sem sede e sem outros sintomas.', 1] },
    anem: { certo: [0, 0, 1, 1], tela: k => [['Glicose no laboratório', '112 mg/dL', '70 a 99']], lim: ['Glicose de 20 a 600 mg/dL. Hematócrito de 20% a 65%.', 1], hto: ['De ontem: hematócrito de 17%.', 1], ped: 'Internação por anemia. Transfusão pedida.', est: ['Cansada, sem sede e sem outros sintomas.', 1] },
    real: { certo: [0, 0, 0, 0], est: 'Com muita sede, vômitos e respiração rápida.', ped: 'Diabetes tipo 1. Sem insulina desde ontem.' } } },
trap: {
  tit: ['Coleta e aplicação', 'Kit, tampão e conservação', 'O teste', 'Registro e contato'],
  perg: [['Coleta e aplicação seguiram a instrução de uso?', ['Seguiram', 'Não seguiram']], ['O kit está conforme para uso?', ['Conforme', 'Não conforme']], ['A leitura do teste é válida?', ['Válida', 'Inválida']], ['Os dados clínicos do paciente estão completos?', ['Completos', 'Incompletos']]],
  agora: ['Comece pela coleta e pela aplicação, na triagem', 'Siga para o kit', 'Veja o teste de perto', 'Siga para o registro, no computador'],
  base: [
    { swa: ['Perguntar como o swab foi colhido', 1, 'Nas duas narinas, com as voltas que a instrução pede.'], got: ['Perguntar quantas gotas foram aplicadas', 1, 'Quatro gotas, contadas.'], ide: ['Conferir de quem é o cassete', 1, 'Nome e hora escritos no cassete conferem.'] },
    { ins: ['Ler a instrução de uso do kit', 2, 'Quatro gotas. Kit em temperatura ambiente. Ler aos 15 minutos, sem valor depois de 20.'], kit: ['Ler a caixa: lote, validade e conservação', 1, 'No prazo, guardada na temperatura indicada.'], tam: ['Olhar os lotes do cassete e do tampão', 1, 'O mesmo lote nos dois.'], tmp: ['Perguntar de onde o kit saiu', 1, 'Fora da geladeira desde as 6h.'] },
    { cas: ['Olhar o cassete de perto', 1, 'Janela limpa, fundo claro.'], tem: ['Ver a hora da aplicação e a da leitura', 1, 'Lido aos 15 minutos.'], ant: ['Ver os testes feitos antes deste', 1, 'Os anteriores têm a linha C nítida.'] },
    { sin: ['Perguntar os sintomas do paciente', 2, 'Febre e tosse há dois dias.'], ped: ['Ler o motivo do teste', 1, 'Avaliação de sintomas.'], exp: ['Perguntar o que vai ser decidido com o resultado', 2, 'Se pode ou não voltar ao trabalho.'] }],
  causa: {
    semc: { certo: [1, 0, 1, null], got: ['Duas gotas. O frasco estava no fim.', 1], cas: ['Uma linha na posição T. Na posição C, nada.', 1] },
    tard: { certo: [0, 0, 1, null], tem: ['Aplicado há 55 minutos. Na folha, a leitura dos 15 minutos: só a linha C.', 1], cas: 'Linha C nítida. Na posição T, uma linha bem fraca.', sin: 'Nenhum sintoma.', ped: 'Um colega de trabalho adoeceu.' },
    frio: { certo: [0, 1, 1, null], tmp: ['Saiu da geladeira e foi aberto na mesma hora.', 1], cas: ['Linha C quase sumindo.', 1], ant: ['Nos dois anteriores, a linha C também está fraca.', 1], sin: 'Febre desde ontem. Outras duas pessoas esperam com febre.' },
    mist: { certo: [0, 1, 1, null], tam: ['Um lote no cassete, outro no frasco de tampão.', 1], cas: ['O líquido correu torto. O fundo ficou rosado.', 1], ant: ['O anterior também manchou.', 1], sin: 'Tosse e dor no corpo.' } } },
urin: {
  base: [
    { hor: ['Comparar as horas da coleta e da chegada', 1, 'Colhida há 35 minutos.'], fra: ['Perguntar como foi colhida e em que frasco', 2, 'Jato médio, em frasco próprio.'], vis: ['Olhar a urina', 1, 'Amarela, um pouco turva.'] },
    { pot: ['Olhar o pote de tiras', 1, 'No prazo, bem fechado, com o dessecante.'], ctl: ['Passar os controles positivo e negativo', 4, 'Os dois deram o esperado.'], lot: ['Ver se o lote de tiras mudou', 1, 'O mesmo há 12 dias.'] },
    { viz: ['Ver as urinas de antes e de depois', 2, 'Nitrito negativo nas outras.'], out: ['Ver o resto da tira e o sedimento', 6, '@tela'], rep: ['Repetir a tira na mesma urina', 2, 'Nitrito positivo de novo.'] },
    { sin: ['Perguntar se o paciente tem sintomas', 3, 'Sem ardor e sem febre.'], ped: ['Ler o pedido', 1, 'Check-up.'], uro: ['Ver se há urocultura pedida', 1, 'Não há.'] }],
  causa: {
    para: { certo: [1, 0, 0, 1], hor: ['Colhida ontem às 19h, em casa. Chegou hoje às 7h, sem gelo.', 1], vis: 'Amarela, bem turva.', sin: ['Sem ardor e sem febre.', 1] },
    umid: { certo: [0, 1, 1, 1], pot: ['No prazo, mas sem a tampa. Ficou assim desde a noite.', 1], ctl: ['O positivo deu positivo. O negativo também.', 1], viz: ['As cinco últimas deram nitrito positivo.', 1], vis: 'Amarela, límpida.', sin: ['Sem ardor e sem febre. As outras quatro também.', 1] },
    real: { certo: [0, 0, 0, 0], sin: 'Ardor para urinar e febre desde ontem.', ped: 'Suspeita de infecção urinária.', uro: 'Sim, colhida junto, antes do antibiótico.' } } },
leuc: {
  base: [
    { inv: ['Inclinar o tubo e olhar contra a luz', 1, 'Escorre livre, sem coágulo.'], vol: ['Conferir volume e etiqueta', 1, 'Cheio até a marca. Nome e código conferem.'], hor: ['Ver a hora da coleta', 1, 'Colhido há 1 hora.'] },
    HEMA_L,
    { ala: ['Ler os alarmes desta amostra', 1, 'Leucócitos altos.'], lam: ['Fazer e olhar a lâmina', 8, 'Leucócitos em número compatível com a contagem.'], fila: ['Ver a amostra que passou antes', 1, 'Outro paciente, 7,2 mil/µL.'], rep: ['Repetir a amostra', 4, k => 'Deu ' + k + ' mil/µL outra vez.'] },
    { ant: ['Procurar resultados anteriores', 1, 'Há 5 meses, 6,9 mil/µL.'], ped: ['Ler o pedido', 1, 'Check-up.'], lig: ['Ligar para o paciente ou para quem pediu', 5, 'Está bem, sem febre.'] }],
  causa: {
    eritro: { certo: [0, 0, 1, 1], ala: ['Interferência na contagem de leucócitos.', 1], lam: ['Muitas células vermelhas com núcleo: 60 para cada 100 leucócitos.', 1], ped: ['Doença falciforme, em crise.', 1], ant: ['Há 2 meses, 14 mil/µL.', 1], lig: 'Internado, com dor. Sem febre.' },
    arras: { certo: [0, 0, 1, 1], lam: ['Poucos leucócitos. Incompatível com a contagem.', 1], fila: ['Outro paciente, 318 mil/µL. Passou logo antes.', 1], rep: ['Deu 7,9 mil/µL.', 1], ant: ['Há 5 meses, 6,9 mil/µL.', 1], lig: ['Está bem, sem febre.', 1] },
    real: { certo: [0, 0, 0, 0], lam: 'Predomínio de células grandes, jovens, com nucléolo.', ped: 'Cansaço e manchas roxas há duas semanas.', lig: 'Febre desde ontem. A gengiva sangra.', ant: 'Nenhum hemograma anterior.' } } },
tprr: {
  base: [
    { inv: ['Inclinar o tubo devagar', 1, 'Escorre livre, sem coágulo.'], vol: ['Conferir o volume até a marca', 1, 'Na marca.'], fic: ['Ler a ficha da coleta', 2, 'Punção no braço, sem dificuldade. Citrato a 3,2%.'] },
    { ctl: ['Abrir os controles de TP', 2, 'Dois níveis às 7h, dentro de 2 desvios padrão.'], rea: ['Conferir a tromboplastina: lote, validade e ISI', 2, 'No prazo. O ISI cadastrado é o do lote.'], mis: ['Olhar o frasco em uso', 1, 'Líquido uniforme.'], ctr: ['Passar o controle de TP agora', 6, 'Dois níveis dentro da faixa.'] },
    { ala: ['Ler os alarmes desta amostra', 1, 'Nenhum alarme.'], viz: ['Comparar com os outros TP da corrida', 2, 'Na faixa habitual de cada paciente.'], out: ['Ver o resto do coagulograma', 1, '@tela'], rep: ['Repetir esta amostra', 6, k => 'Deu ' + k + ' de novo.'] },
    { med: ['Procurar medicamentos no pedido', 1, 'Nenhum anticoagulante.'], ant: ['Procurar resultados anteriores', 1, 'Há um ano, INR de 1,0.'], lig: ['Ligar para o paciente ou para quem pediu', 5, 'Pré-operatório. Sem nenhum sangramento.'] }],
  causa: {
    coag: { certo: [1, 0, 0, 1], inv: ['Um fio escuro acompanha o plasma quando o tubo inclina.', 1], fic: 'Punção demorada, com troca de agulha. Citrato a 3,2%.', out: ['@tela', 1], ant: ['Há um ano, INR de 1,0.', 1], lig: ['Pré-operatório. Sem nenhum sangramento.', 1] },
    reag: { certo: [0, 1, 1, 1], mis: ['Depósito no fundo. O agitador do frasco está desligado.', 1], ctr: ['Os dois níveis acima de +3 desvios padrão.', 1], viz: ['Todos os TP da última hora estão mais longos.', 1], ant: ['Há um ano, INR de 1,0.', 1], lig: ['Pré-operatório. Sem nenhum sangramento.', 1] },
    real: { certo: [0, 0, 0, 0], med: 'Varfarina há 3 anos. Começou um antibiótico na semana passada.', ant: 'Há um mês, INR de 2,7.', lig: 'A gengiva sangra desde ontem.' } } },
crea: {
  base: [
    { sor: ['Olhar o soro no tubo', 1, 'Amarelo-claro, límpido.'], hor: ['Ver a hora da coleta', 1, 'Colhido há 50 minutos e já centrifugado.'], tub: ['Conferir tubo e etiqueta', 1, 'Tubo com gel. Nome e código conferem.'] },
    { ctl: ['Abrir os controles de creatinina', 2, 'Dois níveis dentro de 2 desvios padrão.'], cal: ['Conferir o calibrador: lote e valor digitado', 2, 'O valor digitado é o do rótulo.'], ifu: ['Ler a instrução de uso do reagente', 3, 'Método de Jaffé cinético. Corpos cetônicos em grande quantidade podem elevar o resultado.'] },
    { ala: ['Ler os alarmes desta amostra', 1, 'Nenhum alarme.'], viz: ['Comparar com as outras creatininas da corrida', 2, 'Na faixa habitual do setor.'], out: ['Ver os outros exames da mesma amostra', 1, '@tela'], rep: ['Repetir esta amostra', 8, k => 'Deu ' + k + ' mg/dL de novo.'] },
    { ant: ['Procurar resultados anteriores', 1, 'Há 4 meses, 0,8 mg/dL.'], ped: ['Ler o pedido', 1, 'Check-up.'], lig: ['Ligar para o paciente ou para quem pediu', 5, 'Está bem, sem nenhuma queixa.'] }],
  causa: {
    ceto: { certo: [null, 0, null, 1], ped: ['Pronto atendimento. Diabetes tipo 1, com cetoacidose.', 1], out: ['@tela', 1], lig: ['Respiração rápida e hálito de fruta. Está urinando muito.', 1], ant: ['Há 4 meses, 0,8 mg/dL.', 1] },
    calb: { certo: [0, 1, 1, 1], ctl: ['Os dois níveis acima de +3 desvios padrão desde a calibração.', 1], cal: ['Lote novo, calibrado hoje. No rótulo, 2,04. Na tela, 4,02.', 1], viz: ['Todas perto do dobro do habitual.', 1], ant: ['Há 4 meses, 0,9 mg/dL.', 1], lig: ['Está bem, sem nenhuma queixa.', 1] },
    real: { certo: [0, 0, 0, 0], ant: 'Há 3 meses, 4,1 mg/dL. Há um ano, 2,6.', ped: 'Doença renal crônica.', lig: 'Inchaço, enjoo e quase não urina há dois dias.' } } },
prou: {
  base: [
    { hor: ['Comparar as horas da coleta e da chegada', 1, 'Colhida há 40 minutos.'], fra: ['Perguntar como foi colhida e em que frasco', 2, 'Jato médio, em frasco próprio.'], vis: ['Olhar a urina', 1, 'Amarela, límpida.'] },
    { pot: ['Olhar o pote de tiras', 1, 'No prazo, bem fechado.'], ctl: ['Passar os controles positivo e negativo', 4, 'Os dois deram o esperado.'], ifu: ['Ler a instrução de uso das tiras', 3, 'Urina muito alcalina pode dar proteína falsamente positiva.'] },
    { olho: ['Ler a mesma tira a olho', 1, 'Igual à leitora.'], viz: ['Ver as urinas de antes e de depois', 2, 'Proteína negativa nas outras.'], out: ['Ver o resto da tira e o sedimento', 6, '@tela'], lim: ['Conferir a limpeza da leitora', 1, 'Limpa ontem, no fim da rotina.'] },
    { sin: ['Perguntar se o paciente tem sintomas', 3, 'Nenhum.'], ped: ['Ler o pedido', 1, 'Check-up.'], ant: ['Procurar resultados anteriores', 1, 'Há um ano, proteína negativa.'] }],
  causa: {
    alca: { certo: [null, 0, null, 1], out: ['@tela', 1], ped: ['Acompanhamento. Usa um medicamento que alcaliniza a urina.', 1], ant: ['Há um ano, proteína negativa.', 1] },
    suja: { certo: [0, 1, 1, 1], ctl: ['O positivo deu certo. O negativo saiu com proteína 1+.', 1], olho: ['A olho, negativa. Na leitora, 2+.', 1], viz: ['Seis seguidas com proteína.', 1], lim: ['Último registro há 11 dias.', 1], ant: ['Há um ano, proteína negativa.', 1] },
    real: { certo: [0, 0, 0, 0], vis: 'Amarela, com espuma que não desfaz.', sin: 'Rosto inchado de manhã há uma semana.', ped: 'Investigação de inchaço.', ant: 'Nenhum exame anterior.' } } },
negt: {
  tit: ['Coleta e aplicação', 'Kit, tampão e conservação', 'O teste', 'Registro e contato'],
  perg: [['Coleta e aplicação seguiram a instrução de uso?', ['Seguiram', 'Não seguiram']], ['O kit está conforme para uso?', ['Conforme', 'Não conforme']], ['A leitura do teste é válida?', ['Válida', 'Inválida']], ['O resultado exclui a infecção neste paciente?', ['Exclui', 'Não exclui']]],
  agora: ['Comece pela coleta e pela aplicação, na triagem', 'Siga para o kit', 'Veja o teste de perto', 'Siga para o registro, no computador'],
  base: [
    { swa: ['Perguntar como o swab foi colhido', 1, 'Nas duas narinas, com as voltas que a instrução pede.'], got: ['Perguntar quantas gotas foram aplicadas', 1, 'Quatro gotas, contadas.'], ide: ['Conferir de quem é o cassete', 1, 'Nome e hora escritos no cassete conferem.'] },
    { ins: ['Ler a instrução de uso do kit', 2, 'Quatro gotas. Ler aos 15 minutos. Mais sensível nos primeiros dias de sintomas.'], kit: ['Ler a caixa: lote, validade e conservação', 1, 'No prazo, guardada na temperatura indicada.'], tam: ['Olhar os lotes do cassete e do tampão', 1, 'O mesmo lote nos dois.'] },
    { cas: ['Olhar o cassete de perto', 1, 'Linha C nítida. Na posição T, nada.'], tem: ['Ver a hora da aplicação e a da leitura', 1, 'Lido aos 15 minutos.'], ant: ['Ver os testes feitos antes deste', 1, 'Um reagente e dois não reagentes, com a linha C nítida.'] },
    { sin: ['Perguntar os sintomas e desde quando', 2, 'Febre e tosse há dois dias.'], con: ['Perguntar se houve contato', 2, 'O filho teve o teste reagente anteontem.'], exp: ['Perguntar o que vai ser decidido com o resultado', 2, 'Se pode visitar a mãe, de 84 anos.'] }],
  causa: {
    swab: { certo: [1, 0, 0, 1], swa: ['Ele se assustou. O swab entrou só na ponta de uma narina e saiu.', 1], sin: ['Febre e tosse há dois dias.', 1], con: ['O filho teve o teste reagente anteontem.', 1] },
    ante: { certo: [0, 0, 1, 1], tem: ['Lido aos 5 minutos. O cassete já foi para o descarte.', 1], sin: ['Febre e tosse há dois dias.', 1], con: ['O filho teve o teste reagente anteontem.', 1] },
    jane: { certo: [0, 0, 0, 1], sin: ['Começou há 11 dias. A febre passou, ficou a tosse.', 1], con: ['O filho teve o teste reagente há duas semanas.', 1] } } },
kgas: {
  base: [
    { col: ['Perguntar como foi a coleta', 2, 'Punção rápida, sem dificuldade.'], hor: ['Comparar as horas da coleta e da medida', 1, 'Medida 6 minutos depois da coleta.'], ser: ['Olhar a seringa', 1, 'Tampada, sem bolha, volume certo.'] },
    { car: ['Conferir o cartucho: validade e conservação', 2, 'No prazo. Caixa guardada entre 2 e 8 °C.'], ctl: ['Passar o controle agora', 5, 'Dois níveis dentro da faixa.'], lot: ['Ver se algum lote mudou nesta semana', 1, 'Nenhum lote mudou.'] },
    { ala: ['Ler as mensagens do equipamento', 1, 'Nenhuma. Este equipamento não mede hemólise.'], out: ['Ver os outros resultados do cartucho', 1, '@tela'], viz: ['Ver as medidas anteriores do aparelho', 2, 'Coerentes, de outros pacientes.'], cen: ['Centrifugar o resto da seringa e olhar o plasma', 6, 'Plasma amarelo-claro.'] },
    { ant: ['Procurar resultados anteriores', 1, 'Ontem, no soro, 4,1 mEq/L.'], pac: ['Perguntar como o paciente está', 2, 'Estável, sem fraqueza. O traçado do coração está normal.'], fun: ['Ver a função dos rins', 1, 'Creatinina de 0,9 mg/dL.'] }],
  causa: {
    hemo: { certo: [1, 0, null, 1], col: ['Veia difícil. Puxaram o êmbolo com força, com agulha fina.', 1], cen: ['Plasma vermelho.', 1], ant: ['Ontem, no soro, 4,1 mEq/L.', 1], pac: ['Estável, sem fraqueza. O traçado do coração está normal.', 1] },
    cart: { certo: [0, 1, 1, 1], car: ['No prazo, mas a caixa passou o fim de semana na bancada, a 31 °C.', 1], ctl: ['Os dois níveis fora da faixa.', 1], viz: ['Os cinco últimos com potássio acima de 6.', 1], ant: ['Ontem, no soro, 4,1 mEq/L.', 1], pac: ['Estável, sem fraqueza. O traçado do coração está normal.', 1] },
    real: { certo: [0, 0, 0, 0], ant: 'Ontem, no soro, 5,9 mEq/L.', pac: 'Muito fraco. O traçado do coração mudou.', fun: 'Creatinina de 8,2 mg/dL. Faltou à diálise.' } } },
/* 29/dez/2026: '@ca2' e '@ca1' desenham a carta de controle da causa sorteada (rotina.js). Os dias do texto são os dias da carta */
cart: {
  tit: ['Frasco do controle', 'Carta de controle, lotes e calibração', 'Analisador de bioquímica', 'Pacientes e controle externo'],
  perg: [['O frasco do controle está adequado para uso?', ['Adequado', 'Inadequado']], ['Lotes, calibração e valores-alvo estão conformes?', ['Conformes', 'Não conformes']], ['O equipamento funciona normalmente?', ['Funciona', 'Não funciona']], ['Os resultados dos pacientes mudaram junto com o controle?', ['Não mudaram', 'Mudaram']]],
  agora: ['Comece pelo frasco do controle, na triagem', 'Siga para a carta de controle, os lotes e a calibração', 'Siga para o equipamento', 'Veja os pacientes e o controle externo, no computador'],
  base: [
    { pre: ['Ler a etiqueta do frasco do nível 2', 1, 'Preparado no dia 18, com pipeta volumétrica. Hoje é dia 20. A instrução de uso permite 5 dias na geladeira.'], vis: ['Olhar o frasco', 1, 'Líquido homogêneo, sem espuma e sem pó no fundo.'], con: ['Ver como ele é guardado entre os usos', 1, 'Na geladeira, com a tampa bem fechada.'] },
    { ca2: ['Abrir a carta de controle do nível 2', 2, '@ca2'], ca1: ['Abrir a carta de controle do nível 1', 2, '@ca1'], mud: ['Ver o que mudou nesses 20 dias: lotes, frascos e calibração', 2, 'Mesmos lotes de reagente, calibrador e controle. Nenhuma calibração nesses 20 dias; a última está no prazo.'], alv: ['Ver de onde vieram a média e o desvio padrão', 2, 'Calculados aqui, com 20 resultados deste lote de controle.'], lan: ['Passar o controle com outro frasco de reagente', 8, k => 'Frasco fechado, do mesmo lote de reagente: ' + menos(k) + ' DP.'] },
    { ala: ['Ler os alarmes', 1, 'Nenhum alarme no equipamento.'], out: ['Ver os outros exames do mesmo frasco de controle', 1, '@tela'], man: ['Ver o registro de manutenção e a lâmpada', 2, 'Manutenção em dia. Lâmpada com 900 horas; o limite é 2.000.'], rep: ['Repetir o controle do mesmo frasco', 8, k => 'Deu ' + menos(k) + ' DP.'] },
    { med: ['Comparar a mediana dos pacientes com a do mês passado', 3, 'Colesterol: 184 mg/dL no mês passado, 183 mg/dL nos últimos dez dias.'], cex: ['Ver a última rodada do controle externo', 2, 'Colesterol aprovado no mês passado, perto da média do grupo.'], fil: ['Ver a fila de hoje', 1, '@fila'] }],
  causa: {
    cali: { certo: [0, 1, 0, 1], ca2: ['@ca2', 1], ca1: ['@ca1', 1], mud: ['Dia 11: colesterol calibrado, com calibrador preparado em proveta. Lotes de reagente, calibrador e controle, os mesmos.', 1], med: ['Colesterol: 184 mg/dL no mês passado, 192 mg/dL nos últimos dez dias.', 1], fil: '22 colesteróis esperando.' },
    lote: { certo: [0, 1, 0, 1], ca2: ['@ca2', 1], ca1: ['@ca1', 1], mud: ['Dia 11: reagente de colesterol de lote novo, calibrado no mesmo dia. Calibrador preparado com pipeta volumétrica. Calibração aceita.', 1], lan: ['Com um frasco do lote anterior, que ainda estava na geladeira: −0,1 DP.', 1], med: ['Colesterol: 184 mg/dL no mês passado, 192 mg/dL nos últimos dez dias.', 1], fil: '26 colesteróis esperando.' },
    medi: { certo: [0, 1, 0, 0], ca2: ['@ca2', 1], ca1: ['@ca1', 1], mud: ['Dia 1: controle de lote novo. Reagente, calibrador e calibração, os mesmos de antes. O aviso se repete desde o dia 10.', 1], alv: ['Copiados da bula do controle, no dia em que o lote chegou.', 1], fil: '19 colesteróis esperando.' },
    evap: { certo: [1, 0, 0, 0], pre: ['Preparado no dia 9, com pipeta volumétrica. Hoje é dia 20. A instrução de uso permite 5 dias na geladeira.', 1], vis: ['Líquido homogêneo. Há uma crosta seca na borda do frasco.', 1], con: ['Fica na bancada a manhã inteira, com a tampa só apoiada.', 1], out: ['@tela', 1], fil: '24 colesteróis esperando.' } } }
};
})();
