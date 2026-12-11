# Verificações da consolidação

Executadas em 07/12/2026 com Node.js 24.22.3:

| Projeto | Comando | Resultado |
| --- | --- | --- |
| Passe Escolar — MVP Node.js | `npm test` em `projetos/passe-escolar/mvp-node` | 10 testes aprovados. |
| Cadastro de Produtos | `npm ci --ignore-scripts` e `npm test` em `projetos/cadastro-de-produtos` | Instalação concluída e 6 testes aprovados. |
| Torre LED | `npm ci --ignore-scripts` e `npm run build` em `projetos/torre-led-esp32` | Instalação e build concluídos. |

Os testes de autenticação do cadastro usam respostas simuladas de banco e Turnstile. Eles não comprovam conexão com um banco real nem um deployment. O build da torre valida os arquivos da entrada HTML padrão; a comunicação com o ESP32 depende de hardware.

A compilação Android e os exercícios antigos não foram executados como parte desta consolidação. Os resultados anteriores descritos nos READMEs importados pertencem às verificações registradas nos projetos de origem.

## Revisão de 11/12/2026

Foram comparadas as referências `main` dos 11 repositórios de origem não vazios com os commits registrados no inventário de migração. Todas coincidiram; não foi identificada necessidade de importar novos commits dessas branches. Esta revisão não executou novamente os testes ou builds.
