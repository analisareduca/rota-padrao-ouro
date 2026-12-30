/* Caso do dia por etapas (28/dez/2026). Chave: título do caso. p: só o problema. k: verificações de amostra, reagentes e controles, equipamento, paciente e histórico.
   Tudo o que está no texto completo do caso (campo x, usado no estudo em PDF) aparece aqui como achado, sem interpretação. */
window.CASO_ETAPAS = {
'Coagulograma alterado em quem está bem': { p: 'Pré-operatório de hérnia, mulher saudável. TTPa de 20 s (valor de referência: 25 a 35) e fibrinogênio de 128 mg/dL (valor de referência: 200 a 400). Já se fala em CIVD.', k: [
  [['Olhar os dois tubos', 'Azul e roxo com volume certo. Nenhum coágulo à vista.'], ['Ler a ficha da coleta', 'Coleta demorada, com seringa. Os dois tubos saíram da mesma punção.']],
  [['Abrir os controles de hoje', 'Dentro da faixa aceitável, na coagulação e na hematologia.'], ['Conferir os reagentes', 'Mesmos lotes, no prazo.']],
  [['Ver o INR da mesma amostra', '1,1 (valor de referência: 0,8 a 1,2).'], ['Abrir o hemograma do tubo roxo', '78.000 plaquetas/µL (valor de referência: 150.000 a 450.000).']],
  [['Perguntar sobre a paciente', 'Bem, sem nenhum sangramento.'], ['Ler o pedido', 'Risco cirúrgico, sem outra informação.']]] },
'PSA livre baixo só num posto': { t: 'PSA livre baixo em doze homens', p: 'Doze homens vieram com a relação PSA livre/total mais baixa: mediana de 14%, contra 19% no mês passado. Quanto menor a relação, maior a suspeita de câncer. Os laudos estão retidos.', k: [
  [['Ver de onde vieram os doze', 'Todos do mesmo posto.'], ['Refazer o caminho dos tubos', 'Há 10 dias, a van passa só na manhã seguinte. Os tubos com gel ficam na bancada do posto.'], ['Olhar os soros', 'Límpidos, com volume suficiente.']],
  [['Abrir os controles do PSA', 'PSA total e PSA livre dentro.'], ['Conferir o lote do reagente', 'O mesmo do mês passado, no prazo.']],
  [['Ler os alarmes', 'Nenhum.'], ['Comparar com os outros postos', 'Mediana de 19%, no mesmo equipamento.']],
  [['Comparar o PSA total', 'Igual ao do mês passado.'], ['Ver o perfil dos doze', 'Idades variadas, sem mudança no tipo de paciente.']]] },
'Infecção urinária com cultura negativa': { p: 'Mulher de 26 anos, com disúria há 2 dias. A urina rotina veio com 350.000 leucócitos/mL (valor de referência: até 10.000). A urocultura não teve crescimento bacteriano em 48 horas.', k: [
  [['Conferir se é a mesma urina', 'Sim, o mesmo frasco para os dois exames.'], ['Ver quando a urina foi semeada', 'Logo depois da coleta.'], ['Ler a ficha da coleta', 'O campo “medicamentos em uso” está em branco.']],
  [['Ver o controle do meio de cultura', 'A cepa de controle cresceu no mesmo lote do meio de cultura.'], ['Conferir as tiras de urina', 'No prazo, com os controles aprovados.']],
  [['Ver as outras uroculturas do dia', 'Cresceram normalmente, na mesma estufa.'], ['Ver o resto da urina rotina', 'Nitrito positivo.']],
  [['Perguntar dos sintomas', 'A disúria começou há 2 dias. Hoje está um pouco melhor.'], ['Procurar exames anteriores', 'Nenhuma urocultura no sistema.']]] },
'Beta-hCG que não dobrou em 48 horas': { p: 'Gestante de 5 semanas: beta-hCG de 2.060 mUI/mL na quinta e de 2.680 no sábado (não gestante: abaixo de 5). Com esse valor inicial, o aumento mínimo esperado em 48 horas é de 40%. A equipe do pré-natal já considera perda da gestação.', k: [
  [['Conferir as duas amostras', 'Mesmo tipo de tubo, soros límpidos, identificação certa.'], ['Ver se os soros ainda existem', 'Os dois. O laboratório guarda por 7 dias.']],
  [['Abrir os controles de quinta e de sábado', 'Dentro da faixa aceitável, nos dois dias.'], ['Conferir os reagentes', 'Dentro da validade. O kit de quinta e o de sábado são de fabricantes diferentes.']],
  [['Ver em que equipamento cada amostra rodou', 'O laboratório trocou de equipamento na sexta.'], ['Abrir a comparação entre os dois', 'Aprovada, com correlação de 0,99.']],
  [['Perguntar da paciente', 'Sem dor e sem sangramento.'], ['Conferir o intervalo entre as coletas', '48 horas.']]] },
'Leucócitos altos e oxigênio baixo': { p: 'A gasometria arterial de um paciente internado deu pO2 de 43 mmHg (valor de referência: 80 a 100). Ele está lúcido e sem dispneia.', k: [
  [['Olhar a seringa', 'Vedada, sem bolha. O sangue entrou na seringa de forma pulsátil, como esperado na punção arterial.'], ['Ver o tempo e a temperatura', 'Analisada em 9 minutos, em temperatura ambiente, dentro da rotina.']],
  [['Abrir os controles da gasometria', 'Dentro da faixa aceitável, nos três níveis.'], ['Conferir a calibração', 'Automática, aceita há 30 minutos.']],
  [['Ler os alarmes', 'Nenhum.'], ['Ver a gasometria anterior, de outro paciente', 'Coerente com o quadro dele.']],
  [['Perguntar a saturação no oxímetro', 'Saturação de 96% no oxímetro de pulso.'], ['Abrir o hemograma de hoje', 'Leucócitos de 286.000/µL (valor de referência: 4.000 a 11.000).'], ['Ler o motivo da internação', 'Leucemia.']]] },
'Lipase alta em quem não sente dor': { p: 'Laboratório Vitta: nesta semana, 6 pacientes sem dor abdominal vieram com lipase entre 390 e 560 U/L (valor de referência: até 60).', k: [
  [['Perguntar como estão os soros', 'Límpidos, com volume suficiente.'], ['Pedir a repetição das seis, sem outros testes na mesma corrida', 'Todas abaixo de 50 U/L.']],
  [['Perguntar dos controles', 'Dentro da faixa aceitável, nos dois níveis.'], ['Perguntar do reagente da lipase', 'O frasco foi trocado, e o teste, recalibrado. As lipases continuaram altas.']],
  [['Perguntar o que já foi trocado', 'A agulha de amostra, na segunda.'], ['Pedir o registro da ordem dos testes', 'As seis rodaram logo depois de um teste de triglicerídeos.']],
  [['Perguntar da amilase dos seis', 'Normal em todos.'], ['Perguntar se têm algo em comum', 'Nada: médicos, idades e dias diferentes.']]] },
'VDRL não reagente com teste rápido reagente': { p: 'Gestante de 14 semanas. O teste rápido treponêmico deu reagente, e o VDRL do mesmo soro, não reagente (valor de referência dos dois: não reagente).', k: [
  [['Conferir o soro', 'Límpido, inativado, com identificação certa.'], ['Ver se é a mesma amostra', 'Sim, o mesmo tubo nos dois testes.']],
  [['Abrir os controles do VDRL', 'Dentro da faixa aceitável.'], ['Conferir o antígeno', 'No prazo, na temperatura indicada.']],
  [['Conferir o agitador', 'Rotação e tempo conforme a instrução de uso.'], ['Ler a planilha da bancada', 'Um único resultado de VDRL por paciente, sem registro da diluição usada.']],
  [['Perguntar sobre sinais', 'Lesões maculares nas palmas das mãos.'], ['Perguntar sobre tratamento', 'Nunca tratou sífilis.']]] },
'Infecção urinária com bilirrubina na fita': { p: 'Pronto atendimento: mulher de 34 anos, com ardência ao urinar há 3 dias. A tira reagente de urina marcou bilirrubina 2+ (valor de referência: negativa).', k: [
  [['Olhar a urina', 'Laranja forte.'], ['Ler a ficha da coleta', '“Tomando medicamento para a ardência, comprado sem receita.”']],
  [['Abrir os controles da tira reagente', 'Dentro da faixa aceitável, nos dois níveis.'], ['Conferir o frasco de tiras', 'Fechado e dentro da validade.']],
  [['Ver os outros campos da tira', 'Cetonas 1+ e nitrito positivo (valor de referência: negativos). Urobilinogênio de 8 mg/dL (valor de referência: até 1).'], ['Ler os avisos do leitor', 'Cor atípica.'], ['Fazer o sedimento', '22 leucócitos por campo (valor de referência: até 5) e bactérias.']],
  [['Perguntar da paciente', 'Só a ardência. Sem febre e sem pele amarelada.'], ['Procurar exames anteriores', 'Nenhum no sistema.']]] },
'Hematócrito alto e glicose de 1.120': { p: 'Pronto-socorro: homem de 61 anos, com hematócrito de 51% (valor de referência: 40 a 50). A equipe médica suspeita de hemoconcentração.', k: [
  [['Conferir o tubo', 'Roxo, cheio, sem coágulo.'], ['Ver o tempo desde a coleta', '20 minutos.']],
  [['Abrir os controles da hematologia', 'Dentro da faixa aceitável, nos três níveis.'], ['Conferir o diluente', 'Mesmo lote, no prazo.']],
  [['Ver o resto do hemograma', 'Hemoglobina 15,1 g/dL (13,5 a 17,5), VCM 101 fL (80 a 100) e CHCM 29,6 g/dL (32 a 36).'], ['Olhar a lâmina', 'Hemácias normais, sem grumos.'], ['Ver como o equipamento mede', 'Impedância, com o sangue diluído.']],
  [['Procurar resultados anteriores', 'Há um mês, VCM de 89 fL.'], ['Abrir os outros exames da mesma hora', 'Glicose de 1.120 mg/dL (valor de referência em jejum: 70 a 99).']]] },
'Dengue grave com TTPa de 118 segundos': { p: 'UTI: mulher de 33 anos, com dengue grave e TTPa de 118 s (valor de referência: 25 a 35). A equipe médica avalia transfundir plasma.', k: [
  [['Conferir o tubo azul', 'Volume na marca indicada do tubo, sem coágulo.'], ['Perguntar como foi a coleta', 'Pelo cateter central, sem descarte. O cateter é mantido com heparina.']],
  [['Abrir os controles da coagulação', 'Dentro da faixa aceitável, nos dois níveis.'], ['Conferir o reagente', 'O mesmo lote de ontem, no prazo.']],
  [['Ver os outros exames da amostra', 'INR de 1,3 (0,8 a 1,2) e fibrinogênio de 290 mg/dL (200 a 400).'], ['Repetir a amostra', '117 s.']],
  [['Procurar o resultado de ontem', 'TTPa de 33 s.'], ['Ver a prescrição', 'Nenhuma heparina para tratamento.'], ['Abrir o hemograma', 'Plaquetas de 42.000/µL (150.000 a 450.000) e hematócrito de 49% (36 a 46).']]] },
'Colesterol alto e cálcio alto no mesmo dia': { p: 'Check-up: mulher de 52 anos, sem queixas. Colesterol total de 196 mg/dL (valor desejável: abaixo de 190) e cálcio de 10,4 mg/dL (valor de referência: 8,6 a 10,3).', k: [
  [['Olhar o soro', 'Límpido, com volume suficiente.'], ['Ler a ficha da coleta', 'Acesso venoso difícil. Coleta demorada, com a paciente abrindo e fechando a mão.']],
  [['Abrir os controles', 'Dentro da faixa aceitável, em todos os testes.'], ['Conferir lotes e calibração', 'Sem mudança neste mês.']],
  [['Ver os outros exames da amostra', 'Albumina 4,6 g/dL (3,5 a 5,2) e proteínas totais 7,6 g/dL (6,4 a 8,3). Glicose e creatinina normais.'], ['Comparar com os outros pacientes', 'Nenhum desvio na corrida.']],
  [['Procurar resultados anteriores', 'Há três meses: colesterol 182, cálcio 10,0, albumina 4,2 e proteínas 7,0. Glicose e creatinina iguais às de hoje.'], ['Perguntar sobre medicamentos em uso', 'Nenhum.']]] },
'Exame de urina com nitrito até no controle': { p: 'Há 4 dias, o controle normal da urina vem dando nitrito positivo (esperado: negativo). Há 38 urinas na fila.', k: [
  [['Olhar os frascos do controle', 'Líquidos, abertos há 21 dias. Passam a manhã na bancada.'], ['Ver como o controle é lido', 'A equipe despeja num tubo de coleta reaproveitado.']],
  [['Abrir o controle patológico', 'A glicose caiu de 250 para 100 mg/dL (aceitável: 250 a 500).'], ['Conferir as tiras', 'Frasco fechado, dentro da validade, mesmo lote.']],
  [['Ver a calibração do leitor', 'Em dia, aprovada.'], ['Ler os alarmes', 'Nenhum.']],
  [['Ver o nitrito dos pacientes', 'O mesmo percentual de positivos do mês.'], ['Comparar com o sedimento', 'As bactérias aparecem nos positivos.']]] },
'Teste rápido negativo em quem tem dengue': { p: 'Cliente: rede com três unidades de pronto atendimento. Em uma semana, 52 testes rápidos de dengue deram não reagente. Onze pacientes voltaram, e o RT-PCR confirmou dengue. O cliente quer trocar de marca.', k: [
  [['Perguntar como a amostra é colhida', 'Punção digital, com o volume indicado na instrução de uso.'], ['Perguntar há quantos dias havia febre', 'De 1 a 3 dias.']],
  [['Perguntar qual é o teste', 'De anticorpos, IgM e IgG.'], ['Perguntar do estoque', 'Entre 2 e 30 °C, no prazo.']],
  [['Perguntar da linha de controle', 'Aparece em todos.'], ['Perguntar do tempo de leitura', 'O da bula, com cronômetro.']],
  [['Perguntar quando os onze voltaram', 'No 4º ou 5º dia, com sinais de alarme.'], ['Perguntar o que o laudo dizia', '“Não reagente”, sem nenhuma nota.']]] },
'Cortisol alto em quem toma corticoide': { t: 'Cortisol alto e rosto arredondado', p: 'Mulher de 38 anos, com rosto arredondado e pressão alta. Cortisol de 31 µg/dL (valor de referência pela manhã: 6,2 a 19,4, conforme o método).', k: [
  [['Conferir tubo e horário', 'Soro límpido, colhido às 9h.'], ['Ler o cadastro', 'Prednisolona 40 mg por dia, às 7h, há 3 semanas.']],
  [['Abrir os controles', 'Dentro da faixa aceitável, nos dois níveis.'], ['Ver o tipo de ensaio', 'Imunoensaio competitivo.']],
  [['Repetir a amostra', '30 µg/dL.'], ['Ler os alarmes', 'Nenhum.']],
  [['Ler o pedido', 'A médica quer investigar excesso do hormônio.'], ['Perguntar quem receitou o medicamento', 'O pneumologista, para asma.']]] }
};
