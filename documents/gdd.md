<img src="assets/assets1/logointeli.png">



# GDD - Game Design Document - Módulo 1 - Inteli


## Mundo ao Olhar

#### Nomes dos integrantes do grupo

- <a href="https://www.linkedin.com/in/ana-clara-pelegrini-5855303b3/">Ana Pelegrini</a>
- <a href="https://www.linkedin.com/in/augusto-de-castro-cadena-259555401/">Augusto Cadena</a>
- <a href="https://www.linkedin.com/in/felipedreifus/">Felipe Dreifus</a> 
- <a href="https://www.linkedin.com/in/gabriel-gregory/">Gabriel Gregory</a> 
- <a href="https://www.linkedin.com/in/rafael-yto-00b5453b0/">Rafael Yto</a>
- <a href="https://www.linkedin.com/in/vinicius-correa-bonani/">Vinicius Bonani</a> 

## Sumário

[1. Introdução](#c1)

[2. Visão Geral do Jogo](#c2)

[3. Game Design](#c3)

[4. Desenvolvimento do jogo](#c4)

[5. Casos de Teste](#c5)

[6. Conclusões e trabalhos futuros](#c6)

[7. Referências](#c7)

<br>


# 1. Introdução (sprints 1 a 4) <a id="c1"></a>

## 1.1. Plano Estratégico do Projeto

### 1.1.1. Contexto da indústria (sprint 2)

O projeto está inserido na interseção entre educação digital inclusiva, tecnologia assistiva, indústria de hardware adaptativo e o mercado de serious games. Segundo a Organização Mundial da Saúde (OMS) e a Organização das Nações Unidas (ONU), mais de 1 bilhão de pessoas vivem com algum tipo de deficiência, e a demanda por recursos educacionais acessíveis cresce com o avanço da inclusão escolar. No Brasil, dados do IBGE mostram aumento da matrícula de estudantes com deficiência na rede regular, impulsionando a necessidade de soluções digitais acessíveis.

O mercado global de tecnologia assistiva — incluindo dispositivos como eye trackers, sensores de movimento e interfaces adaptativas — movimenta bilhões de dólares e cresce impulsionado por políticas públicas e inovação em hardware. Empresas como *Tobii* e *Microsoft* (com recursos de acessibilidade no *Windows* e *Xbox Adaptive Controller*) atuam nesse segmento, assim como desenvolvedores de software educacional inclusivo. Paralelamente, o setor de jogos educacionais expande-se com a gamificação e o design universal como tendências centrais.

Relatórios do Banco Mundial indicam que a inclusão digital é fator estratégico para desenvolvimento econômico. Na literatura acadêmica, autores como Tony Booth (*Index for Inclusion*) e pesquisas publicadas em periódicos sobre Educação Especial reforçam a necessidade de ambientes educacionais acessíveis desde a concepção (design universal). Assim, há convergência entre políticas públicas, inovação tecnológica e demanda social crescente, configurando um mercado competitivo e em expansão para jogos educacionais acessíveis voltados a crianças com deficiência visual e motora.

#### 1.1.1.1. Modelo de 5 Forças de Porter (sprint 2)

No que diz respeito à entrada de novos competidores, o projeto apresenta barreiras técnicas importantes, como a necessidade de conhecimento em acessibilidade, integração com tecnologia de eye tracker e desenvolvimento pedagógico alinhado ao currículo. Além disso, a validação com instituições como a Universidade Federal de São Paulo fortalece a proposta e aumenta a credibilidade da solução. Por outro lado, o desenvolvimento de jogos digitais é relativamente acessível, o que mantém a possibilidade de surgimento de novos competidores no mercado. Assim, a ameaça de novos entrantes é **média**.

Em relação aos fornecedores, existe uma dependência de tecnologias específicas, especialmente dispositivos de eye tracker e softwares de desenvolvimento. Como o número de fornecedores desse tipo de tecnologia ainda é limitado, eles possuem um poder de negociação moderado. Contudo, a busca por parcerias institucionais e a compatibilidade com diferentes dispositivos podem reduzir essa dependência ao longo do tempo. Desse modo, o poder de barganha dos fornecedores é **médio**.

Os principais clientes são escolas, universidades e instituições públicas, que geralmente possuem restrições orçamentárias e demandam evidências claras de eficácia pedagógica antes de adotar novas soluções. Como o número de compradores institucionais é relativamente limitado, seu poder de negociação tende a ser significativo, mesmo considerando que há poucas soluções especializadas disponíveis no mercado. Portanto, o poder de barganha dos clientes é **médio a alto**.

Em relação aos produtos substitutos, existem alternativas como plataformas educacionais tradicionais, materiais adaptados em PDF e jogos educativos convencionais. Entretanto, essas soluções não integram de forma completa acessibilidade visual, uso de eye tracker e conteúdo curricular em formato lúdico, o que reduz sua capacidade de substituir diretamente a proposta. Consequentemente, a ameaça de produtos substitutos é **média**.

Por fim, a rivalidade entre concorrentes é relativamente baixa, pois o nicho de jogos educacionais acessíveis com uso de eye tracker para o Ensino Médio ainda é pouco explorado. Embora existam concorrentes indiretos, como EdTechs e softwares de acessibilidade, há poucos players oferecendo uma proposta semelhante de forma integrada. Em síntese, a rivalidade entre concorrentes é **baixa a média**.

Referências na seção 7.

### 1.1.2. Análise SWOT (sprint 2)

<img src="assets/assets1/analiseswot.png">

A análise SWOT do projeto GeoFocus permite compreender de forma estruturada os fatores internos e externos que podem influenciar seu desenvolvimento e sua viabilidade. A partir dessa análise, é possível identificar elementos estratégicos que fortalecem a proposta do jogo, bem como limitações e riscos que precisam ser considerados ao longo do processo de desenvolvimento.

Entre as forças do projeto, destaca-se a parceria com a UNIFESP, uma instituição pública de ensino superior amplamente reconhecida por sua produção acadêmica e científica. Essa colaboração contribui diretamente para a legitimidade do projeto, ao mesmo tempo em que possibilita a obtenção de feedbacks técnicos frequentes durante o desenvolvimento. Esse acompanhamento fortalece a qualidade da proposta e aumenta as chances de alinhamento entre os objetivos educacionais do jogo e as demandas reais de seu público-alvo. Além disso, o GeoFocus apresenta um diferencial relevante ao ser concebido desde o início para usuários que utilizam eye tracker como principal forma de interação. Essa característica evidencia um posicionamento inovador dentro do campo dos jogos educacionais, uma vez que grande parte das plataformas digitais ainda não é projetada considerando esse tipo específico de tecnologia assistiva. A personalização completa dos ícones, ferramentas e elementos da interface para esse público também reforça a adequação do jogo às necessidades de acessibilidade e usabilidade.

No que se refere às fraquezas, observa-se que o projeto enfrenta limitações orçamentárias que podem restringir a expansão de suas funcionalidades ou a incorporação de tecnologias adicionais ao longo do desenvolvimento. Como se trata de um projeto acadêmico em fase inicial, os recursos disponíveis são limitados, o que exige uma priorização cuidadosa das etapas de implementação. Além disso, a continuidade do projeto depende em grande medida da validação dos orientadores e da instituição parceira. Embora essa validação seja fundamental para garantir qualidade e alinhamento acadêmico, ela também pode tornar o processo decisório mais dependente de avaliações externas, o que pode impactar o ritmo de desenvolvimento e a autonomia da equipe.

Em relação às oportunidades externas, o contexto educacional contemporâneo apresenta condições favoráveis para iniciativas como o GeoFocus. O crescimento do ensino híbrido e remoto, intensificado nos últimos anos, ampliou a demanda por ferramentas digitais que apoiem o processo de aprendizagem de forma interativa. Nesse cenário, jogos educacionais e recursos digitais que integrem conteúdo pedagógico com interatividade tendem a ganhar maior relevância. Paralelamente, políticas públicas voltadas à inclusão e à acessibilidade, bem como iniciativas institucionais de promoção de tecnologias assistivas no ambiente educacional, criam um ambiente propício para a adoção de soluções que busquem ampliar o acesso ao conteúdo escolar para estudantes com diferentes necessidades.

Por outro lado, também existem ameaças externas que podem impactar o potencial de implementação e disseminação do projeto. Um dos principais desafios é a possibilidade de resistência ou dificuldade de adoção em instituições educacionais que ainda não priorizam políticas de inclusão e acessibilidade em suas práticas pedagógicas. Além disso, projetos que dependem, direta ou indiretamente, de políticas públicas ou financiamento institucional podem sofrer impactos decorrentes de mudanças no cenário político ou na distribuição de recursos voltados à educação e à inovação. Dessa forma, a continuidade e expansão de iniciativas como o GeoFocus podem estar sujeitas a fatores externos que não estão diretamente sob o controle da equipe de desenvolvimento.

De maneira geral, a análise SWOT indica que o projeto apresenta bases conceituais sólidas e um posicionamento inovador no campo da educação digital acessível. Entretanto, sua consolidação dependerá da capacidade de aproveitar as oportunidades existentes no cenário educacional contemporâneo, ao mesmo tempo em que busca mitigar limitações estruturais e possíveis barreiras institucionais.

### 1.1.3. Missão / Visão / Valores (sprint 2)

**Missão:**
A missão da GeoFocus é democratizar o acesso à educação em Geografia por meio de tecnologia assistiva, oferecendo uma experiência com acessibilidade, inclusão e "gamificação" para pessoas com múltiplas deficiências que utilizam a tecnologia eye tracking.

**Visão:**
Por meio da GeoFocus, busca-se tornar a educação verdadeiramente acessível, promovendo a inclusão de pessoas com diferentes deficiências através da implementação da solução no maior número possível de instituições de ensino.

**Valores:**
Os valores da Geofocus são a inclusão, inovação, integração de mecânicas e aprendizado. Fatores que representam perfeitamente nosso desejo de implementar de forma divertida a acessibilidade adequada na vida acadêmica do nosso público alvo.


### 1.1.4. Proposta de Valor (sprint 4)

<img src="assets/assets1/CanvasPropostadeValor.png">

O Canvas de Proposta de Valor do projeto GeoFocus demonstra um alinhamento estruturado entre o perfil do cliente e o mapa de valor, organizando explicitamente os elementos conforme os blocos do modelo. O público-alvo considerado é composto por estudantes do 1º ano do Ensino Médio com baixa visão que utilizam o eyetracker como principal forma de interação, o que exige uma solução que integre acessibilidade, clareza visual e conteúdo pedagógico relevante.

No que se refere ao perfil do cliente, as tarefas (Customer Jobs) envolvem três dimensões principais. A primeira consiste em compreender o conteúdo de Geografia do 1º ano do Ensino Médio, o que exige acesso a materiais didáticos claros e bem estruturados. A segunda tarefa é realizar atividades digitais com o auxílio do eyetracker, o que demanda uma interface adaptada, com elementos visuais acessíveis e interações simplificadas. A terceira tarefa refere-se à necessidade de manter o foco durante o processo de estudo, o que é especialmente desafiador para usuários que enfrentam esforço visual constante.

Entretanto, essas tarefas são impactadas por dores (Pains) relevantes. A primeira dor está relacionada ao excesso de esforço necessário para focar em detalhes pequenos na tela, causado por interfaces que não consideram limitações visuais. A segunda dor diz respeito à frustração por não encontrar conteúdos acessíveis que, ao mesmo tempo, sejam desafiadores e adequados ao nível acadêmico do usuário, resultando em experiências simplificadas demais ou pouco estimulantes. A terceira dor envolve a fadiga rápida decorrente do uso de jogos ou plataformas com layout confuso e visualmente poluído, o que aumenta a carga cognitiva e dificulta a permanência do usuário na atividade.

Por outro lado, os ganhos (Gains) esperados pelo usuário estão diretamente ligados à melhoria da experiência educacional. O primeiro ganho é a sensação de independência no estudo e na execução de exercícios, permitindo que o aluno realize atividades sem depender constantemente de auxílio externo. O segundo ganho é a possibilidade de aprender o conteúdo com maior profundidade técnica e acadêmica, garantindo alinhamento com o currículo escolar. O terceiro ganho está relacionado à presença de diversão e entretenimento durante o processo de aprendizagem, tornando o estudo mais engajador e motivador.

Em resposta a esse perfil, o mapa de valor do projeto GeoFocus é estruturado em três blocos principais. No bloco de produtos e serviços, são definidos: (1) um jogo digital com foco em perguntas de Geografia, que transforma o aprendizado em uma experiência interativa; (2) uma interface amigável adaptada ao uso de eyetracker, com elementos visuais ampliados e de alto contraste; e (3) quizzes com diferentes tipos e estilos de mapas, que permitem explorar o conteúdo de forma dinâmica e contextualizada.

Esses produtos atuam diretamente como aliviadores de dores (Pain Relievers). O primeiro aliviador consiste no destaque de textos e imagens por meio de contraste elevado e aumento de tamanho, reduzindo significativamente o esforço necessário para identificar elementos na tela. O segundo aliviador é a integração entre acessibilidade e conteúdos mais desafiadores, eliminando a frustração de encontrar apenas materiais simplificados e pouco estimulantes. O terceiro aliviador está na redução da carga cognitiva extrínseca, por meio da diminuição do número de elementos por tela e da organização visual clara, evitando sobrecarga e facilitando a navegação.

Além disso, o projeto incorpora criadores de ganho (Gain Creators) que potencializam a experiência do usuário. O primeiro criador de ganho é a jogabilidade totalmente pensada para o uso de eyetracker, permitindo uma interação natural e promovendo maior autonomia. O segundo é o alinhamento do conteúdo com o que é ensinado em sala de aula, garantindo relevância pedagógica e utilidade prática. O terceiro criador de ganho é a gamificação por meio de fases e progressão, que estimula o engajamento, oferece sensação de evolução e torna o aprendizado mais atrativo.

Dessa forma, observa-se que os produtos e serviços, os aliviadores de dores e os criadores de ganho estão diretamente conectados às tarefas, dores e ganhos do cliente. Cada elemento do mapa de valor foi projetado com o objetivo de responder a uma necessidade específica do usuário, seja reduzindo barreiras de acessibilidade, seja potencializando aspectos positivos da experiência educacional. Essa relação direta evidencia uma proposta de valor consistente e bem estruturada, na qual a solução não apenas resolve problemas existentes, mas também amplia as possibilidades de aprendizagem, promovendo inclusão, autonomia e engajamento no contexto educacional.





### 1.1.5. Descrição da Solução Desenvolvida (sprint 4)

A conveniência à educação por meios digitais para estudantes com baixa visão usuária de eye tracker é, atualmente, muito baixa. Isso se deve à limitação de recursos no mercado para solucionar esse problema, e a dificuldade de aprendizagem ao utilizar plataformas de estudo mais populares, que contém muita complexidade visual e textos extensivos, causando cansaço mental e desmotivação para o nosso público-alvo.

Por isso, nós desenvolvemos um jogo educativo no estilo “perguntas e respostas”, abordando o conteúdo da matéria de geografia do Ensino Médio, com muita ênfase em uma identidade visual simples e com integração de ferramentas de eye tracking.

Os textos e botões interativos no jogo (botões), são de tamanho grande e de alto contraste de cores entre eles. Isso faz com que os elementos sejam fáceis de localizar e visualmente distinguidos na tela, para o usuário ser mais capaz de os identificar, e facilitar a interação com o eye tracker.

O nosso jogo age como uma solução para o problema que queremos resolver, pois, por causa do design que pensamos para o jogo, pele ossui uma usabilidade boa com o eye tracker: os botões são fáceis de selecionar (pelo seus tamanhos e simplicidade visual); os textos são facilmente legíveis (pelo tamanho das letras e uma fonte simples); e os elementos são muito distinguíveis na tela (pelo alto contraste de cores e bordas pretas contornando eles). Por conta disso, o nosso projeto promove o aprendizado, a conveniência e a inclusão para os usuários-alvo; uma ferramenta única de ensino pedagógico para escolas e professores; e um projeto inovador e pertencente a um mercado inexplorado para parceiros de projeto e investidores.


### 1.1.6. Matriz de Riscos (sprint 4)

<img src="assets/assets1/matriz-risco.png">

- 1- Risco-Pequenos bugs visuais: Refere-se a falhas estéticas na interface, como desalinhamento de elementos ou inconsistências visuais. Apesar
de não impactar diretamente a funcionalidade, pode afetar a experiência do usuário. O impacto é baixo, pois não compromete a execução do
jogo, mas deve ser corrigido ao longo das iterações.

- 2-Risco- Falha no botão voltar: Relaciona-se à dificuldade ou erro na navegação ao tentar retornar entre telas. Esse risco impacta diretamente a
usabilidade e autonomia do usuário, especialmente considerando o uso de eyetracker. Apesar de sua baixa probabilidade, sua correção é
essencial para garantir fluidez no fluxo do jogo.

- 3- Risco- Conteúdo desalinhado: Refere-se à possibilidade de o conteúdo apresentado não estar totalmente alinhado com o currículo escolar. O
impacto é baixo, mas pode comprometer a efetividade pedagógica. A mitigação envolve validação com professores e revisão contínua do
conteúdo.

- 4- Risco- Falha no fluxo: Diz respeito a erros na navegação entre telas, como interrupções inesperadas ou ausência de continuidade (ex: tela
branca). Esse risco impacta a experiência do usuário e pode comprometer a execução do jogo, exigindo testes constantes de fluxo.

- 5- Risco- Baixo engajamento: Relaciona-se à possibilidade do jogo não manter o interesse do usuário ao longo do tempo. Esse risco pode afetar
diretamente o aprendizado, já que reduz o tempo de uso. A mitigação envolve melhoria das mecânicas e da progressão do jogo.

- 6- Risco-Interface não responsiva: Refere-se a atrasos ou lentidão na resposta do sistema após interações. Isso impacta negativamente a
experiência, especialmente em interações com eyetracker, onde o tempo de resposta é crítico.

- 7-Risco- Problemas de usabilidade: Relaciona-se à dificuldade do usuário em compreender ou interagir com a interface. Pode ser causado por
excesso de elementos ou baixa clareza visual. Esse risco tem impacto alto, pois afeta diretamente a acessibilidade do jogo.

- 8- Risco- Falha no Eyetracker: Refere-se à imprecisão na detecção do olhar ou erro na seleção de elementos. É um dos riscos mais críticos do
projeto, pois compromete diretamente a principal forma de interação do usuário.

- 9- Risco- Precisao do eyetracker insuficiente: Relacionado à necessidade de ajustes na calibração e sensibilidade do rastreamento
ocular. Mesmo que o sistema funcione, baixa precisão pode gerar erros frequentes e frustração no uso.

- 10- Risco- Fluxo contínuo: Refere-se à possibilidade de manter uma navegação fluida e sem interrupções entre telas e atividades. Um
luxo contínuo melhora significativamente a experiência do usuário, reduzindo frustração e aumentando a autonomia, especialmente no
uso com eyetracker.

- 11- Risco- Melhorar o conteúdo:  Relaciona-se à possibilidade de expansão e refinamento do conteúdo pedagógico do jogo. A melhoria
contínua dos conteúdos pode aumentar a qualidade do aprendizado e fortalecer o alinhamento com o currículo escolar.

- 12-Risco- Botão bem executado: Refere-se à implementação adequada de elementos interativos, como botões com boa visibilidade,
tamanho e precisão de seleção. Isso melhora a usabilidade e reduz erros de interação.

- 13- Risco- Polimento da Interface: Diz respeito ao refinamento visual do jogo, incluindo organização dos elementos, consistência
estética e clareza visual. Um bom polimento melhora a experiência do usuário e transmite maior qualidade do produto.

- 14-Risco- Alto engajamento: Relaciona-se à capacidade do jogo de manter o interesse do usuário por meio de mecânicas interativas,
progressão e feedback. Alto engajamento contribui diretamente para o aumento do tempo de uso e da efetividade do aprendizado.

- 15- Risco- Interface responsiva: Refere-se à capacidade do sistema de responder rapidamente às interações do usuário. Uma interface
responsiva melhora a fluidez da experiência, especialmente em interações com eyetracker, onde o tempo de resposta é essencial

A Matriz de Riscos do projeto GeoFocus foi estruturada com o objetivo de identificar, analisar e tratar riscos críticos associados ao desenvolvimento do jogo, considerando dimensões tecnológicas, de usabilidade, pedagógicas, de engajamento e de relacionamento com stakeholders. Cada risco foi avaliado com base em sua probabilidade de ocorrência e impacto no projeto, permitindo sua classificação em níveis de criticidade e a definição de planos de resposta alinhados a uma abordagem iterativa de desenvolvimento, baseada em TAPI (Testar, Avaliar, Prototipar e Iterar).

No âmbito tecnológico, um dos principais riscos identificados é a falha na integração com o eyetracker. Esse risco se refere à baixa precisão na detecção do olhar ou à inconsistência na seleção dos elementos da interface. Apresenta probabilidade média e impacto alto, sendo classificado como risco crítico. Como plano de resposta, são realizados testes contínuos com usuários, ajustes no tempo de permanência do olhar (dwell time), ampliação das áreas interativas e desenvolvimento de protótipos progressivos para validação da interação.

Ainda na dimensão tecnológica, identifica-se o risco de baixa responsividade do sistema, caracterizado por atrasos na resposta após a interação do usuário. Esse risco possui probabilidade média e impacto alto, sendo também classificado como crítico. A estratégia de resposta envolve otimização de código, simplificação das telas, redução de elementos simultâneos e testes iterativos de performance para garantir fluidez na navegação.

No campo da usabilidade e acessibilidade, destaca-se o risco de interface inadequada para usuários com baixa visão, o que pode dificultar a compreensão dos elementos visuais e comprometer a interação. Esse risco apresenta probabilidade média e impacto alto, sendo classificado como crítico. Como resposta, o projeto adota diretrizes de acessibilidade, como uso de alto contraste, aumento do tamanho dos ícones, padronização visual e validação com usuários reais.
Outro risco relevante nessa dimensão é o excesso de elementos visuais nas telas, gerando sobrecarga cognitiva. Esse risco possui probabilidade alta e impacto médio, sendo classificado como alto. A mitigação ocorre por meio da redução da quantidade de informações por tela, organização hierárquica clara e realização de testes iterativos de usabilidade.

Na dimensão pedagógica, identifica-se o risco de conteúdo desalinhado com o currículo do ensino médio. Esse risco apresenta probabilidade baixa e impacto alto, sendo classificado como médio. A resposta envolve validação contínua com professores, revisão do conteúdo com base em materiais didáticos oficiais e ajustes conforme feedback especializado.
Além disso, há o risco de baixa efetividade de aprendizagem, no qual o jogador interage com o jogo, mas não compreende efetivamente o conteúdo. Esse risco possui probabilidade média e impacto alto, sendo classificado como alto. Para mitigá-lo, o projeto utiliza feedback imediato, progressão condicionada ao acerto (o jogador só avança ao responder corretamente) e organização das atividades em níveis crescentes de complexidade.
No aspecto de engajamento, destaca-se o risco de o jogo não ser suficientemente atrativo para o público-alvo. Esse risco apresenta probabilidade média e impacto médio, sendo classificado como médio. A estratégia de resposta consiste na diversificação das mecânicas (quiz, mapas e arrastar), uso de progressão de dificuldade e testes com usuários para avaliar o nível de interesse e ajustar a experiência.

Em relação aos stakeholders, um risco importante é a falta de validação com professores e especialistas, o que pode comprometer a qualidade pedagógica do projeto. Esse risco possui probabilidade média e impacto médio, sendo classificado como médio. Como plano de resposta, são realizados checkpoints frequentes, validações contínuas e incorporação de feedback ao longo das sprints.
Outro risco identificado é a falha na integração entre telas e fluxos do jogo, como problemas na navegação entre menus, fases e atividades. Esse risco apresenta probabilidade média e impacto médio, sendo classificado como médio. A mitigação envolve testes de fluxo (user flow), validação de protótipos no Figma e implementação progressiva das funcionalidades.
Por fim, destaca-se o risco relacionado à mecânica de arrastar com o olhar, que pode apresentar dificuldades de precisão e controle por parte do usuário. Esse risco possui probabilidade alta e impacto médio, sendo classificado como alto. A resposta consiste na simplificação da mecânica, ampliação das áreas de interação, utilização de feedback visual durante o movimento e realização de testes iterativos com usuários reais.

Dessa forma, a Matriz de Riscos do GeoFocus apresenta uma relação clara entre probabilidade e impacto de cada risco identificado, além de planos de resposta concretos e aplicáveis. A adoção de uma abordagem iterativa baseada em TAPI permite não apenas mitigar os riscos ao longo do desenvolvimento, mas também aprimorar continuamente a qualidade técnica, pedagógica e de usabilidade do projeto, contribuindo para a entrega de um produto funcional, acessível e alinhado aos seus objetivos.

Referências na seção 7

### 1.1.7. Objetivos, Metas e Indicadores (sprint 4)

**1. Objetivos Estratégicos**

- Promover aprendizagem de Geografia de forma acessível para estudantes do Ensino Médio com baixa visão, utilizando interação via eye tracker.

- Reduzir o esforço cognitivo e visual no processo de aprendizagem por meio de uma interface simplificada, com alto contraste e organização visual adequada.

- Garantir uma experiência educacional inclusiva, interativa e centrada no usuário, alinhada aos princípios de acessibilidade e design universal.

- Desenvolver um recurso pedagógico digital que auxilie professores no ensino de conteúdos geográficos de forma mais engajadora e eficaz.

**2. Metas SMART**

- Alcançar taxa de conclusão de atividades ≥ 80% no protótipo funcional do jogo até o fim do primeiro mês de uso.

- Garantir que pelo menos 90% dos usuários consigam navegar entre telas e iniciar atividades utilizando exclusivamente o eye tracker após o primeiro uso.

- Garantir que 100% dos usuários consigam navegar entre telas e iniciar atividades utilizando exclusivamente o eye tracker, sem ajuda externa, no produto final.

- Desenvolver e integrar um banco com no mínimo 50 questões de Geografia, distribuídas em diferentes níveis de dificuldade, no sistema do MVP.

- Assegurar que 100% das telas do sistema atendam aos critérios básicos de acessibilidade visual (alto contraste, legibilidade e organização) até a fase final de validação.

- Implementar 3 mecânicas jogáveis distintas (quiz, mapas interativos e atividades de associação) totalmente funcionais e integradas ao sistema até a sprint 4.


**3. Indicadores (KPIs) e metas associadas.**


- Taxa de conclusão de atividades (%). \
≥ 80% de conclusão no protótipo final.


- Taxa de sucesso na navegação do MVP (%). \
≥ 90% dos usuários navegando sem auxílio após o primeiro uso do MVP


- Taxa de sucesso na navegação do Produto final (%). \
100% dos usuários navegando sem auxílio no Produto final (após refinamentos).

- Quantidade de questões implementadas (n). \
≥ 50 questões inseridas no sistema do MVP.


- Nível de conformidade com acessibilidade (%). \
100% das telas atendendo aos critérios de acessibilidade visual desde a primeira sprint.

- Cobertura de mecânicas implementadas. (%) \
100% das mecânicas planejadas e implementadas até a sprint 4.

- Taxa de erro na interação (%).\
≤ 5% de erros durante a interação com eyetracker no MVP.

- Tempo médio para conclusão das atividades (minutos). \
≤ 3 minutos por atividade.

- Estabilidade do sistema (nº de falhas críticas). \
≤ 5 falhas críticas no fluxo completo do MVP e 0 falhas após refinamento.

- Nível de satisfação dos usuários (%). \
≥ 95% de avaliação positiva em testes com usuários.



## 1.2. Requisitos do Projeto (sprints 1 e 2)

\# | Requisitos  
--- | ---
1 | O jogo deve apresentar alto contraste, possibilidade de ajuste de cores e elementos gráficos ampliados e simplificados para crianças com baixa visão. 
2 | O jogo deve ser totalmente operável via cursor/mouse, permitindo a integração com softwares de rastreamento ocular(Eye-tracking).
3 | O jogo deve oferecer feedback auditivo imediato para cada interação realizada pelo usuário, com opção de silenciamento nas configurações. 
4 | O jogo deve apresentar conteúdos de Geografia de forma simplificada e interativa.
5 | O jogo deve possuir menus apresentando no máximo 4 elementos interativos por tela, ícones grandes e navegação linear.
6 | O jogo deve ter o nível adequado de dificuldade e complexidade para crianças do primeiro ano do ensino médio.
7 | O jogo deve ter o Indicador visual de Dwell Time (Tempo de Fixação).
8 | O jogo pode conter audiodescrição e narração do contexto, como feedback sonoro acompanhando o visual de resposta correta/incorreta.
9 | O jogo deve oferecer um painel de desempenho e recompensas de acordo com o número de questões/fases completas corretamente.


## 1.3. Público-alvo do Projeto (sprint 2)

O público-alvo do jogo foi estabelecido com base na proposta do projeto, que foi fornecida pelo nosso parceiro para nós por meio de um documento digital de texto e uma conversa que tivemos com eles no final da primeira semana de trabalho. O nosso game educativo foi desenvolvido em ênfase para estudantes do ensino médio escolar adolescentes que possuem deficiências sensoriais, mas principalmente as visuais, usuárias de eye tracker.

Nós implementamos múltiplos elementos do jogo considerando a adaptação de interfaces de usuário comuns para o nosso público-alvo. A nossa decisão de fazer os textos e botões do jogo de tamanho grande, e uma paleta de cores com alto contraste visual não foi por acaso - elas ajudam o usuário conseguir identificar e compreender de forma facilitada o que aparece na sua tela ao olhar para ela, diferente do caso com telas “visualmente poluídas”, que geram a fadiga e dificuldade ao enxergar. O nosso aplicativo possuirá matérias escolares do primeiro ano do ensino médio sobre geografia.

# 2. Visão Geral do Jogo (sprint 2) <a id="c2"></a>

## 2.1. Objetivos do Jogo (sprint 2)

O objetivo central do jogador é progredir através de uma trilha de aprendizagem de Geografia, superando desafios que testam tanto o reconhecimento espacial quanto o conhecimento teórico. Para avançar no jogo, o usuário deve completar ciclos de atividades compostos por minijogos de localização em mapas e sequências de quizzes educativos. Dessa forma, o avanço ocorre de maneira linear, ou seja, ao dominar o conteúdo de uma região ou tema específico, novas etapas são desbloqueadas, apresentando uma curva de dificuldade ascendente que introduz conceitos mais complexos ou exige maior precisão nas respostas. Assim, a conclusão do jogo é atingida quando o jogador percorre todos os módulos previstos na grade pedagógica, finalizando o último conjunto de fases.

## 2.2. Características do Jogo (sprint 2)

### 2.2.1. Gênero do Jogo (sprint 2)

O jogo possui foco na exploração visual e espacial, promovendo a aprendizagem por meio da interação com mapas simplificados e atividades de associação. Trata-se de um título do gênero educacional/quiz, estruturado com base em perguntas e respostas, apresentando progressão por níveis e priorizando a fixação de conteúdos. É um jogo educacional acessível (*serious game*), com objetivo pedagógico claro, interface simplificada e interação realizada por meio de eye tracker.

### 2.2.2. Plataforma do Jogo (sprint 2)

A plataforma necessária é o desktop, e o jogo pode ser acessado em qualquer navegador web como *Google Chrome*, mozilla *Firefox* e *Microsoft Edge* onde não necessita de qualquer app ou extensão externa para ser utilizado, exigindo apenas acesso a internet.

### 2.2.3. Número de jogadores (sprint 2)

O jogo tem foco na jogabilidade single player, enfatizando o aprendizado de conteúdo pelo jogador ao decorrer das fases.

### 2.2.4. Títulos semelhantes e inspirações (sprint 2)

O nosso jogo, por ter sido desenvolvido e pensado como um quiz, teve elementos para as nossas fases do game inspirados de sites e aplicativos como *Kahoot* e *Perguntados* - dois jogos de perguntas e trivia para o jogador tentar responder com base em seu conhecimento.

Para a nossa “fase do mapa”, utilizamos como referência o *seterra.com* - um site com quizzes focados em geografia do planeta terra, no qual é apresentado o mapa-múndi e, dependendo o quiz, o nome de um país, estado, cidade, entre outros, para o jogador ter o objetivo de clicar no mapa o território correspondente para ter o seu acerto.


### 2.2.5. Tempo estimado de jogo (sprint 5)

Após as sessão de playtests, foi estimado que o jogo dura em média 25 minutos. É válido ressaltar que esse tempo pode aumentar ou dominuir de acordo com o conhecimento de geografia do player e das habilidades com eye tracker que ele possui.

# 3. Game Design (sprints 2 e 3) <a id="c3"></a>

## 3.1. Enredo do Jogo (sprints 2 e 3)

O GeoFocus não possuirá um enredo ou história linear. Esta decisão de design fundamenta-se no caráter estritamente educacional do projeto, que visa o ensino de conteúdos de Geografia do Ensino Médio para crianças com múltiplas deficiências, com foco em limitações motoras e visuais.

A opção pela ausência de uma narrativa complexa visa, principalmente, a redução da carga cognitiva extrínseca (Sweller, 1988). Como o público-alvo possui desafios sensoriais e motores acentuados, a introdução de elementos narrativos, diálogos extensos ou arcos dramáticos poderia atuar como um elemento processual distrator da tarefa principal (o aprendizado geográfico). No contexto de usuários que utilizam tecnologias de assistência como o eye-tracking, qualquer informação que não contribua diretamente para a construção de esquemas mentais sobre o conteúdo pode ser considerada um ruído que dificulta a compreensão e acelera a fadiga.

Dessa forma, o design privilegia a clareza funcional e o feedback imediato. A estrutura de quizzes adotada favorece um modelo de gamificação direta e objetiva, que garante que o esforço cognitivo do estudante seja direcionado integralmente ao material didático, evitando elementos "cosméticos" ou narrativos desnecessários que poderiam prejudicar a acessibilidade cognitiva do jogo.

## 3.2. Personagens (sprints 2 e 3)

### 3.2.1. Controláveis

O GeoFocus opta por uma estrutura de interação sem um personagem ou avatar controlável. Esta decisão de design é uma aplicação direta da redução da carga cognitiva extrínseca, visando eliminar camadas de interação que não contribuem diretamente para o objetivo pedagógico central.

Ao invés de exigir que o usuário gerencie o movimento de um personagem — o que demandaria atenção extra para navegação e coordenação motora via eye-tracking — o jogo utiliza um sistema de navegação direta por botões e interfaces. Esta escolha garante que o esforço cognitivo do estudante seja aplicado exclusivamente na resolução dos desafios de Geografia.

A substituição de um avatar por uma interface funcional reduz a complexidade processual da tarefa, minimizando a latência entre a intenção do usuário e a resposta do sistema. Dessa forma, o controle foca na precisão da seleção e na fluidez da transição entre os conteúdos, priorizando a economia de movimento e prevenindo a fadiga sensorial típica do uso prolongado de tecnologias assistivas.

### 3.2.2. Non-Playable Characters (NPC)

Não se aplica.

### 3.2.3. Diversidade e Representatividade dos Personagens

Conforme estabelecido na seção 3.2.1, o GeoFocus prioriza uma interface funcional de seleção direta para otimizar a carga cognitiva. Por esse motivo, a representatividade no projeto não se manifesta através da customização visual de avatares, mas sim na simplicidade e no design centrado no usuário.

A verdadeira representatividade do projeto reside no fato de sua concepção ser integralmente pautada nas necessidades de estudantes com múltiplas deficiências. Ao desenvolver uma plataforma cujas mecânicas de feedback, tempo de resposta e hierarquia visual são desenhadas especificamente para a acessibilidade, o projeto valida e reconhece a existência de um público que é historicamente excluído da indústria de jogos educativos.

## 3.3. Mundo do jogo (sprints 2 e 3)

### 3.3.1. Locações Principais e/ou Mapas (sprints 2 e 3)

No nosso projeto existem as telas essenciais para o funcionamento do jogo, que podem ser apresentadas detalhadamente e respectivamente no diagrama de cenas (seção 3.5). No entanto, evidenciamos abaixo como as locações principais possíveis no jogo:

- Tela inicial 

- Tela de configurações

- Cena com a divisão de conteúdos

- Cena das fases dentro de um conteúdo específico

- Mini-games (quizzes e mapas detalhados abaixo)

- Tela de confirmação

- Tela com o feedback de correto ou incorreto

- Cena que apresenta a quantidade de estrelas recebida na fase ou no conteúdo inteiro.

Como dito acima, é possível reconhecer dentro do nosso projeto completo, em alguns mini-games específicos, mapas que contam com alto contraste, contornos detalhados e poucos elementos visuais que não sobrecarreguem o jogador, permitindo navegação por eyetracker. Abaixo destacamos alguns desses mapas e o que contemplam.

- Continentes: Américas, África, Europa, Ásia, Oceania e Antártida.

- Mapas Temáticos: Mapa de climas (equatorial, tropical, desértico, temperado e polar).

- Mapa de biomas (florestas tropicais, savanas, desertos, tundras, taigas e pradarias).

- Atividade que utiliza um mapa para relacionar as massas de ar que atuam no Brasil com sua posição expecífica.

- Mapa político simplificado: Divisão por países e continentes com visual acessível.

- Mapas de apoio: Blocos econômicos, organizações internacionais, áreas de conflito e regiões de influência. Utilizados, principalmente, na disciplina geopolítica.

Dentro dos quizzes, não há a implementação de imagens. Optamos por deixar a tela completamente visível no que diz respeito à acessibilidade devido a dificuldade de vários usuários do nosso público-alvo. Assim, padronizamos todas as questões de quiz por meio de recomendações das parceiras, como manter 4 alternativas, design simples e contraste entre os ícones. 
    

### 3.3.2. Navegação pelo mundo (sprints 2 e 3)

No jogo Geo Focus, não há movimentação de personagens dentro de um ambiente explorável. A navegação ocorre por meio da transição entre telas e menus organizados de forma hierárquica. Essa decisão foi tomada considerando a proposta educacional do projeto, que busca organizar os conteúdos de Geografia de maneira clara, estruturada e progressiva. Como o foco do jogo está na aprendizagem e na realização de atividades relacionadas aos conteúdos geográficos, optou-se por uma navegação baseada na seleção de menus e fases. Dessa forma, o jogador pode acessar diretamente os temas e desafios disponíveis, concentrando sua atenção nas atividades propostas e na compreensão dos conceitos apresentados, sem a necessidade de explorar um ambiente virtual ou controlar um personagem. A navegação do jogo inicia na tela inicial, onde o jogador pode selecionar a opção “Jogar” ou acessar o menu de configurações. Ao selecionar “Jogar”, o jogador é direcionado para o menu temático de conteúdos, que apresenta os principais eixos da Geografia abordados no jogo, como Geografia Física, Geopolítica, Espaço Agrário, Espaço Urbano, Indústria e Meio Ambiente. Cada um desses temas funciona como um ponto de acesso para um conjunto específico de fases relacionadas ao conteúdo escolhido. Após selecionar um dos temas, o jogador é direcionado para a tela de seleção de fases, onde são apresentadas as atividades disponíveis dentro daquele conteúdo. As fases são organizadas de forma progressiva e representadas por botões numerados. Ao selecionar uma fase, o sistema inicia automaticamente a atividade correspondente, que pode assumir diferentes formatos de jogo, como quizzes, jogos de memória ou atividades de associação em mapas. Essa estrutura de navegação foi planejada para organizar o conteúdo de forma lógica e facilitar a progressão do jogador dentro do jogo. A divisão por temas e fases permite que cada área da Geografia seja explorada por meio de diferentes desafios, contribuindo para uma experiência de aprendizagem mais organizada e compreensível.

### 3.3.3. Condições climáticas e temporais (sprints 2 e 3)

Não se aplica.

### 3.3.4. Concept Art (sprint 2)

As concept arts do nosso projeto englobam não só rascunhos de lousa e ideias iniciais de telas antes mesmo de definirmos um tema principal, como também detalhes que fornecem mais acessibilidade ao nosso jogo, como as HUDs, ou os primeiros rascunhos de mapa desenvolvidos baseado nos contrastes entre cores e etc. Todas essas versões foram pensadas antes da versão final, ou seja, ainda melhoramos todas, implementando mais detalhes e adequando-as cada vez mais ao projeto.
Seguem as fotos e descrições:

A primeira imagem apresenta as ideias iniciais para elementos gráficos como os cursores do jogo, ideias para o funcionamento da ferramenta lupa, e setas que havíamos considerado para facilitar a navegação pelos mapas.
<img src="assets/assets1/concept-elementos.png">

A segunda imagem é o nosso conceito inicial para o menu de seleção de fases. Sendo uma das primeiras telas criadas, pensamos cuidadosamente na fonte escolhida (Lovelo), destacando os números que representam as fases, no espaçamento entre eles, e nas cores utilizadas. É possível também reconhecer na imagem a ferramenta “lupa” e o botão de voltar. Essa concept também inclui a nossa ideia de como seria a aparência do “modo escuro”.
<img src="assets/assets1/concept-fases.png">

A imagem abaixo é a nossa primeira representação visual de como a função “lupa” seria aplicada na tela do jogo. Decidimos implementar essa função pela necessidade de garantir acessibilidade no jogo, uma vez que é impossível medir a necessidade de cada usuário e criar um jogo específico para cada um. Nesse sentido, a mecânica ajuda a aumentar ou diminuir o tamanho dos elementos na tela, personalizando ainda mais o jogo e enriquecendo a experiência do jogador.
<img src="assets/assets1/concept-lupa.png">

Esse é um rascunho da “tela de seleção de matérias”, criada por nós como um mecanismo para viabilizar a separação das questões, que antes nos pareciam muito soltas no jogo, sem um objetivo bem definido. Assim, as questões são separadas por conteúdos, permitindo um melhor direcionamento do aprendizado pelo usuário.
<img src="assets/assets1/concept-rascunho-materias.png">
<img src="assets/assets1/concept-materias.png">

A imagem abaixo representa uma ideia criada a partir de uma recomendação feita pelas parceiras. Devido a dificuldade que cerca a utilização do eye tracker, surgiu um problema no projeto quando estávamos desenvolvendo o primeiro diagrama de cenas, já que a partir da seleção de uma alternativa de resposta, o usuário era obrigado a partir para a próxima questão, mesmo que a seleção tivesse sido feita acidentalmente. Por esse motivo, pensamos em uma tela que exija a confirmação da resposta, dando uma segunda chance para que o usuário possa ter certeza ou não de sua escolha.
<img src="assets/assets1/concept-rascunho-confirmacao.png">

Na próxima imagem, é representado a ideia inicial que cerca nosso terceiro mini-game, que acompanhará os mapas com seleção de cores e os quizzes. A ideia é baseada em conteúdos específicos que ligam um mapa, com diferentes características de determinadas regiões. Como no exemplo da imagem, os ícones de massas de ar são “arrastados” até a região que lhe pertence.
<img src="assets/assets1/concept-rascunho-massasdear.png">

Assim como a tela de confirmação, as telas de feedback de “correto” e “incorreto” foram pensadas para fornecer ao usuário uma devolutiva clara sobre seu desempenho, devido principalmente às dificuldades que cercam os usuários, essa precisava ser grande e objetiva, assim como as imagens apresentam. É possível reconhecer também o botão “adiante”, que representa o direcionamento para uma próxima questão. 
<img src="assets/assets1/concept-correto.png">
<img src="assets/assets1/concept-incorreto.png">

Por fim, a imagem abaixo representa a nossa ideia de feedback de desempenho, característica evidenciada pelas parceiras como positiva segundo os usuários. A competição ou a busca por “prêmios” e resultados visíveis foi apontada como divertida e intrigante, por esse motivo, decidimos utilizar o feedback com estrelas que correspondem ao desempenho em cada questão ou fase dentro da matéria. Sendo a imagem apresentada um primeiro rascunho da tela de finalização de uma matéria, ganhando duas estrelas, o que seria suficiente para avançar.
<img src="assets/assets1/concept-resultados.png">


### 3.3.5. Trilha sonora (sprint 4)

\# | titulo | ocorrência | autoria
--- | --- | --- | ---
1 | feedback de resposta incorreta | tela de feedback| Freesound: Herói Pixel de Sangue
2 | feedback de resposta correta | tela de feedback | Freesound: bwg2020
3 | leitura de textos | todas as telas | própria do phaser

Referências na seção 7.

## 3.4. Inventário e Bestiário (sprint 3)

### 3.4.1. Inventário

\# | item |  | como obter | função | efeito sonoro
--- | --- | --- | --- | --- | ---
1 | moeda | <img src="assets/assets1/estrela.png"> | para obtê-la o jogador depende do seu desempenho individual na fase | será necessário ao mínimo 2 estrelas para o jogador avançar de fase | dependendo do número de estrelas que o jogador ganhar, ele receberá um feedback sonoro diferente

### 3.4.2. Bestiário

Não se aplica.

## 3.5. Gameflow (Diagrama de cenas) (sprint 2)

**Imagem representativa do diagrama de cenas:**
<img src="assets/assets1/diagrama-de-cenas.png">
<img src="assets/assets1/diagrama_pt1.png">
<img src="assets/assets1/diagrama_pt2.png">
<img src="assets/assets1/diagrama_pt3.png">
<img src="assets/assets1/diagrama_pt4.png">


**Versão simpificada do diagrama:**
<img src="assets/assets1/diagrama-simples.png">

**Menu principal:** O menu principal possui botões interativos como *Jogar*, que leva a seleção de fases; *Resultados*, para ver seu desempenho; e *Configurações*, onde encontram-se os ajustes, e também a lupa, que configura a interface para maior acessibilidade visual, e o som, que configura o áudio do jogo.

**Menu de seleção de metérias:** Este menu, divididas em duas telas, contém a lupa e seis botões grandes com um ícone e um texto abaixo cada, que corresponde a uma das matérias. Ao clicar em um dos botões, o jogador é direcionado ao menu de seleção de fases correspondente à matéria escolhida.

**Menu de seleção de níveis:** O menu de Seleção de níveis é formado por botões grandes, para maior acessibilidade, com as fases numeradas e lupa. Ao clicar em um dos botões, o jogador é direciado para a respectiva fase.

**Fase do quiz:** Nesta cena, o jogador responde às perguntas clicando no botão da resposta. A acessibilidade aqui está nas 4 possíveis respostas com textos grandes e de alto contraste.

**Fase do mapa:** Nesta cena, o jogador responde às perguntas clicando na região respectiva no mapa. A presença da lupa aqui é essecial para uma possível necessidade de ampliação do mapa e da figura.

**Cena "incorreto":** A cena é um feedback visual e opcionalmente sonoro para indicar o erro de uma questão. A cena tem um grande elemento visual na tela, para deixar explícito ao jogador o erro em um grande tamanho, evidenciando ainda mais a acessibilidade.

**Cena "correto":** A cena é um feedback visual e opcionalmente sonoro para indicar o acerto de uma questão. A cena tem um grande elemento deixando evidente o acerto do jogador, para a fácil visualização do jogador, visando a maior acessibilidade do jogo.

**Tela de resultados:** Quando o jogador finalizar as três fases de um nível, ele será direcionado para esta tela. Nela, é mostrada a pontuação, representada por estrelas, que o usuário atingiu. A quantidade de estrelas mostradas corresponde ao número de questões acertadas no nível. Ao sair da tela, o jogo será redirecionado para a tela de seleção de níveis da matéria correspondente às fases jogadas.

## 3.6. Regras do jogo (sprint 3)

O jogo é estruturado como um conjunto de atividades educacionais interativas voltadas ao ensino de Geografia, organizadas por eixos temáticos. A navegação foi projetada para ser simples, previsível e intuitiva, iniciando na tela principal, onde o jogador pode escolher entre iniciar o jogo (“Jogar”) ou acessar o menu de configurações. Neste menu, é possível ajustar parâmetros relevantes para acessibilidade e usabilidade, como tempo de permanência do olhar (dwell time), contraste visual e volume dos feedbacks sonoros.

Ao selecionar “Jogar”, o sistema direciona o jogador para o menu principal de conteúdos, no qual são apresentados os diferentes temas disponíveis, como Geografia Física, Geopolítica, Indústria, Espaço Agrário, Espaço Urbano e Meio Ambiente. Cada tema funciona como um módulo independente, composto por fases progressivas.

Ao escolher um tema, o jogador acessa a tela de seleção de fases, onde são exibidas as atividades disponíveis. Cada fase apresenta um tipo específico de desafio, como quizzes, identificação espacial ou atividades de associação no mapa. A progressão ocorre de forma guiada: o jogador só avança após concluir corretamente as atividades propostas, garantindo assimilação do conteúdo.

Durante toda a experiência, o sistema fornece feedback imediato (visual e sonoro), reforçando o aprendizado e orientando o usuário. Ao concluir todas as fases de um tema, o jogo direciona o jogador para uma tela de conclusão, onde são exibidos indicadores de desempenho (como acertos) e opções de navegação, como retornar ao menu principal ou iniciar um novo tema, evitando interrupções no fluxo (como telas em branco).

Embora o jogo tenha sido concebido prioritariamente para interação via eyetracker, também foi implementado suporte complementar ao uso do mouse, especialmente para testes e validações. No entanto, o design da interface mantém foco na interação ocular, garantindo acessibilidade como princípio central.

A interface do sistema foi projetada com base em princípios de acessibilidade, utilizando alto contraste, ícones ampliados, baixa densidade de elementos por tela e padronização visual, reduzindo o esforço cognitivo e facilitando a navegação.

**Jogo 1** – Geografia Física Mundial (Mapas Interativos)

Este jogo tem como objetivo desenvolver a compreensão da organização espacial dos climas e biomas no mundo, promovendo a relação entre localização geográfica, clima e vegetação.
A atividade ocorre em um mapa-múndi simplificado, com regiões destacadas visualmente. O jogador deve identificar corretamente o clima ou bioma correspondente à área indicada. As alternativas são apresentadas na tela em formato acessível, com no máximo quatro opções.

A interação ocorre por meio do eyetracker, utilizando a permanência do olhar para selecionar respostas. O sistema confirma automaticamente a escolha após o tempo configurado.

Após cada seleção, o jogador recebe feedback imediato. Em caso de erro, é permitida uma nova tentativa, e a progressão só ocorre após o acerto, garantindo aprendizagem efetiva. Ao concluir todas as perguntas, o jogador é direcionado automaticamente para a próxima fase ou tela de conclusão.

**Jogo 2** – Geopolítica Mundial (Quiz Educacional)
Este jogo consiste em um quiz de múltipla escolha com foco em temas geopolíticos, como blocos econômicos, relações internacionais e conflitos globais.

Cada pergunta é apresentada de forma clara e objetiva, com quatro alternativas. O jogador seleciona sua resposta por meio da fixação do olhar.

O sistema fornece feedback imediato após cada resposta. Em caso de erro, o jogador permanece na mesma questão até acertar, reforçando o conteúdo.

Ao concluir todas as perguntas da fase, o sistema direciona o jogador para uma tela de finalização, com opções de continuar para novas fases ou retornar ao menu principal, garantindo continuidade da experiência e evitando falhas de fluxo identificadas anteriormente.

**Jogo 3** – Associação Geográfica no Mapa (Associar com o Olhar)

Este jogo tem como objetivo desenvolver o reconhecimento espacial por meio da associação entre elementos geográficos e suas localizações no mapa.

Durante a atividade, o jogador deve conectar corretamente elementos (como nomes de regiões, países ou biomas) em áreas específicas do mapa. A interação ocorre por meio de um sistema de seleção: o jogador fixa o olhar no elemento, "marca" e depois seleciona a área correspondente.
Após a conexão, o sistema valida automaticamente a ação. Caso esteja incorreta, o jogador recebe feedback e pode tentar novamente. A fase avança apenas após o acerto.

O design prioriza acessibilidade, com elementos grandes, contraste elevado e baixa poluição visual. Ao concluir todos os itens, o jogador avança para novas fases ou níveis com maior complexidade.

Considerações gerais sobre as regras: As regras do jogo foram estruturadas para garantir três pilares principais: acessibilidade, clareza e aprendizagem progressiva. 

Além disso, a padronização das interações entre os diferentes jogos contribui para a previsibilidade da experiência, reduzindo a curva de aprendizado da interface.

Por fim, o sistema de navegação foi ajustado para garantir continuidade da experiência, evitando interrupções e assegurando que todas as ações do jogador resultem em respostas claras do sistema.


  

## 3.7. Mecânicas do jogo (sprint 3)

O jogo foi desenvolvido com base na interação por rastreamento ocular (eyetracker), sendo essa a principal forma de controle do sistema. Todas as ações realizadas pelo jogador ocorrem por meio da fixação do olhar sobre elementos interativos da interface. Quando o jogador mantém o olhar sobre um botão, ícone ou área específica por um determinado tempo, definido como tempo de dwell, a ação é automaticamente executada pelo sistema. Esse modelo elimina a necessidade de dispositivos tradicionais, como mouse ou teclado, tornando a experiência mais acessível e alinhada ao público-alvo do projeto. Ainda assim, o sistema também permite o uso do mouse como forma complementar de interação, principalmente para testes e validações internas, sem comprometer a lógica central da experiência.

A interface foi projetada para ser simples, clara e previsível, utilizando poucos elementos por tela, ícones grandes, textos curtos e alto contraste visual. Essas decisões visam reduzir a carga cognitiva e facilitar a identificação dos elementos interativos, especialmente em um contexto de interação baseada no olhar. A organização visual e a padronização dos componentes contribuem para que o jogador compreenda rapidamente como navegar e interagir com o sistema.
O funcionamento do jogo é estruturado a partir de três tipos principais de interação, que se repetem ao longo de todos os temas disponíveis. Essas mecânicas consistem em atividades de quiz, seleção de áreas no mapa e associação espacial por meio de arrastar e conectar elementos. A repetição dessas estruturas ao longo das fases permite que o jogador aprenda rapidamente a lógica de funcionamento do sistema, reduzindo a necessidade de adaptação constante e tornando a experiência mais intuitiva.

O fluxo do jogo segue uma sequência linear e organizada, iniciando na tela principal, passando pelo menu de temas, pela seleção de fases e, em seguida, pela execução da atividade escolhida. Após a conclusão de cada fase, o jogador é direcionado para uma tela de avaliação baseada em estrelas, que representa de forma visual o seu desempenho. Essa tela funciona como um elemento fundamental de continuidade da navegação, oferecendo opções claras, como avançar para a próxima fase ou retornar ao menu de conteúdos, evitando interrupções no fluxo e garantindo uma experiência contínua.

Na mecânica de quiz, o jogador recebe uma pergunta relacionada ao conteúdo do tema selecionado, apresentada no centro da tela, acompanhada de até quatro alternativas. A seleção da resposta é realizada por meio da fixação do olhar sobre a alternativa desejada. Após o tempo de dwell, o sistema confirma automaticamente a escolha e apresenta feedback imediato. Caso a resposta esteja incorreta, o jogador permanece na mesma pergunta e pode tentar novamente, sendo permitido avançar apenas após o acerto. Essa lógica reforça o processo de aprendizagem, garantindo que o conteúdo seja compreendido antes da progressão.

Na mecânica de seleção no mapa, o jogador deve identificar corretamente uma área geográfica a partir de um mapa simplificado. O mapa é apresentado com regiões amplas e bem definidas, facilitando a interação por meio do eyetracker. O jogador observa a pergunta e seleciona a área correspondente fixando o olhar sobre a região. O sistema valida a resposta imediatamente e, em caso de erro, permite novas tentativas até que a seleção correta seja realizada. Essa mecânica contribui para o desenvolvimento do reconhecimento espacial e da associação entre conceitos e localização geográfica.

Já na mecânica de associação espacial, o jogador precisa relacionar elementos geográficos às suas posições corretas no mapa. Os elementos são apresentados em áreas laterais e selecionados por meio da fixação do olhar. Em seguida, o jogador direciona o olhar até a área correspondente no mapa e a escolhe. Após a conexão, o sistema verifica automaticamente se a ação está correta. Caso esteja incorreta, o jogador recebe feedback e pode tentar novamente, sendo permitido avançar apenas após o acerto. Essa mecânica estimula a compreensão espacial e a relação entre diferentes informações geográficas.

O comando principal do sistema é a fixação do olhar, não sendo necessário o uso de combinações de comandos ou interações complexas. Essa decisão foi tomada para garantir simplicidade, acessibilidade e menor esforço visual. Além disso, o sistema oferece feedback visual e sonoro imediato para todas as ações, permitindo que o jogador compreenda claramente o resultado de suas interações.

De forma geral, as mecânicas do jogo foram projetadas para equilibrar acessibilidade, clareza e aprendizagem. A padronização das interações, aliada à estrutura linear de navegação, contribui para uma experiência mais intuitiva e consistente, garantindo que o jogador possa focar no conteúdo sem dificuldades relacionadas ao uso da interface.



## 3.8. Implementação Matemática de Animação/Movimento (sprint 4)

A implementação Matemática de Animação/MovimentoEsta seção detalha a implementação matemática construída para a animação das estrelas de recompensa na tela de resultados do jogo (cena BaseResultados).

A animação consiste em três estrelas que surgem de fora da tela e convergem para o centro. Para fins de demonstração dos cálculos físicos, utilizaremos os parâmetros da Estrela 1 (Esquerda), assumindo uma resolução de tela padrão de 1920x1080 (onde o centro $X$ é 960 e o centro $Y$ é 540).

Para estruturar o movimento sem o uso de funções prontas de tween da biblioteca Phaser, criamos um array chamado this.estrelasAnimadas que armazena os parâmetros físicos de cada objeto.

a) e b) Tempo total e Posições Iniciais/FinaisFoi determinado que o tempo total da trajetória (tempoTotal) de cada estrela seria de exatamente 3 segundos. As posições da Estrela 1 foram parametrizadas da seguinte forma:Posição Inicial: $x_i = -100$ e $y_i = -100$ (fora da tela, no canto superior esquerdo).

Posição Final: O $x_f$ é o centro da tela menos um espaçamento de 300 pixels ($960 - 300 = 660$), e o $y_f$ é o centro da tela ($540$).Tempo Total: $t = 3$ segundos.

No código, isso é parametrizado na função criarEstrelas:
``` javascript
this.estrelasAnimadas.push({ 
    sprite: estrela1,
    xInicial: -100, yInicial: -100,
    xFinal: posicoesFinaisX[0], yFinal: posicaoFinalY,
    tempoTotal: 3, tempoDecorrido: 0, delay: 0.1, ativa: false
});
```

Após a definição, estabeleceu-se que o eixo X se comportaria em Movimento Uniforme (MU) (velocidade constante), enquanto o eixo Y operaria em Movimento Uniformemente Variado (MUV) (aceleração constante).

c) e d) Movimento Uniforme (MU) no Eixo XPara o eixo X, a velocidade é constante. Isolando a velocidade ($v_x$) na função horária da posição do MU, temos:$$v_x = \frac{x_f - x_i}{t}$$

Substituindo os valores numéricos do nosso modelo:

$$v_x = \frac{660 - (-100)}{3}$$
$$v_x = \frac{760}{3} \approx 253.33 \text{ pixels/s}$$

A função matemática que representa a coordenada no eixo X ao longo do tempo é definida por $S(t) = S_0 + v_x \cdot t$. Substituindo os valores:$$x(t) = -100 + 253.33 \cdot t$$

No código, executado a cada frame na função update(), essa lógica foi transcrita isolando as variáveis para garantir adaptação a qualquer tamanho de tela:

``` javascript
// --- 1. EIXO X: MOVIMENTO UNIFORME (MU) ---
let velocidadeX = (dados.xFinal - dados.xInicial) / dados.tempoTotal;
let novoX = dados.xInicial + (velocidadeX * dados.tempoDecorrido);
```

e), f) e g) Movimento Uniformemente Variado (MUV) no Eixo Y

