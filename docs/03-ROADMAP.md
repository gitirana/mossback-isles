# 03 — Roadmap e Marcos

Trabalhamos um marco pequeno por vez. Só avançamos quando o critério de "Pronto" do marco atual for cumprido.

---

## M0 — Setup e Direção Visual 
- [x] Criar cofre Obsidian em `docs/` e configurar links/anexos
- [x] Definir stack inicial, alvo da v1, conceito e loop duplo
- [x] Atualizar `00-INDEX.md`, `01-GDD.md`, `02-DECISIONS.md` e `04-PROMPTS.md`
- [x] Gerar imagens de referência e paleta de cores no GPT Plus (Prompt #01)
- [x] Salvar referências em `_assets/` e montar `05-MOODBOARD.canvas`
- [x] Escolher se o Espírito da Água será **tartaruga** ou **sapo** de cerâmica
- [x] Definir nome da protagonista / título final *(opcional)*

---

## 🎯 FASE `v0.1` — Fatia Vertical Jogável (Web)

### M1 — Greyboxing e Movimento (Claude) ✅ *(Concluído em 2026-12-19)*
- [x] Inicializar projeto `Vite + TypeScript + React Three Fiber` na raiz
- [x] Criar estrutura `src/data/`, `src/core/`, `src/scene/`, `src/ui/`
- [x] Montar mar plano + Ilha Central simples (área da vila) + personagem cápsula
- [x] Implementar abstração de input (`move`, `interact`, `cancel`, `cycle_prev/next`) com DualShock 4 (`deadzone 0.15`) e teclado
- [x] Configurar câmera diorama (45°–55°, FOV baixo) seguindo o jogador suavemente
- [x] Adicionar colisões básicas (bordas da ilha e blocos de teste)
- **Nota:** validado com sucesso no navegador (Pro Controller via Gamepad API + teclado), sem *drift* e com deslizamento nas colisões.

### M2 — Rotina Mínima da Vila (Claude) ✅ *(Concluído em 2026-12-19)*
- [x] Criar indicador contextual acima de objetos interativos (troca entre `✕` e `E`)
- [x] Implementar canteiro inicial (4 espaços) + 1 tipo de planta (via `crops.json`)
- [x] Implementar ciclo manual: plantar → regar com regador → dormir na porta da casa → planta cresce → colher
- [x] Criar caixa de venda no píer + contador simples de moedas (pago ao dormir)
- [x] Implementar caixa de diálogo (via `dialogues.json`) com o Barqueiro
- **Nota:** `zustand` adicionado; selo flutuante via projeção 2D (sem `drei`); tag `v0.1-m2` publicada.

### M3 — Ilhota 1 e Automação pelo Aqueduto (Claude) ✅ *(Concluído em 2026-12-20)*
- [x] Adicionar ponte de madeira ligando a Vila à **Ilhota 1**
- [x] Montar o puzzle simples da calha (girar comporta) + 1º bilhete da Antiga Guardiã
- [x] Ao ativar o aqueduto: água flui, Fonte Central vai para `1/3` e o **canteiro inicial vira irrigado automaticamente para sempre**
- [x] Reabrir a **1ª barraquinha** na praça com a 1ª moradora (vendedora de sementes)
- [x] Fazer surgir a ponte de raízes apontando para a futura Ilhota 2
- **Nota:** loop completo validado sem bugs (incluindo compra na barraquinha); tags `v0.1-m3` e `v0.1` publicadas. **Fatia Vertical `v0.1` encerrada.**

> ### 🚦 CHECKPOINT DE ENGINE (Web vs. Godot 4) ✅ *(2026-12-20)*
> - [x] A jogabilidade e o ritmo da `v0.1` estão divertidos? *(Andar fluido e loop validado sem bugs; falta apenas atmosfera/mistério, esperado no greyboxing.)*
> - [x] **Decisão:** **seguir na Web (`Vite + R3F`) até a `v1.0`** *(ver DEC-012)*.

---

## 🎯 FASE `v0.2` — Tempo e Decoração

### M4 — Relógio Suave, Modo Decoração e Atmosfera Inicial (Claude) ✅ *(Concluído em 2026-12-20)*
- [x] **#05A:** Relógio suave (`lighting.json`), neblina, lanternas, vaga-lumes, silhueta da tartaruga na fonte e +3 sementes.
- [x] **#05A-fix:** Colisores das lanternas, luz de entardecer/noite recalibrada, destaque na tartaruga, balões de ação, ícones SVG e menus lúdicos (loja + caixa de venda) com navegação por analógico/setas.
- [x] **#05B:** Modo decoração (`decorate_mode`), grade 2D no quintal/praça, rotação/recolhimento e catálogo inicial (`decorations.json` com 7 itens). *(Concluído em 2026-12-20)*

---

## 🎯 FASE `v0.5` — Estações e Arquipélago Completo

### M5 — As 4 Estações e as Ilhotas 2 e 3 *(Atual)*
- [ ] Implementar sistema de 4 estações (via `seasons.json`: paleta de luz/folhagem + sementes sazonais + colheita automática na virada)
- [ ] Construir **Ilhota 2** (puzzle com 2 elementos) + bilhete 2 + 2º morador (barraquinha de decoração) + novos canteiros
- [ ] Construir **Ilhota 3** (variação final) + bilhete 3 + 3º morador + sementes/itens raros
- [ ] Implementar a sequência final da Fonte Central (`3/3`) e celebração com os moradores (mantendo jogo livre depois)

---

## 🎯 FASE `v1.0` — Polimento ("Banho de Loja")

### M6 — Visual, Som e Acabamento
- [ ] Selecionar e baixar pacotes `.glb` estilizados (Kenney / KayKit / Quaternius)
- [ ] Substituir todos os blocos de greyboxing pelos modelos 3D finais
- [ ] Ajustar sombras suaves, *tilt-shift* sutil, *bloom* leve e partículas (água, folhas/pétalas das estações)
- [ ] Adicionar efeitos sonoros leves (água, regador, moedas, clique, brotar) e som ambiente de brisa/mar
- [ ] Adicionar tela inicial, menu de pausa e salvamento automático em `localStorage` *(ou arquivo local, se Godot)*
- [ ] Teste completo com o controle de PS4