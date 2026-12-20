# 01 — Game Design Document (GDD)

**Título oficial:** Mossback Isles *(anteriormente "Brisa e Aqueduto")*  
**Gênero:** *Cozy life-sim* + aventura leve de restauração e exploração  
**Escopo em camadas:** `v0.1` (Fatia Vertical jogável) → `v0.2` (Tempo & Decoração) → `v0.5` (Estações & Arquipélago) → `v1.0` (Polimento)  
**Plataforma (v1):** PC (navegador) com controle via Gamepad API (HUD exibe "Controle") e teclado como alternativa  
**Última atualização:** 2026-12-20

---

## 1. Conceito e Fantasia
Você chega de barco a um pequeno arquipélago litorâneo de pedras claras, telhados de terracota, ruínas fofas e mar turquesa. A **vila na ilha central** está quase vazia porque os antigos aquedutos secaram. Você assume uma pequena casinha com quintal, recomeça o jardim, vende o que colhe, decora a vila e explora as ilhotas vizinhas para reativar as três nascentes — trazendo água, vida e antigos moradores de volta para a praça.

**Referências principais:** *The Legend of Zelda: Link’s Awakening* (Switch) e *Echoes of Wisdom* (estética diorama/miniatura), sensação de rotina viva e comunidade de *Stardew Valley* (sem o cansaço repetitivo).

---

## 2. Regra da Não-Repetição (Anti-Fadiga)
- **Sem barra de energia/estamina.**
- **Sem desmaio ou punição por horário.**
- **Sem plantas murchando ou morrendo** (nem na troca de estação).
- **Automação como recompensa:** no início, você rega manualmente apenas **1 canteirinho pequeno (4 espaços)** com um regador. Assim que restaura o **1º aqueduto**, a água corre pela calha e irriga esse espaço **permanentemente**. Novos canteiros desbloqueados já se conectam aos aquedutos.

---

## 3. O Loop Duplo (Vida ↔ História)
Os dois lados do jogo se alimentam o tempo todo:

| Pilar | O que você faz | O que ele libera |
|---|---|---|
| **Sua Vida (Vila)** | Planta, colhe, vende na caixa do píer, compra sementes/decorações nas barraquinhas, conversa com moradores e decora quintal/praça. | **Moedas** (sementes novas, móveis/decorações e reformas simples da vila) e **evolução dos diálogos** com os moradores. |
| **A História (Ilhotas)** | Explora as ilhotas vizinhas, resolve os desvios de água nos aquedutos e lê os bilhetes da antiga guardiã. | **Irrigação automática**, **mais canteiros**, **novos moradores retornando** (reabrindo barraquinhas na praça), sementes raras e a próxima ilhota. |

### Prioridades de expansão de vida (v1.0)
1. **Trazer moradores novos / reabrir lojinhas** (barraquinhas ao ar livre na praça).
2. **Decorar o quintal e a praça da vila** (posicionar vasos, bancos, lanternas, cercas e flores em espaços da ilha central).

---

## 4. Tempo, Clima e Estações
- **Relógio suave (`v0.2+`):** o sol gira suavemente (manhã → tarde → noite com luzes quentes nas lanternas). O jogador **nunca desmaia**; para avançar para o dia seguinte (fazer plantas crescerem, contabilizar vendas da caixa do píer e renovar estoques), basta interagir com a **porta da sua casinha** para dormir.
- **4 Estações (`v0.5+`):** Primavera, Verão, Outono e Inverno *(duração sugerida: 10 a 14 dias por estação, a calibrar no playtest)*. Cada estação muda:
  - Paleta de iluminação, cor da folhagem/grama e clima leve opcional (pétalas, brisa dourada, folhas, garoa suave).
  - Sementes disponíveis nas barraquinhas e falas sazonais dos moradores.
  - **Virada sem punição:** na mudança de estação, plantas da estação anterior não morrem — são colhidas automaticamente e enviadas para a caixa de venda (com um aviso carinhoso ao acordar).
- *Nota de `v0.1`:* começa com **luz fixa de fim de tarde dourado** (estação base: Primavera/Verão). O dia vira quando você dorme na porta da casinha.

---

## 5. Estrutura do Mundo (Arquipélago)
Cada ilhota é uma maquete independente cercada por mar turquesa. **Na v1, tudo acontece ao ar livre** (sem telas de interior de casas).

```text
          [Ilhota 2: Mirante]
                   |
            (ponte de raízes)
                   |
[Ilhota 1] --- [ILHA CENTRAL: A VILA] --- [Ilhota 3: Ruína Alta]
 (Jardim)       (Casa + Praça + Píer)
```