No eixo Y, a estrela sofre aceleração constante partindo do repouso, logo, a velocidade inicial ($v_{0y}$) é 0. Para encontrar a aceleração ($\alpha_y$), isolamos a variável na equação horária da posição do MUV:

$$S(t) = S_0 + v_{0y} \cdot t + \frac{\alpha_y \cdot t^2}{2}$$
$$y_f = y_i + 0 + \frac{\alpha_y \cdot t^2}{2}$$
$$\alpha_y = \frac{2 \cdot (y_f - y_i)}{t^2}$$

Substituindo os valores numéricos do nosso modelo:

$$\alpha_y = \frac{2 \cdot (540 - (-100))}{3^2}$$
$$\alpha_y = \frac{1280}{9} \approx 142.22 \text{ pixels/s}^2$$

Com a aceleração definida, a função que representa a velocidade no eixo Y em função do tempo ($v_y = v_{0y} + \alpha_y \cdot t$) é:$$v_y(t) = 142.22 \cdot t$$

E a função matemática final que representa a coordenada geométrica da estrela no eixo Y a qualquer instante de tempo é:

$$y(t) = -100 + \frac{142.22 \cdot t^2}{2}$$
$$y(t) = -100 + 71.11 \cdot t^2$$

A implementação dessas funções na classe, calculando o deslocamento parabólico a cada frame, encontra-se no seguinte trecho:

``` javascript
// --- 2. EIXO Y: MOVIMENTO UNIFORMEMENTE VARIADO (MUV) ---
let aceleracaoY = (2 * (dados.yFinal - dados.yInicial)) / (dados.tempoTotal ** 2);
let novoY = dados.yInicial + (0.5 * aceleracaoY * (dados.tempoDecorrido ** 2));
```

Verificação e ValidaçãoPara garantir a validação do modelo, foi implementada uma estrutura de log no console que imprime, em tempo real, os dados físicos do movimento das estrelas:

``` javascript
// Cálculo extra para exibir a velocidade no console
let velocidadeY = aceleracaoY * dados.tempoDecorrido;

console.log(`Estrela | MU (X) -> VelX: ${velocidadeX.toFixed(2)} | PosX: ${novoX.toFixed(2)}`);
console.log(`Estrela | MUV (Y) -> VelY: ${velocidadeY.toFixed(2)} | PosY: ${novoY.toFixed(2)} | Acel: ${aceleracaoY.toFixed(2)}`);
```

Segue abaixo a captura de tela do console do navegador validando as constantes (velocidade em X e aceleração em Y) e a variação da posição durante a execução da cena:

<img src="assets/assets1/terminal_matematica.png" width="900"></img> <br>

O código fonte referente a esta implementação pode ser encontrado <a href="https://git.inteli.edu.br/graduacao/2026-1a/t27/g02/-/blob/9915a8f7c92d502f8d8ae3b03445a51b17a1d5f0/public/src/scenes/bases-minigames/resultados-base.js#L111">aqui</a>



