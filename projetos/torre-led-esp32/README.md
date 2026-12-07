# Torre LED com ESP32

Interface experimental em React para controlar uma torre iluminada: seleção de cor, brilho, velocidade, efeitos e desligamento por requisições HTTP.

## Executar a interface

Requisito: Node.js compatível com Vite 6.

```sh
npm ci
npm start
```

Abra http://127.0.0.1:3000. Para gerar o bundle, use `npm run build`.

A entrada padrão do Vite preserva a página HTML da raiz. A pasta `src/` contém uma variação da interface em React.

Copie `.env.example` para `.env` e configure `VITE_ESP32_URL` com o endereço do seu próprio dispositivo. O endereço `192.0.2.1` é reservado para documentação e precisa ser substituído. O firmware do ESP32 não faz parte deste repositório. A integração depende das rotas de firmware e das permissões CORS; ainda precisa de validação com hardware físico.

## Protótipos anteriores

Os arquivos HTML da raiz e as páginas de referência em `public/` foram mantidos como referências da evolução da interface. O bloqueio por senha em HTML é somente uma demonstração local e não protege uma aplicação publicada. O valor de exemplo da cópia consolidada é `demo-only-change-me`.

A licença original está em [LICENSE](LICENSE).

As mídias grandes usam referências fixas para o acervo original. Veja [MIDIAS.md](MIDIAS.md). O bundle anterior de `public/assets` não foi republicado; gere o build localmente com Vite.

Scripts de manutenção, configuração de workspace e dados de acesso de infraestrutura ficaram fora da cópia pública.