### Ilha Central (A Vila)
- **Seu quintal:** casinha aconchegante (porta interativa para dormir), canteiro inicial seco (4 espaços, depois ligado ao aqueduto) e espaço para novos canteiros/decoração.
- **Píer:** barco do barqueiro e **caixa de venda** (onde você deposita colheitas e recebe as moedas ao dormir).
- **Praça central:** **Fonte Central seca** (3 canais de entrada), o **Espírito da Água** adormecido e **3 espaços para barraquinhas ao ar livre** (começam fechados/cobertos com lona e reabrem conforme os moradores retornam).

### Ilhotas (História Principal)
- **Ilhota 1 (Tutorial natural — `v0.1`):** já acessível por uma ponte de madeira simples. 1 semente especial, 1 bilhete da guardiã e 1 obstáculo simples na calha (girar comporta). **Recompensa:** automatiza o canteiro inicial, enche a Fonte (1/3), traz a **1ª moradora** de volta (barraquinha de sementes) e ergue a ponte de raízes para a Ilhota 2.
- **Ilhota 2 (`v0.5`):** 2 elementos conectados na calha (ex.: remover pedra + girar comporta) + bilhete 2. **Recompensa:** novos canteiros irrigados, Fonte (2/3), **2º morador** (barraquinha de decoração/cerâmica) e ponte para a Ilhota 3.
- **Ilhota 3 (`v0.5`):** desafio curto combinando as mecânicas anteriores + bilhete 3. **Recompensa:** Fonte (3/3), **3º morador** (barraquinha de flores raras/chás ou curiosidades) e desbloqueio da sequência final.

---

## 6. Personagens e História (Curta e Intimista)
- **Protagonista:** proporções chibi, cabelo castanho em rabo de cavalo com laço verde, orelhas pontudas sutis, túnica creme com cachecol/detalhes verde-oliva e mochila marrom.
- **Barqueiro (NPC inicial):** idoso tranquilo e dorminhoco perto do píer. Recebe você, explica a caixa de venda e reage conforme a vila enche.
- **Espírito da Água (NPC inicial):** guardião pequeno em forma de **tartaruga de cerâmica creme e turquesa com musgo e broto no casco** _(ver DEC-010)_. Acorda gradualmente a cada nascente (1/3 → 3/3) e orienta sobre os aquedutos.
- **3 Moradores retornantes *(reabrem as barraquinhas)*:**
  1. **Sementeira / Botânica (`v0.1`):** vende sementes (incluindo sazonais na `v0.5`).
  2. **Ceramista / Artesão (`v0.2/v0.5`):** vende itens de decoração para o quintal e a praça.
  3. **3º Morador (`v0.5`):** vende sementes raras, lanternas e itens especiais *(papel exato a fechar depois do M3)*.
- **Antiga Guardiã (narrativa ambiental):** 3 bilhetes curtos escondidos nas ilhotas revelando por que ela partiu e o papel daquele arquipélago.

**Final da história principal:** quando as 3 nascentes se juntam, a Fonte Central se enche de água turquesa, flores brotam pela praça, o espírito desperta por completo e acontece um pequeno festival/diálogo de celebração com todos os moradores. Após o encerramento, o jogador **continua jogando livremente** (cultivando, decorando e passando pelas estações).

---

## 7. Direção Visual (Parâmetros para IA / Engine)
- **Atmosfera base:** solar, nostálgica e levemente mística (Primavera/Verão ao fim de tarde dourado; sombras longas e quentes).
- **Câmera:** top-down angulada (~45° a 55°), **FOV baixo (25° a 35°)** ou projeção ortográfica, para achatar a profundidade e criar efeito de miniatura.
- **Pós-processamento:** *tilt-shift / depth of field* sutil nas bordas superior e inferior + *bloom* muito leve na água, lanternas e pontos de luz.
- **Materiais:** PBR simples, cores quentes e levemente pastéis, formas arredondadas, *roughness* médio-baixo (aspecto de plástico fosco, cerâmica e madeira pintada).
- **Assets 3D:** prioridade para pacotes estilizados gratuitos em `.glb` (Kenney, KayKit, Quaternius).
- ### Paleta Oficial — Primavera/Verão (Base)
**Conceito:** Mediterrâneo em miniatura (contraste entre arquitetura quente e água turquesa).