# 4. Desenvolvimento do Jogo <a id="c4"></a>

## 4.1. Desenvolvimento preliminar do jogo (sprint 1)

Durante a semana inicial de desenvolvimento, o foco principal do grupo concentrou-se no embasamento teórico e técnico do problema. Através de reuniões internas e do *kickoff* realizado com o parceiro de negócios, estabeleceu-se uma compreensão clara do escopo, permitindo a definição de papéis estratégicos para cada integrante, abrangendo desde o desenvolvimento de código e design de interfaces até a pesquisa acadêmica e a preparação do pitch para a *Sprint Review*. Ao final deste período de idealização, as pesquisas foram consolidadas para definir as mecânicas centrais, a temática e os requisitos funcionais do sistema.

Na transição para a segunda semana, com o escopo devidamente delimitado, o plano de entregas foi operacionalizado via quadro Kanban. As atividades foram segmentadas em três pilares fundamentais: design, desenvolvimento e documentação. No âmbito do design, a estruturação do projeto priorizou a experiência do usuário e a acessibilidade. A escolha da paleta de cores, por exemplo, pautou-se na técnica VVAA (cores opostas no círculo cromático), visando o alto contraste para facilitar a navegação do público-alvo. Além disso, atendendo a requisitos específicos do parceiro, a interface foi projetada com botões de dimensões ampliadas e a implementação de uma funcionalidade de "lupa", que permite ao usuário aplicar zoom em qualquer ponto da tela para melhorar a visibilidade.

