# 02 — Registro de Decisões (ADR)

Registro curto das decisões estruturais do projeto e do porquê de cada escolha.

---

## DEC-001 — Engine inicial Web com checkpoint para Godot 4
- **Data:** 2026-12-19
- **Status:** Aceita *(atenção reforçada pela DEC-006)*
- **Decisão:** Começar o protótipo na Web com `Vite + TypeScript + React Three Fiber (Three.js)`, mantendo dados em JSON e assets em `.glb`. Realizar um *checkpoint* obrigatório ao final do **Marco 3 (`v0.1`)** para decidir se seguimos na Web até a `v1.0` ou migramos para **Godot 4**.
- **Motivo:** Validação rápida de *game feel* e excelente compatibilidade com IA. *Nota:* como o jogo agora inclui uma vila inteira para decorar, ciclo dia/noite e estações, a chance de migrar para o Godot 4 no checkpoint é alta (editor visual e iluminação dinâmica mais confortáveis).

## DEC-002 — Alvo da v1: PC + DualShock 4
- **Data:** 2026-12-19
- **Status:** Aceita
- **Decisão:** A v1 será focada exclusivamente em computador, com suporte principal ao controle de PS4 (via Gamepad API, USB/Bluetooth) e teclado como fallback.
- **Motivo:** Reduz complexidade de *layout* responsivo, controles *touch* e empacotamento móvel.

## DEC-003 — Regra da Não-Repetição
- **Data:** 2026-12-19
- **Status:** Aceita
- **Decisão:** Eliminar barra de energia, punição por horário, morte de plantas e tarefas manuais repetitivas de longo prazo.
- **Motivo:** Evitar o atrito de *grind* que atrapalha a exploração e o avanço na história.

## DEC-004 — Conceito Híbrido: Arquipélago Costeiro com Aquedutos
- **Data:** 2026-12-19
- **Status:** Expandida pela DEC-006
- **Decisão:** Combinar o cenário litorâneo/mediterrâneo e a narrativa das 3 nascentes com a estrutura modular de ilhotas desbloqueáveis.
- **Motivo:** Entrega a atmosfera solar/mística desejada e isola cada área como uma pequena maquete.

## DEC-005 — Documentação no Obsidian com Markdown padrão
- **Data:** 2026-12-19
- **Status:** Aceita
- **Decisão:** Manter o cofre Obsidian na pasta `docs/` do repositório, anexos em `_assets/`, links relativos e **Wikilinks desativados**.
- **Motivo:** Garante compatibilidade total com GitHub e leitura direta por agentes de IA (Claude/GPT).

## DEC-006 — Loop Duplo (Vida na Vila + História) via Fatia Vertical
- **Data:** 2026-12-19
- **Status:** Aceita
- **Decisão:** Expandir a Ilha Central de uma praça isolada para uma **vila costeira** com cultivo, vendas, moradores e decoração, integrados à exploração das 3 ilhotas. Para controlar o aumento de escopo, construir primeiro uma **Fatia Vertical (`v0.1`)** antes de expandir conteúdo.
- **Motivo:** Atende ao desejo de construir e expandir uma "vida" dentro da história sem transformar o primeiro protótipo em um projeto travado.

## DEC-007 — Tempo: Relógio Suave + 4 Estações sem punição
- **Data:** 2026-12-19
- **Status:** Aceita
- **Decisão:** Adotar relógio suave (manhã/tarde/noite, sem desmaio; dormir na porta da casa vira o dia) e 4 estações (com paleta/luz e sementes próprias). Na virada de estação, plantas não morrem — são colhidas automaticamente para a caixa de venda. Na `v0.1`, manter luz fixa e estação base; implementar relógio na `v0.2` e estações na `v0.5`.
- **Motivo:** Dá sensação viva de passagem do tempo preservando o ritmo relaxante e mantendo o protótipo inicial enxuto.

## DEC-008 — Cultivo: Regador inicial → Automação via Aqueduto
- **Data:** 2026-12-19
- **Status:** Aceita
- **Decisão:** O jogador rega manualmente apenas o canteirinho inicial (4 espaços). Ao restaurar o 1º aqueduto, esse canteiro passa a ser irrigado automaticamente para sempre.
- **Motivo:** Cria sensação imediata de cuidado manual e transforma a restauração do 1º aqueduto em uma recompensa mecânica super gratificante, sem gerar repetição no resto do jogo.

## DEC-009 — Prioridades de expansão e mundo 100% ao ar livre na v1
- **Data:** 2026-12-19
- **Status:** Aceita
- **Decisão:** Priorizar (1) trazer moradores novos / reabrir lojinhas e (2) decorar o quintal e a praça. Todas as lojas serão **barraquinhas ao ar livre** e a casa do jogador não terá interior explorável na v1 (dormir clicando na porta).
- **Motivo:** Concentra esforço no que gera maior sensação de progresso visual e corta a complexidade de interiores, transições de cena e câmera interna.

## DEC-010 — Espírito da Água (Tartaruga) e Assinatura Visual
- **Data:** 2026-12-19
- **Status:** Aceita
- **Decisão:** A **tartaruga de cerâmica** (branca/creme com ondas turquesa, musgo e broto no casco) é o Espírito da Água oficial. Evolução visual prevista conforme as nascentes: casco seco → musgo → brotinho → flor aberta (0/3 → 3/3). O sapo de cerâmica descartado será reaproveitado como estatueta decorativa vendida pelo 2º morador. O padrão creme com ondas turquesa é adotado como motivo visual da cerâmica da vila (regador, vasos, fonte).
- **Motivo:** A tartaruga tem leitura superior na câmera top-down (~50°), traduz visualmente a ideia de "mini-ilha viva" e a folha do sapo poderia tampar o rosto vista de cima.

## DEC-011 — Título oficial: Mossback Isles
- **Data:** 2026-12-19
- **Status:** Aceita
- **Decisão:** Adotar **Mossback Isles** como título oficial do jogo (e `gitirana/mossback-isles` como repositório principal), substituindo o título provisório *Brisa e Aqueduto*.
- **Motivo:** Nome curto, memorável em inglês e diretamente ligado à identidade visual do Espírito da Água (tartaruga de cerâmica com musgo no casco) e à estrutura de arquipélago.