| Categoria | Nome | HEX | Uso principal |
|---|---|---|---|
| Pedra e ruínas | Arenito quente | `#D9B58C` | Aquedutos, fonte, muros e pavimentação |
| Pedra e ruínas | Pedra envelhecida | `#A88B70` | Ruínas, rochas e detalhes desgastados |
| Grama e folhagem | Oliva dourado | `#A6A34D` | Grama seca/ao sol e musgos |
| Grama e folhagem | Verde primavera | `#718B3E` | Copas das árvores, hortas e vegetação viva |
| Terracota e madeira | Terracota artesanal | `#CC7045` | Telhados, vasos e cerâmica |
| Terracota e madeira | Madeira de mel | `#A66C3E` | Píer, portas, barracas e mobiliário |
| Água | Turquesa costeiro | `#279C9F` | Águas rasas, canais e aquedutos ativos |
| Água | Azul oceânico | `#176F83` | Águas profundas e variações do mar |
| Iluminação | Âmbar solar | `#FFD49A` | Luz de fim de tarde e reflexos *(só na luz, não nas texturas)* |
| Destaque | Rosa coral | `#E88A9C` | Flores especiais e sinais interativos *(sempre com ícone/contorno)* |
| Neutro *(apoio)* | Creme de lona | `#FAF3E6` | Espuma do mar, lonas fechadas e fundo de UI/diálogos |
| Neutro *(apoio)* | Café escuro | `#3A2C25` | Textos da UI e contornos suaves *(evitar `#000000`)* |

- **Proporção sugerida na cena:** Água 35% · Pedras 25% · Vegetação 20% · Madeira/Terracota 12% · Luz dourada 5% · Destaques 3%.
- **Regras rápidas:** acabamento acetinado (madeira pintada/cerâmica); sombras quentes e suaves; saturação moderada no cenário e ligeiramente maior nos itens de gameplay; terra do canteiro varia de tom entre seca (mais clara) e regada (mais escura/acetinada).

---

## 8. Controles (Abstração por Ações)
O código **nunca** lê teclas ou botões diretamente; tudo passa por ações mapeadas. A interação com o mundo é **contextual** (na frente de terra seca → rega; terra livre com semente selecionada → planta; planta madura → colhe).

| Ação | DualShock 4 (PS4) | Teclado | Uso principal |
|---|---|---|---|
| `move` | Analógico esquerdo | `WASD` / Setas | Mover personagem / cursor de decoração |
| `interact` | `✕` (Cruz) | `E` / `Espaço` | Falar, plantar, regar, colher, vender, dormir, acionar comporta |
| `cancel` | `○` (Bola) | `Esc` | Fechar diálogo / loja / sair do modo decoração |
| `cycle_prev` / `cycle_next` | `L1` / `R1` | `Q` / `R` | Alternar semente ou item na barra rápida |
| `decorate_mode` | `△` (Triângulo) | `B` | Entrar/sair do modo decoração *(na `v0.2+`)* |
| `rotate` | `□` (Quadrado) | `F` | Girar item em 90° no modo decoração |
| `pause` | `Options` | `Tab` | Menu de pausa simples |

- **Deadzone obrigatória:** `0.15` no analógico esquerdo para evitar *drift*.
- **HUD contextual:** exibir ícone pequeno acima do objeto interativo (`✕` para controle, `E` para teclado, trocando automaticamente conforme o último dispositivo usado).

---

## 9. Escopo: `v0.1` vs. `v1.0` vs. Fora da v1
- **Entra na `v0.1` (Fatia Vertical):** movimentação + controle PS4, casa (dormir), 1 canteiro de 4 espaços, regador manual inicial, 1 tipo de planta, caixa de venda + moedas, Barqueiro, 1ª moradora (barraquinha de sementes), Ilhota 1, 1º aqueduto (automatiza o canteiro) e 1º bilhete.
- **Entra depois (`v0.2` → `v1.0`):** relógio suave, 4 estações, modo decoração (quintal + praça), Ilhotas 2 e 3, 2º e 3º moradores, mais sementes/decorações, final da história, assets `.glb`, áudio e save em `localStorage`.
- **Fica FORA da v1 (Antiescopo):**
  - Interiores de casas / decoração interna.
  - Combate, barra de vida, inimigos ou *game over*.
  - Culinária, *crafting* complexo, pesca ou mineração.
  - Inventário gigante com peso ou limite de mochila.
  - Melhoria de tamanho/andares da casa *(fica para possível `v2`)*.
  - Sistema de romance/casamento ou árvores complexas de presentes *(na v1, amizade evolui com o progresso e conversas)*.
  - Rotinas complexas de NPC andando por hora do dia *(na v1, ficam em seus pontos e mudam de posição em eventos/noite)*.
  - Save em nuvem ou multiplayer.

---

## 10. Arquitetura e Portabilidade
- **Stack definitiva até v1.0 (DEC-012):** `Vite` + `TypeScript` + `React` + `React Three Fiber` (Three.js).
- **Separação limpa:**
  - `src/data/*.json` → `crops.json`, `seasons.json`, `lighting.json`, `decorations.json`, `dialogues.json`, `islands.json`, `config.json` (velocidade, FOV, *deadzone*).
  - `src/core/` → estado do jogo, economia, ciclo de dias e regras (independente de renderização).
  - `src/scene/` → componentes 3D, câmera, iluminação, input, colisões e grade simples de decoração.
  - `src/ui/` → HUD mínima (moedas, dia/estação, barra rápida de itens), loja da barraquinha e diálogos em HTML/CSS.