Na etapa de desenvolvimento, a principal dificuldade foi a implementação da região clicável e interativa do mapa, bem como o aparecimento do feedback sobre o acerto ou erro da questão, ambos dentro da função “create”. Para isso, tivemos que aprofundar no conhecimento sobre o framework Phaser e a linguagem Javascript até chegar no seguinte resultado:

Mapa:
<img src="assets\assets1\Captura de tela 2026-02-12 201925.png">
Correto:
<img src="assets\assets1\Captura de tela 2026-02-12 202016.png">
Incorreto:
<img src="assets\assets1\Captura de tela 2026-02-12 202125.png">
Código da função create:
<img src="assets\assets1\Captura de tela 2026-02-11 150210.png">

Na documentação, foi feito o preenchimento do GDD (*Game Design Document*) guiado a partir dos requisitos e pesquisas realizadas na primeira semana. Não foi encontrado nenhuma dificuldade no desenvolvimento dessa etapa.


## 4.2. Desenvolvimento básico do jogo (sprint 2)

<img src="assets/assets1/cod1.png">
<img src="assets/assets1/cod2.png">
<img src="assets/assets1/cod3.png">




**Entrega:**

**Cenas:** Foram criadas clases distintas para o Mapa e o quiz, permitindo a separação de responsabilidades e carregamento específico de assets para cada etapa.

