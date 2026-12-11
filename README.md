# Júlio Cezar | Portfólio de desenvolvimento

Projetos práticos e estudos em desenvolvimento full stack, com JavaScript, Node.js, Java, Android, C++ e bancos de dados. Este repositório reúne minha formação técnica e oferece uma estrutura para os próximos projetos da faculdade e do trabalho.

## Projetos em destaque

| Projeto | Tecnologias | O que explorar |
| --- | --- | --- |
| [Passe Escolar](projetos/passe-escolar/) | Java, Android, Node.js e SQLite | Autorizações de saída, regras de negócio, perfis de acesso e testes automatizados. |
| [Cadastro de Produtos](projetos/cadastro-de-produtos/) | Node.js, Express e PostgreSQL | API de produtos, autenticação, migração SQL e estrutura para deploy na Vercel. |
| [Sistema de Comércio](projetos/sistema-de-comercio/) | HTML, CSS e JavaScript | Interface de estoque e caixa, separada por áreas de atendimento. |
| [Torre LED com ESP32](projetos/torre-led-esp32/) | React, Vite e HTTP | Interface experimental para controlar cores, brilho e efeitos de LEDs. |

Os projetos são demonstrações de estudo. Os READMEs de cada pasta descrevem como executá-los e os limites de cada versão.

## Explore o acervo

| Pasta | Finalidade |
| --- | --- |
| [projetos](projetos/) | Aplicações com documentação de apresentação e execução. |
| [formacao-tecnica](formacao-tecnica/) | Exercícios e entregas do curso técnico em Desenvolvimento de Sistemas. |
| [faculdade](faculdade/) | Estrutura preparada para disciplinas e projetos acadêmicos futuros. |
| [trabalho](trabalho/) | Estrutura preparada para projetos profissionais que possam ser publicados. |
| [modelos](modelos/) | Modelo de README para apresentar novos projetos. |
| [docs](docs/) | Mapa da migração e guia de organização. |

## Avaliação rápida

O MVP web do Passe Escolar utiliza Node.js 24 ou superior e não tem dependências externas:

```sh
git clone https://github.com/juliocezardev1-lab/AtividadeApi.git
cd AtividadeApi/projetos/passe-escolar/mvp-node
npm test
npm start
```

Abra http://127.0.0.1:3000. O sistema cria uma base local com dados fictícios. As contas de demonstração estão no [README do MVP](projetos/passe-escolar/mvp-node/README.md).

Para avaliar a interface comercial, abra [index.html](projetos/sistema-de-comercio/index.html) no navegador. O cadastro com PostgreSQL e o app Android têm requisitos próprios, descritos em suas pastas.

## Qualidade e verificações

Na consolidação de 07/12/2026, foram aprovados 16 testes automatizados (10 no Passe Escolar e 6 no Cadastro de Produtos), além do build da Torre LED. Consulte os [resultados e limitações das verificações](docs/verificacao.md).

## Evolução e organização

Os 12 repositórios anteriores foram representados por pastas, incluindo o registro de um repositório que estava vazio. A importação usa cópias revisadas da branch principal; o histórico anterior permanece nos repositórios de origem. Dependências instaladas, configurações privadas, bases locais e arquivos de compilação foram retirados da cópia pública. Veja o [mapa completo](docs/migracao.md).

O repositório da **Tech Take** permanece independente.

Para adicionar um novo trabalho, siga o [guia de organização](docs/organizacao.md) e utilize o [modelo de README](modelos/README-projeto.md).

As mídias grandes da torre são referenciadas no [repositório original](projetos/torre-led-esp32/MIDIAS.md).
