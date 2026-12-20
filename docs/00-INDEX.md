# 🌿 Brisa e Aqueduto *(título provisório)*

> Jogo *cozy* 3D em estilo diorama/*toy-box* que mistura **vida na vila** e **aventura de restauração**. Um(a) jovem aprendiz élfico(a) cultiva, vende, decora e reconstrói uma vila costeira adormecida enquanto explora três ilhotas vizinhas para reativar os aquedutos antigos — sem barra de energia e sem tarefas repetitivas.

## Status Atual
- **Fase:** Produção — v0.1
- **Versão-alvo atual:** `v0.1` — Fatia Vertical (vila mínima + Ilhota 1)
- **Marco ativo:** `M1 — Greyboxing e Movimento`
- **Próximo passo:** `Rodar o Prompt #02 no Claude (setup + movimento + controle PS4)
- **Engine atual:** Web (`Vite + TypeScript + React Three Fiber`) — *checkpoint de migração para Godot 4 ao fim do M3*.

## Documentação
- [01 — GDD (Contrato do Jogo)](01-GDD.md)
- [02 — Registro de Decisões](02-DECISIONS.md)
- [03 — Roadmap e Marcos](03-ROADMAP.md)
- [04 — Histórico de Prompts](04-PROMPTS.md)
- [05 — Moodboard Visual](05-MOODBOARD.canvas)

## Regras de Ouro do Projeto
1. **Regra da Não-Repetição:** cuidar começa manual (apenas o 1º canteirinho) e vira automático para sempre via aquedutos. Nada morre, ninguém desmaia.
2. **Fatia Vertical antes da expansão:** primeiro validamos 1 canteiro, 1 planta, 1 barraquinha e 1 ilhota (`v0.1`). Só depois abrimos relógio, estações e o resto do arquipélago.
3. **Greyboxing primeiro:** só trocamos cápsulas e cubos por modelos `.glb` quando andar, plantar e interagir com o controle estiver gostoso.
4. **Dados separados de código:** diálogos, plantas, estações, itens de decoração e regras de iluminação vivem em JSON (facilita tanto as estações quanto eventual migração para Godot 4).
5. **Tudo ao ar livre na v1:** sem interiores de casas; lojas são barraquinhas na praça e você dorme clicando na porta da sua casinha.