**Lógica de interação:** Em vez de botões individuais, utilizou-se a detecção de clique em áreas específicas da imagem interativa (*setInteractive*). A validação do acerto é feita via cálculos de coordenadas:

No Mapa, a zona de acerto é definida por uma área centralizada no eixo Y e deslocada no eixo X: 

No Quiz, utilizou-se proporções decimais para definir o hitbox no canto inferior direito.

**Sistema de *feedback*:** Implementação de camadas de visibilidade (*setVisible*) para exibir instantaneamente as imagens de "correto" ou "incorreto" sobrepostas à cena, reforçando o retorno visual para o usuário.

Dificuldades Encontradas:

**Mapeamento de coordenadas:** O ajuste manual das áreas de clique (*hitboxes*) para que coincidam perfeitamente com os elementos visuais das imagens de fundo, especialmente ao lidar com diferentes escalas de tela.

**Gestão de assets:** A necessidade de organizar nomes de arquivos e caminhos no *preload* para evitar erros de carregamento (como o typo identificado em "coreto.png" no código).

**Próximos passos:**

**Transição de cenas:** Implementar a lógica para avançar entre as fases.

**Integração de acessibilidade:** Adicionar a função de lupa descrita no diagrama, para aumento do nível de personalização e acessibilidade.

**Refatoração:** Corrigir os nomes dos arquivos e centralizar os atributos de escala para facilitar ajustes futuros.

## 4.3. Desenvolvimento intermediário do jogo (sprint 3)

Durante a Sprint 3, foi desenvolvida uma versão intermediária do jogo Geo Focus, focada principalmente na implementação das mecânicas principais das atividades e na expansão do conteúdo visual. Nessa etapa, a equipe trabalhou na estrutura do sistema de quiz e na criação de novos mapas que serão utilizados nas fases interativas do jogo.
Uma das principais entregas desta sprint foi a implementação da estrutura base do quiz. Foi desenvolvido o sistema que apresenta perguntas ao jogador, exibe as alternativas de resposta e verifica automaticamente se a resposta selecionada está correta ou incorreta. Esse sistema também permite apresentar feedback visual imediato após cada tentativa. Caso o jogador selecione uma alternativa incorreta, a pergunta permanece ativa até que a resposta correta seja escolhida, garantindo que o conteúdo seja compreendido antes da progressão.
<img src="assets/assets1/exemplos-quiz.png">

Além disso, foram produzidos novos mapas e elementos visuais, que serão utilizados nas fases relacionadas à geografia física e às atividades de associação espacial. Esses mapas foram desenvolvidos com foco em clareza visual, utilizando formas simplificadas e contraste adequado para facilitar a identificação das regiões geográficas e dos elementos interativos.
<img src="assets/assets1/exemplos-mapas.png">

Também foi trabalhada a organização das telas do jogo, garantindo a integração entre os menus de conteúdo, a seleção de fases e a execução das atividades. Essa estrutura permite que o jogador navegue entre os diferentes temas do jogo e acesse as fases correspondentes de maneira organizada.
<img src="assets/assets1/materias-1.png">
<img src="assets/assets1/materias-2.png">

Durante o desenvolvimento desta versão intermediária, algumas dificuldades foram encontradas, principalmente relacionadas à implementação da lógica de funcionamento do quiz e à organização das perguntas dentro da estrutura do jogo. Também foi necessário ajustar os mapas e elementos visuais para garantir que as áreas selecionáveis fossem claras e bem posicionadas na interface.
<img src="assets/assets1/pastas-codigo.png">

---
**MELHORIAS**

Como próximos passos do projeto, a equipe pretende ampliar o número de perguntas disponíveis no sistema de quiz, adicionar novos mapas temáticos e finalizar a integração completa entre as telas do jogo. Também serão realizados ajustes na interface e na lógica de interação para garantir uma experiência mais fluida e consistente para o jogador.

## 4.4. Desenvolvimento final do MVP (sprint 4)

Para o desenvolvimento final do MVP (Minimum Viable Product), pontos a respeito das questões foram o foco para o trabalho desenvolvido na quarta sprint:

- A adição de novas telas de questões
- A adição da nova tela das configurações do áudio
- Desenvolvimento de um novo mini game de interligações de botões
- Implementação da tela de resultados com feedbacks em estrelas
- Refinamento do design dos mapas para o novo mini game

A seguir estão as telas adicionadas ou personalizadas durante o processo da 4 sprint:

**- GEOPOLÍTICA**
<div align = "center">

<sup>Tela de Questão 1 da Matéria Geopolítica.</sup>
<img src = "assets/Geopolitica/3.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 2 da Matéria Geopolítica.</sup>
<img src = "assets/Geopolitica/4.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 3 da Matéria Geopolítica.</sup>
<img src = "assets/Geopolitica/5.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 4 da Matéria Geopolítica.</sup>
<img src = "assets/Geopolitica/6.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 5 da Matéria Geopolítica.</sup>
<img src = "assets/Geopolitica/Mapa-Geopolita1.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 6 da Matéria Geopolítica.</sup>
<img src = "assets/Geopolitica/Mapa-Geopolita2.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 7 da Matéria Geopolítica.</sup>
<img src = "assets/Geopolitica/Geopolita2.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 8 da Matéria Geopolítica.</sup>
<img src = "assets/Geopolitica/Geopolita1.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 9 da Matéria Geopolítica.</sup>
<img src = "assets/Geopolitica/Geopolita3.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

**- ESPAÇO URBANO**
<div align = "center">

<sup>Tela de Questão 1 da Matéria Espaço Urbano.</sup>
<img src = "assets/Espaco Urbano/13.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 2 da Matéria Espaço Urbano.</sup>
<img src = "assets/Espaco Urbano/14.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 3 da Matéria Espaço Urbano.</sup>
<img src = "assets/Espaco Urbano/15.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 4 da Matéria Espaço Urbano.</sup>
<img src = "assets/Espaco Urbano/EspacoUrbano1.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 5 da Matéria Espaço Urbano.</sup>
<img src = "assets/Espaco Urbano/17.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 6 da Matéria Espaço Urbano.</sup>
<img src = "assets/Espaco Urbano/18.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 7 da Matéria Espaço Urbano.</sup>
<img src = "assets/Espaco Urbano/20.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 8 da Matéria Espaço Urbano.</sup>
<img src = "assets/Espaco Urbano/21.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 9 da Matéria Espaço Urbano.</sup>
<img src = "assets/Espaco Urbano/22.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

**- GEOFÍSICA**
<div align = "center">

<sup>Tela de Questão 1 da Matéria Geofísica.</sup>
<img src = "assets/Geofisica/24.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 2 da Matéria Geofísica.</sup>
<img src = "assets/Geofisica/25.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 3 da Matéria Geofísica.</sup>
<img src = "assets/Geofisica/26.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 4 da Matéria Geofísica.</sup>
<img src = "assets/Geofisica/27.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 5 da Matéria Geofísica.</sup>
<img src = "assets/Geofisica/28.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 6 da Matéria Geofísica.</sup>
<img src = "assets/Geofisica/GeoFisica1.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 7 da Matéria Geofísica.</sup>
<img src = "assets/Geofisica/Geofisica2.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 8 da Matéria Geofísica.</sup>
<img src = "assets/Geofisica/Geofisica3.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 9 da Matéria Geofísica.</sup>
<img src = "assets/Geofisica/Geofisica4.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

**- AGRÁRIO**
<div align = "center">

<sup>Tela de Questão 1 da Matéria Agrário.</sup>
<img src = "assets/Agrario/31.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 2 da Matéria Agrário.</sup>
<img src = "assets/Agrario/32.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 3 da Matéria Agrário.</sup>
<img src = "assets/Agrario/33.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 4 da Matéria Agrário.</sup>
<img src = "assets/Agrario/34.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 5 da Matéria Agrário.</sup>
<img src = "assets/Agrario/MapaAgrario1.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 6 da Matéria Agrário.</sup>
<img src = "assets/Agrario/37.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 7 da Matéria Agrário.</sup>
<img src = "assets/Agrario/38.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 8 da Matéria Agrário.</sup>
<img src = "assets/Agrario/39.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 9 da Matéria Agrário.</sup>
<img src = "assets/Agrario/MapaAgrario2.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

**- INDUSTRIAL**
<div align = "center">

<sup>Tela de Questão 1 da Matéria Industrial.</sup>
<img src = "assets/Industrial/41.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 2 da Matéria Industrial.</sup>
<img src = "assets/Industrial/42.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 3 da Matéria Industrial.</sup>
<img src = "assets/Industrial/43.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 4 da Matéria Industrial.</sup>
<img src = "assets/Industrial/44.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 5 da Matéria Industrial.</sup>
<img src = "assets/Industrial/45.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 6 da Matéria Industrial.</sup>
<img src = "assets/Industrial/46.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 7 da Matéria Industrial.</sup>
<img src = "assets/Industrial/47.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 8 da Matéria Industrial.</sup>
<img src = "assets/Industrial/48.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 9 da Matéria Industrial.</sup>
<img src = "assets/Industrial/49.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

**- MEIO AMBIENTE**
<div align = "center">

<sup>Tela de Questão 1 da Matéria Meio Ambiente.</sup>
<img src = "assets/Meio Ambiente/51.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 2 da Matéria Meio Ambiente.</sup>
<img src = "assets/Meio Ambiente/52.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 3 da Matéria Meio Ambiente.</sup>
<img src = "assets/Meio Ambiente/53.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 4 da Matéria Meio Ambiente.</sup>
<img src = "assets/Meio Ambiente/57.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 5 da Matéria Meio Ambiente.</sup>
<img src = "assets/Meio Ambiente/58.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 6 da Matéria Meio Ambiente.</sup>
<img src = "assets/Meio Ambiente/59.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 7 da Matéria Meio Ambiente.</sup>
<img src = "assets/Meio Ambiente/MapaMeioAmbiente.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 8 da Matéria Meio Ambiente.</sup>
<img src = "assets/Meio Ambiente/MeioAmbiente1.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

<div align = "center">

<sup>Tela de Questão 9 da Matéria Meio Ambiente.</sup>
<img src = "assets/Meio Ambiente/MeioAmbiente2.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>

</div>

---

### TELAS CONFIGURAÇÕES DO JOGO
A partir dos botões nas laterais, o som pode ser aumentado e reduzido por meio de "cliques", ou até mesmo desativado, considerando uma situação em que o jogo será utilizado em sala de aula por exemplo.

<div align = "center">

<sup>Tela da configuração de Áudio do jogo.</sup>
<img src = "assets/Audio.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>
</div>


### SISTEMA DE RESULTADOS

**TELA DE RESULTADOS**
A tela abaixo aparece ao fim de uma fase, ou da finalização de uma matéria. Nota-se que é possível obter 3 estrelas, isso ocorre devido a organização de questões dentro do nosso jogo: Cada fase contém 3 questões, cada estrela corresponde a uma questão correta ou não. Nesse sentido, cada matéria contém três fases, e a quantidade de estrelas corresponde ao desempenho em cada uma das fases (1,2,3).

<div align = "center">

<sup>Tela de resultados do jogo.</sup>
<img src = "assets/assets1/tela-resultados.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>
</div>


<div align = "center">

**TELA DE FASES**
Nota-se agora que a tela de fases acompanha três estrelas acima de cada uma das fases, assim, realiza-se o mapeamento de resultados por fase da maneira explicada anteriormente. 
Além disso, devido a divisão de questões por dificuldade, pensamos na implementação de um sistema onde só é possível passar para a fase 2 caso receba 2 ou mais estrelas na fase 1, e assim por diante.

