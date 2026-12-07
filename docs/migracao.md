# Mapa da consolidação

Data: 07/12/2026. Conta: `juliocezardev1-lab`.

| Repositório de origem | Pasta no portfólio |
| --- | --- |
| `3DS-1-TRI` | [formacao-tecnica/3ds-primeiro-trimestre](../formacao-tecnica/3ds-primeiro-trimestre/) |
| `AT1_B2_T1_JULIO` | [formacao-tecnica/backend/servidor-pessoal](../formacao-tecnica/backend/servidor-pessoal/) |
| `AtividadeApi` | [formacao-tecnica/backend/atividade-api](../formacao-tecnica/backend/atividade-api/) |
| `AT_EXPR10_JULIO` | [formacao-tecnica/backend/tarefas-express-sqlite](../formacao-tecnica/backend/tarefas-express-sqlite/) |
| `Aulas-de-JS` | [formacao-tecnica/javascript/aulas](../formacao-tecnica/javascript/aulas/) |
| `BACK_FASE4` | [formacao-tecnica/backend/cadastro-produtos-versoes](../formacao-tecnica/backend/cadastro-produtos-versoes/) |
| `DESAFIO-1-TRIM2-SUPER_EXPRESS10` | [formacao-tecnica/backend/desafio-express](../formacao-tecnica/backend/desafio-express/) |
| `Exercicios-c--` | [formacao-tecnica/cpp/exercicios](../formacao-tecnica/cpp/exercicios/) |
| `Programa-oOrientadaADejetos` | [projetos/passe-escolar](../projetos/passe-escolar/) |
| `Sistema-De-Comercio` | [projetos/sistema-de-comercio](../projetos/sistema-de-comercio/) |
| `Torre3` | [projetos/torre-led-esp32](../projetos/torre-led-esp32/) |
| `Vercel` | [projetos/cadastro-de-produtos](../projetos/cadastro-de-produtos/) |

## Preservação

- Foram importadas cópias revisadas da branch principal de cada repositório. AtividadeApi estava vazio e recebeu uma pasta com esse registro.
- Os históricos, branches e metadados anteriores permanecem nos repositórios de origem. O novo histórico evita republicar uma credencial de banco que existia no acervo antigo.
- O repositório aninhado `3DS-1-TRI/BACK_FASE3/Server_Julio` foi resolvido no commit registrado e importado como arquivos comuns.
- A pasta repetida externa do desafio Express foi removida para simplificar a navegação.
- TechTake está fora desta consolidação.

## Ajustes para a cópia pública

Dependências instaladas, configurações do editor, compilados de C++, o APK e o JAR gerado do servidor Android, bases SQLite locais e uma chave Android de teste foram omitidos. Os dois ZIPs que duplicavam árvores de código foram omitidos; os ZIPs com enunciados e materiais de C++ foram preservados.

O `.env` antigo foi substituído por `.env.example`; a configuração MySQL passou a ler a senha do ambiente. Dados de contato em exemplos originalmente privados foram substituídos por valores fictícios. O protótipo HTML da torre usa somente uma senha explícita de demonstração. O Android passou a gerar sua assinatura debug local.

A credencial de banco que já constava no repositório de origem deve ser trocada no provedor. Retirar o arquivo desta cópia não revoga a credencial anterior.

O inventário detalhado, com caminhos e referências de origem, está em [migracao.json](migracao.json).

As mídias grandes da torre usam links fixos para o commit original. Dados de infraestrutura e scripts operacionais da torre não foram republicados; a interface usa somente um endereço de documentação substituível na configuração local.
