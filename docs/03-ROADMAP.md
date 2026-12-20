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

### M2 — Rotina Mínima da Vila (Claude) *(Atual)*
- [ ] Criar indicador contextual acima de objetos interativos (troca entre `✕` e `E`)
- [ ] Implementar canteiro inicial (4 espaços) + 1 tipo de planta (via `crops.json`)
- [ ] Implementar ciclo manual: plantar → regar com regador → dormir na porta da casa → planta cresce → colher
- [ ] Criar caixa de venda no píer + contador simples de moedas (pago ao dormir)
- [ ] Implementar caixa de diálogo (via `dialogues.json`) com o Barqueiro
- **Pronto quando:** você consegue plantar, regar, dormir, colher e vender sua 1ª colheita sem bugs.

### M3 — Ilhota 1 e Automação pelo Aqueduto (Claude)
- [ ] Adicionar ponte de madeira ligando a Vila à **Ilhota 1**
- [ ] Montar o puzzle simples da calha (girar comporta) + 1º bilhete da Antiga Guardiã
- [ ] Ao ativar o aqueduto: água flui, Fonte Central vai para `1/3` e o **canteiro inicial vira irrigado automaticamente para sempre**
- [ ] Reabrir a **1ª barraquinha** na praça com a 1ª moradora (vendedora de sementes)
- [ ] Fazer surgir a ponte de raízes apontando para a futura Ilhota 2
- **Pronto quando:** o loop duplo completo funciona e a recompensa da automação é sentida na prática.

> ### 🚦 CHECKPOINT DE ENGINE (Web vs. Godot 4)
> Antes de construir relógio, decoração e o resto da vila, avaliar:
> - [ ] A jogabilidade e o ritmo da `v0.1` estão divertidos?
> - [ ] Montar a vila, iluminação dinâmica e decoração está fluido na Web ou já pede o editor visual do Godot 4?
> - [ ] **Decisão:** seguir na Web até a `v1.0` **OU** portar a `v0.1` (reaproveitando JSONs + `.glb`) para **Godot 4**.

---

## 🎯 FASE `v0.2` — Tempo e Decoração

### M4 — Relógio Suave e Modo Decoração
- [ ] Implementar relógio suave (manhã → tarde → noite com lanternas acendendo, via `lighting.json`) — sem desmaio
- [ ] Criar modo decoração (`△` / `B`) para posicionar itens simples no quintal e na praça
- [ ] Criar catálogo inicial de 5 a 8 itens de decoração (via `decorations.json`)
- [ ] Adicionar mais 2 ou 3 tipos de sementes na 1ª barraquinha

---

## 🎯 FASE `v0.5` — Estações e Arquipélago Completo

### M5 — As 4 Estações e as Ilhotas 2 e 3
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