<sup>Tela de fases com feedback de pontuação.</sup>
<img src = "assets/assets1/fases-resultados.png">
<sub>Fonte: Material produzido pelos autores (2026). </sub>
</div>

**REFINAMENTO DE MAPAS**
Devido a necessidade de criar interfaces e ícones extremamente acessíveis, a escolha e alteração dos mapas usados no jogo são de importância inerente ao sucesso do projeto. Nessa sprint, focamos em analisar perfeitamente os mapas implementados, melhorar todos aqueles que não cumpriam com os requisitos do projeto ou nem sequer haviam sido encontrados para ser integrados ao jogo. Alguns exemplos do processo de refinamento estão abaixo:

<img src="assets/assets1/B&A-mapa1.jpg">
<img src="assets/assets1/B&A-mapa2.jpg">
<img src="assets/assets1/B&A-mapa3.jpg">


**MINIGAME DE ASSOCIAÇÃO**
Como dito anteriormente, a implementação de um novo estilo de minigame foi realizado nessa sprint, abaixo estão alguns exemplos de questões onde é possível associar uma resposta com uma determinada região do mapa.

<img src="assets/assets1/questões-associar.jpg">


---
### MELHORIAS PARA A SPRINT 5
Como próximos passos do projeto, a equipe pretende focar em revisão e refinamentos do projeto, visto que essa foi a entrega do MVP. Dentre esses planos evidencia-se a implementação da mecânica de bloqueio de fases, ou seja, bloquear a fase 2 caso não tenha adquirido +2 estrelas na fase 1. Além disso, refinamentos em ferramentas como o botão lupa e botão next, e revisão nos conteúdos, mapas, textos, áudios e documentação do jogo.


---
## 4.4.1. Primeiro teste com eye tracker (sprint 4)
Durante a realização dos testes com o eye tracker, conduzidos pelo grupo , foi possível avaliar de forma detalhada o desempenho do sistema, a eficiência das mecânicas de interação e a adequação das decisões de design adotadas ao longo do projeto. Esses testes tiveram como objetivo validar a viabilidade técnica da proposta, identificar possíveis falhas de usabilidade e verificar a consistência da experiência do usuário em um ambiente controlado.

De modo geral, o jogo apresentou um desempenho satisfatório, demonstrando que a interação baseada exclusivamente no rastreamento ocular é tecnicamente viável e funcional dentro do escopo proposto. A execução das principais funcionalidades ocorreu de forma estável, sem a ocorrência de falhas críticas, o que evidencia um bom nível de maturidade do protótipo nesta etapa do desenvolvimento. O fluxo de navegação entre as telas também se mostrou coerente em sua maioria, permitindo que os usuários compreendessem a progressão do jogo e realizassem as ações esperadas sem grandes dificuldades.
Outro ponto positivo importante refere-se à qualidade do design geral do sistema, que foi considerado satisfatório durante os testes. A organização visual das interfaces apresenta boa hierarquia de informação, com elementos bem distribuídos e de fácil identificação. O uso de contraste adequado entre fundo e componentes interativos favorece a legibilidade e contribui para a acessibilidade, enquanto a padronização dos ícones e botões auxilia na construção de uma experiência mais previsível e intuitiva. Esses fatores, em conjunto, indicam que o projeto está alinhado a princípios de design centrado no usuário e acessibilidade digital.
Além disso, a estrutura das telas e o fluxo de interação demonstraram coerência, permitindo que as mecânicas propostas, como seleção de alternativas, navegação entre menus e interação com mapas, fossem executadas de maneira consistente. O sistema também apresentou respostas claras após as ações do usuário, reforçando a sensação de controle e compreensão da interface, elementos fundamentais para a experiência em jogos educacionais.

No entanto, os testes também evidenciaram um ponto que necessita de ajuste para aprimoramento da usabilidade. O principal deles está relacionado ao botão de “voltar”, que apresentou inconsistências durante a interação. Em alguns momentos, sua área de ativação não se mostrou funcional, pela dificuldade de alcançá-lo na tecla com o eye tracker. Esse comportamento indica a necessidade de revisão do design desse elemento, especialmente no que se refere ao seu tamanho, posicionamento e destaque visual, para garantir maior alinhamento com os demais componentes interativos do sistema. Por isso, ajustamos a posição dos elementos na tela para que fosse possível ampliar o botão next e torná-lo útil.

<img src="assets/assets1/teste-et1.jpg">
<img src="assets/assets1/teste-et2.jpg">
<img src="assets/assets1/teste-et3.jpg">
<img src="assets/assets1/teste-et4.jpg">




## 4.5. Revisão do MVP (sprint 5)

   Neste estágio de aprimoramento, otimizamos diversos aspectos do projeto, incluindo a 
   estética, a experiência do jogador (UX) e a estabilidade das mecânicas, como a adição da Logo na Tela Inicial, e a remoção da Lupa no menu de fases, que agora conta com uma lógica de desbloqueio progressivo, de modo que faz-se necessário conseguir ao menos 2 estrelas antes de acessar a próxima fase.

   Sendo assim, segue abaixo a lista dos refinamentos do MVP(Produto Mínimo Viável) que o time realizou, com a representação visual dessas mudanças

   - Adição do ícone do logo na tela inicial
   - Adição de um sistema de bloqueamento de fases
   - Implementação visual de um mecanismo de identificação da página atual com pontos de navegação na parte inferior da tela
   - Alteração do botão de próximo e voltar da pagina menu de matérias
   - Adição de uma nova tela de configurações
   - Implementação de uma página de tutoriais
   - Nova página 2 dos tutoriais
   - Organização do Flow de cenas

   <div align = 'center'>
<p align = 'center'> Logo na tela inicial do jogo.</p>
	<img src ="assets/assets1/logoo.png">
 <p align = 'center'>Fonte: material produzido pelos autores (2026).</p> <br><br>
</div>

   <div align = 'center'>
<p align = 'center'> Bloqueamento de fases.</p>
	<img src ="assets/assets1/bloqueamento.png">
 <p align = 'center'>Fonte: material produzido pelos autores (2026).</p> <br><br>
</div>

   <div align = 'center'>
<p align = 'center'> Identificação da pagina atual.</p>
	<img src ="assets/assets1/identificação.png">
 <p align = 'center'>Fonte: material produzido pelos autores (2026).</p> <br><br>
</div>


   <div align = 'center'>
<p align = 'center'> Botão voltar.</p>
	<img src ="assets/assets1/bvoltar.png">
 <p align = 'center'>Fonte: material produzido pelos autores (2026).</p> <br><br>
</div>

   <div align = 'center'>
<p align = 'center'> Botão próximo.</p>
	<img src ="assets/assets1/proximo.png">
 <p align = 'center'>Fonte: material produzido pelos autores (2026).</p> <br><br>
</div>

   <div align = 'center'>
<p align = 'center'> Tela nova configurações.</p>
	<img src ="assets/assets1/telaconfig.png">
 <p align = 'center'>Fonte: material produzido pelos autores (2026).</p> <br><br>
</div>

   <div align = 'center'>
<p align = 'center'> Página 1 do tutorial.</p>
	<img src ="assets/assets1/tutorial1.png">
 <p align = 'center'>Fonte: material produzido pelos autores (2026).</p> <br><br>
</div>

   <div align = 'center'>
<p align = 'center'> Página 2 do tutorial.</p>
	<img src ="assets/assets1/tutorial2.png">
 <p align = 'center'>Fonte: material produzido pelos autores (2026).</p> <br><br>
</div>




# 5. Testes <a id="c5"></a>

## 5.1. Casos de Teste (sprints 2 a 4)


\# | pré-condição | descrição do teste | pós-condição 
--- | --- | --- | --- 
1 | Entrar no link | o jogo deve iniciar na tela de início |  Após clicar no link o jogo deve iniciar na tela inicial
2 | Clique no botão jogar | o jogo deve mudar de tela após o click no jogar | Ele deve ir para uma tela de escolha de matérias
3 | Estar na tela de escolha de matérias | Seleção de fases realizada pelo jogador | Ir para a tela de fases da matéria escolhida
4 | Na tela de fases da determinada matéria | O jogador deve escolher entre uma das 3 fases possíveis | O jogador deve entrar na determinada fase escolhida
5 | Na tela da fase escolhida | Ele deve tentar responder a pergunta recebida | Dependendo de sua resposta, o jogador ira receber um *feedback* positivo ou negativo sobre sua resposta
6 | Ter respondido a pergunta 1 da fase escolhida | O jogador deve clicar o botão *Next* | O jogador deve ser redirecionado a próxima fase 
7 | Estar na fase 2 da matéria | O jogador deve responder a pergunta corretamente | Ele vai receber o *feedback* positivo ou negativo
8 | Receber o feedback | Ele deve clickar no botão *Next* | Ele deve ser redirecionado a fase 3 da matéria
9 | Estar a fase 3 | o Jogador deve tentar responder a pergunta recebida | O jogador ira receber um feedback dependendo de sua resposta
10 | Tela de feedback da fase 3 | O jogador deve clicar no voltar | Ele deve voltar a tela de fases pois acabou a fase
11 | Na tela de feedbacks | O jogador deve receber uma tela de parábens por ter concluido | Ele deve ser redirecionado ao menu fases 
12 | Finalizar todas as questões da matéria escolhida | O jogador após finalizar suas questões deve clicar no botão "Voltar" | Após o clique, ele deve voltar a tela de seleção de matéria

## 5.2. Testes de jogabilidade (playtests) (sprint 5)

### 5.2.1 Registros de testes

Os testadores estão apresentados na tabela com nomes fictícios, para manter a privacidade das suas identidades.

**Testes de guerrilha**

Nome | Isadora Nassandra
--- | ---
Já possuía experiência prévia com games? | Sim
Conseguiu iniciar o jogo? | Sim
Conseguiu identificar claramente os principais elementos do jogo? | Não
Conseguiu progredir no jogo? | Sim
Achou que as fases condizem com o conteúdo de Ensino Médio? | Sim
Que nota deu ao jogo? | 6/10
O que gostou no jogo? | Gostou das matérias abordadas nas questões.
O que poderia melhorar no jogo? | Facilitar a identificação do que é clicável e explicar que o jogador deve clicar no mapa.


Nome | Ferdinando Eduardo
--- | ---
Já possuía experiência prévia com games? | Sim
Conseguiu iniciar o jogo? | Sim
Conseguiu identificar claramente os principais elementos do jogo? | Sim
Conseguiu progredir no jogo? | Sim
Achou que as fases condizem com o conteúdo de Ensino Médio? | Sim
Que nota deu ao jogo? | 9/10
O que gostou no jogo? | Gostou do assunto abordado nas questões.
O que poderia melhorar no jogo? | Facilitar a identificação do botão "próximo".


Nome | Heitor Belmont
--- | ---
Já possuía experiência prévia com games? | Sim
Conseguiu iniciar o jogo? | Sim
Conseguiu identificar claramente os principais elementos do jogo? | Sim
Conseguiu progredir no jogo? | Sim
Achou que as fases condizem com o conteúdo de Ensino Médio? | Sim
Que nota deu ao jogo? | 10/10
O que gostou no jogo? | A dinâmica dos quizes.
O que poderia melhorar no jogo? | Facilitar a identificação do botão "próximo" e explicar o botão "lupa" no jogo.


Nome | Daniel Tenêncio
--- | ---
Já possuía experiência prévia com games? | Sim
Conseguiu iniciar o jogo? | Sim
Conseguiu identificar claramente os principais elementos do jogo? | Sim
Conseguiu progredir no jogo? | Sim
Achou que as fases condizem com o conteúdo de Ensino Médio? | Sim
Que nota deu ao jogo? | 7/10
O que gostou no jogo? | Os efeitos sonoros.
O que poderia melhorar no jogo? | Facilitar o uso da mecânica de "arrastar".


Nome | Bernardo Ezequiel
--- | ---
Já possuía experiência prévia com games? | Um pouco
Conseguiu iniciar o jogo? | Sim
Conseguiu identificar claramente os principais elementos do jogo? | Sim, exceto a "lupa"
Conseguiu progredir no jogo? | Sim
Achou que as fases condizem com o conteúdo de Ensino Médio? | Sim
Que nota deu ao jogo? | 8/10
O que gostou no jogo? | Uma dinâmica divertida.
O que poderia melhorar no jogo? | O jogo deveria explicar o conteúdo.


Nome | Maurício Fabiano
--- | ---
Já possuía experiência prévia com games? | Sim
Conseguiu iniciar o jogo? | Sim
Conseguiu identificar claramente os principais elementos do jogo? | Sim
Conseguiu progredir no jogo? | Sim
Achou que as fases condizem com o conteúdo de Ensino Médio? | Sim
Que nota deu ao jogo? | 8/10
O que gostou no jogo? | Do design minimalista e ícones.
O que poderia melhorar no jogo? | A lupa, o feedback de áudio e do feedback de matéria.


