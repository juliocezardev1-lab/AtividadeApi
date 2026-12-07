# Passe Escolar

Projeto de autorizações de saída de sala, com perfis de estudante, professor e administração. Reúne um aplicativo Android em Java, um MVP web em Node.js e uma entrega de banco de dados.

| Módulo | Conteúdo |
| --- | --- |
| [android](android/) | App nativo, núcleo de regras, servidor Java e testes de fluxo. |
| [mvp-node](mvp-node/) | MVP web, API, SQLite e testes automatizados. |
| [fase2-banco](fase2-banco/) | Estrutura SQL, dados fictícios e consultas da entrega acadêmica. |

Os módulos são independentes e não compartilham automaticamente a mesma base.

## Executar o MVP

Requisito: Node.js 24 ou superior. Não há dependências externas.

```sh
cd mvp-node
npm test
npm start
```

Abra http://127.0.0.1:3000. A primeira execução cria a base de demonstração. Os dados e logins de teste estão no [README do MVP](mvp-node/README.md).

## Android

Abra a pasta `android` no Android Studio. O projeto requer Java 17, SDK 35 e usa o Gradle Wrapper 8.9.

```sh
cd android
./gradlew :app:assembleDebug
./gradlew :server:integrationTest
```

No Windows, use `gradlew.bat`. A chave de teste compartilhada do repositório anterior foi omitida; o Gradle gera uma chave debug local. Um APK antigo com assinatura diferente pode exigir reinstalação para receber a compilação local. Use dados fictícios ao avaliar.

O nome visual do aplicativo e os arquivos internos foram mantidos como estavam no projeto de origem. A apresentação desta pasta utiliza o nome funcional Passe Escolar. O [README original](README-original.md) e o [guia Android](android/README.md) preservam o contexto e os detalhes de funcionamento.

## Limites

Biometria e NFC dependem de validação em aparelho físico. Os testes de software não comprovam funcionamento desses sensores. As instruções de compilação e os resultados anteriores registrados nos documentos de origem devem ser distinguidos das verificações desta consolidação.