Nome | Rogério Ligma
--- | ---
Já possuía experiência prévia com games? | Um pouco
Conseguiu iniciar o jogo? | Sim
Conseguiu identificar claramente os principais elementos do jogo? | Sim
Conseguiu progredir no jogo? | Sim
Achou que as fases condizem com o conteúdo de Ensino Médio? | Sim
Que nota deu ao jogo? | 8/10
O que gostou no jogo? | Do design minimalista, do quiz e da dinâmica de jogo.
O que poderia melhorar no jogo? | As palavras serem maiores, a lupa precisa aumentar muito mais os elementos e as perguntas serem mais difíceis.


Nome | Austin Arivaldo
--- | ---
Já possuía experiência prévia com games? | Um pouco
Conseguiu iniciar o jogo? | Sim
Conseguiu identificar claramente os principais elementos do jogo? | Sim
Conseguiu progredir no jogo? | Sim
Achou que as fases condizem com o conteúdo de Ensino Médio? | Sim
Que nota deu ao jogo? | 9/10
O que gostou no jogo? | Do feedback de "estrelas" e das cores.
O que poderia melhorar no jogo? | O botão de próxima matéria e o jogo de arrastar não é tão intuitivo.


Após os playtests realizados por estudantes do INTELI não pertencentes ao nosso grupo, conseguimos adquirir feedbacks muito úteis sobre diversos aspectos do nosso projeto.
É importante ressaltar que os testadores experienciaram o jogo sem um contexto prévio; ou seja, eles não foram informados sobre o propósito do projeto e seu público-alvo.

Os elogios mais prevalentes que recebemos tratam-se da dinâmica geral do jogo (estrutura de fases, flow ou dinâmica das fases, por exemplo), dos conteúdos pedagógicos que abordamos (as 6 matérias de geografia) e da identidade visual (design minimalista e uso das cores).

Já os pontos negativos foram diversos, porém quase todos eles apontam um mesmo problema em comum, que é a clareza e identificação de elementos do jogo. Isso se deu pela falta de indicações de onde alguns botões estão localizados na tela e a ausência de explicações sobre o propósito de alguns elementos, como o funcionamento da “lupa” e a mecânica de “arrastar” presente em fases que utilizam o mapa.

**Testes com o público alvo**


Nesse mesmo contexto, o grupo também desenvolveu um formulário no **Google Forms**, a pedido da docente de UX, que seria encaminhado a professores de estudantes pertencentes ao público-alvo do projeto, ou seja, usuários de eye tracker. O formulário contém o link jogável do jogo e tem como objetivo proporcionar ao aluno uma experiência real e inédita com o produto, permitindo que o(a) professor(a) observe a interação e registre seu feedback por meio de perguntas presentes no próprio formulário, tais como: “o aluno teve dificuldades em progredir?” e “o aluno considerou o jogo divertido?”, entre outras.

Entretanto, a aplicação desse instrumento não pôde ser concluída a tempo para inclusão na documentação final. Isso se deveu, principalmente, à limitação de prazo para entrega do projeto, o que inviabilizou o retorno das respostas em tempo suficiente, considerando que a realização dos testes com o público-alvo demanda um período maior para execução e coleta adequada dos dados.


### 5.2.2 Melhorias

Com base nos testes de jogabilidade realizados, foi possível identificar padrões claros nos feedbacks dos usuários, permitindo a elaboração de um plano de melhorias focado principalmente em usabilidade, clareza de interface e experiência do usuário (UX).

**1. Problema: Baixa clareza dos elementos interativos**

Diversos usuários relataram dificuldade em identificar elementos clicáveis e entender ações básicas, como clicar no mapa ou trocar de telas. Isso pode gerar confusão inicial, prejudicar a imersão e aumentar a frustração do jogador, especialmente no início da experiência.

Possíveis melhorias:
Padronizar botões com cores mais contrastantes, implementar um cursor diferenciado que garanta o entendimento do usuário. Além disso, a adição de ícones indicativos da passagem de telas, como no menu matérias, onde o objetivo é adicionar ícones que representem a posição do usuário em relação as telas.

**2. Problema: Botão “Próximo” pouco visível**

Múltiplos usuários relataram dificuldade em localizar o botão. Isso interrompe o fluxo do jogo e gera incerteza após completar uma ação.

Possíveis melhorias:
Refazer o design do botão, padronizando e aumentando o contraste. Ademais, evidencia-se a necessidade de reajustar a posição dos ícones na tela para que seja possível aumentar o tamanho do botão.

**3. Problema: Função da “lupa” não compreendida ou pouco efetiva**

Vários usuários não entenderam o propósito da ferramenta ou acharam a mecânica pouco efetiva. Como impacto nota-se a funcionalidade subutilizada, reduzindo acessibilidade e compreensão dos ícones quando necessário.

Possíveis melhorias:
Inserir explicação direta no tutorial de como a ferramenta funciona, além de melhorar a dinâmica da lupa, como aumentar o zoom implementado e tornar os ícones cliáveis enquanto essa estiver acionada.


**4. Problema: Falta de onboarding (explicação inicial do jogo)**

Usuários não entenderam mecânicas como uso da lupa ou sistema de progressão. Isso dificulta o aprendizado inicial e pode afastar jogadores menos experientes.

Possíveis melhorias:
Criar um tutorial inicial guiado (onboarding) com instruções passo a passo, incluindo a explicação de dinâmicas específicas como a lupa, que gerou diversas dúvidas.



**5. Problema: Falta de feedback pedagógico com a explicação do conteúdo**

Usuários sugeriram melhorias no retorno das ações e explicações de conteúdo. Isso reduz engajamento e valor educativo do jogo.

Possíveis melhorias: 
Tornar claro o objetivo de concretizar e testar o conhecimento adquirido por meio de aulas, uma vez que o jogo funciona por intermédio de questões de geografia baseado no conteúdo já estudado, ou seja, apenas coloca sob teste o conhecimento adquirido.


**Conclusão do Plano**

Os testes evidenciaram que o jogo possui uma base sólida em termos de conteúdo e proposta, porém necessita melhorias significativas na experiência do usuário, principalmente na clareza das interações. Dessa forma, as prioridades de desenvolvimento devem focar em:

- Tutorial do jogo com instruções claras.
- Melhoria da interface e identificação de elementos interativos
- Aprimoramento das mecânicas (arrastar, lupa, navegação)

A implementação dessas melhorias tende a aumentar significativamente a usabilidade, acessibilidade e satisfação geral dos jogadores, elevando o potencial do projeto GeoFocus.

# 6. Conclusões e trabalhos futuros (sprint 5) <a id="c6"></a>

O projeto GeoFocus apresentou como principais pontos fortes a consistência entre sua proposta e sua execução, especialmente no que diz respeito à acessibilidade e à experiência do usuário. 

Na seção 1 deste documento, foi desenvolvido um plano estratégico para o Geofocus com base no entendimento da proposta e da indústria. Nesse contexto, é possível reconhecer nossas expectativas e desejos para o projeto, como em 1.1.3 e 1.1.7, e quais ferramentas e estratégias usaríamos para alcançar esses obejetivos, que podem ser analisados nas seções 1.1.2, 1.1.4 e 1.1.6 por exemplo. De acordo com essas especificações e análises, conclui-se que a execução do projeto cumpriu as expectativas de seu planejamento, mesmo encontrando dificuldades.


A interface foi desenvolvida com foco claro em usuários de eyetracker, utilizando alto contraste, elementos ampliados e organização visual simples, o que reduz significativamente o esforço cognitivo e facilita a navegação. Além disso, a padronização das mecânicas — quiz, seleção no mapa e associação — contribui para uma experiência mais previsível e intuitiva, permitindo que o usuário compreenda rapidamente como interagir com o sistema. A estrutura pedagógica também se mostra eficiente, já que a progressão condicionada ao acerto reforça o aprendizado e evita avanços sem compreensão do conteúdo.
Apesar desses pontos positivos, os testes evidenciaram alguns aspectos que precisam ser aprimorados. Um dos principais problemas identificados foi a imprecisão da hitbox, especialmente nas interações com mapas, o que pode dificultar a seleção correta dos elementos pelo usuário. Outro problema relevante foi a dificuldade de uso do botão “voltar”, que apresentou baixa visibilidade e uma área de interação pouco eficiente, impactando a navegação. Além disso, foi identificada a falha no fluxo ao final da fase de Geopolítica, em que o jogador era direcionado para uma tela em branco, indicando a necessidade de melhor definição dos estados finais do sistema. A mecânica de arrastar com o olhar também apresenta limitações em termos de precisão e controle, o que pode dificultar a execução de determinadas atividades.


Com base nesses pontos, o plano de ações para melhorias imediatas ou futuras envolve ajustes específicos e aplicáveis. Em relação à hitbox, realizamos a redução e melhor definição das áreas interativas, especialmente nos mapas, garantindo maior precisão na seleção por meio do olhar. Para o botão “voltar”, melhoramos o posicionamento, aumento do contraste visual e ampliação da área de interação, além da padronização do elemento em todas as telas. No caso da falha de fluxo, foi implementada a correção do redirecionamento ao final das fases, garantindo que o jogador seja sempre levado para a tela de conclusão (estrelas), evitando interrupções na experiência. Para a mecânica de arrastar, o plano inclui a simplificação da interação, ampliação das áreas de encaixe e melhoria do feedback visual durante o movimento.
Além dessas melhorias, o grupo identificou possibilidades de evolução do projeto. Entre elas, destaca-se a inclusão de audiodescrição nas alternativas, que surgiu como um feedback dos testes de guerrilha e representa uma melhoria importante para a acessibilidade. Também há interesse em expandir o banco de questões, implementar níveis de dificuldade adaptativos, desenvolver um sistema de acompanhamento de desempenho para professores e ampliar o conteúdo para outras disciplinas.


Dessa forma, embora o projeto já apresente resultados consistentes e alinhados aos seus objetivos, as melhorias identificadas indicam um caminho claro de evolução. A continuidade do desenvolvimento de forma iterativa permitirá aprimorar a qualidade da experiência, aumentar a acessibilidade e fortalecer a efetividade pedagógica do sistema.

# 7. Referências (sprint 5) <a id="c7"></a>

BLOODPIXELHERO. Error.wav. 2021. Disponível em: https://freesound.org/s/572936/. Acesso em: 15 mar. 2026.

BWG2020. Correct-2.wav. 2018. Disponível em: https://freesound.org/s/456162/. Acesso em: 15 mar. 2026.

FIGMA. What is Human Computer Interaction? Disponível em: https://www.figma.com/resource-library/human-computer-interaction/. Acesso em: 1 abr. 2026.

GOMES, Linda. Deficiência visual atinge cerca de 1,4 milhão de crianças no mundo. Portal Saúde no Ar, 2019. Disponível em: https://www.portalsaudenoar.com.br/deficiencia-visual-atinge-cerca-de-14-milhao-de-criancas-no-mundo/. Acesso em: 8 abr. 2026.

HARVARD BUSINESS SCHOOL. The Five Forces. Institute for Strategy & Competitiveness. Disponível em: https://www.isc.hbs.edu/strategy/business-strategy/Pages/the-five-forces.aspx. Acesso em: 19 mar. 2026.

INVESTOPEDIA. Porter’s Five Forces Explained and How to Use the Model. Disponível em: https://www.investopedia.com/terms/p/porter.asp. Acesso em: 19 mar. 2026.

NIELSEN, J. Iterative User Interface Design. Nielsen Norman Group, 1993. Disponível em: https://www.nngroup.com/articles/iterative-design/. Acesso em: 2 abr. 2026.

PORTER, M. E. The Five Competitive Forces That Shape Strategy. Harvard Business Review, 2008. Disponível em: https://hbr.org/2008/01/the-five-competitive-forces-that-shape-strategy. Acesso em: 19 mar. 2026.

PROJECT MANAGEMENT INSTITUTE. Risk Management. Disponível em: https://www.pmi.org/learning/library/risk-management-9096. Acesso em: 25 mar. 2026.

RD STATION. Metas SMART: o que são, como definir e por que adotar. Disponível em: https://www.rdstation.com/blog/vendas/metas-smart/. Acesso em: 22 mar. 2026.

SOUSA, Gizele da Silveira. Tecnologias assistivas: as dificuldades de aprendizagem dos alunos com deficiência visual e baixa visão. Revista Científica Multidisciplinar Núcleo do Conhecimento, v. 16, p. 84–94, 2017. Disponível em: https://www.nucleodoconhecimento.com.br/educacao/alunos-com-deficiencia-visual. Acesso em: 8 abr. 2026.

TOTVS. O que é KPI: tipos, principais e como criar na empresa. Disponível em: https://www.totvs.com/blog/negocios/o-que-e-kpi/. Acesso em: 2 abr. 2026.

SEBRAE, O que é e como fazer gerenciamento de riscos. Disponível em: https://sebrae.com.br/sites/PortalSebrae/o-que-e-e-como-fazer-gerenciamento-de-riscos,64a2c53a24187810VgnVCM1000001b00320aRCRD. Acesso em: 25 mar. 2026.