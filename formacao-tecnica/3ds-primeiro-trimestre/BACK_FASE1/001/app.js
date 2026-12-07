/* ===== AULA BACK_FASE1 - AULA 1: CONCEITOS BÁSICOS DE NODE.JS =====
 * 
 * O que é Node.js?
 * Node.js é JavaScript fora do navegador!
 * Você pode executar JavaScript no computador/servidor
 * 
 * Para rodar este arquivo:
 * 1. Abra o Terminal
 * 2. Digite: node app.js
 */

// === PARTE 1: VARIÁVEIS E CONSOLE ===
let nome = 'joão';
console.log(nome);
// Resultado: joão

// === PARTE 2: FUNÇÕES (TUDO QUE VOCÊ JÁ APRENDEU) ===
function adicionar(a, b) {
    return a + b;
    // Soma dois números e retorna o resultado
}

console.log(adicionar(10, 12));
// Resultado: 22

// === PARTE 3: GLOBAL (Substitui window do navegador) ===
// No navegador temos: window
// No Node.js temos: global
// Descomente para ver:
// console.log(global);
// Você verá TODAS as funções globais do Node.js

// === PARTE 4: setTimeout (MESMO QUE NO NAVEGADOR) ===
// setTimeout = executar algo depois de X milissegundos
// 3000 milissegundos = 3 segundos
setTimeout(() => {
    console.log("Operação concluida com sucesso");
}, 3000);
// Depois de 3 segundos essa mensagem aparece

// === PARTE 5: VARIÁVEIS ESPECIAIS DO NODE.JS ===
// __dirname = pasta atual completa
// Exemplo: C:/Usuarios/Julio/Desktop/BACK_FASE1/001
console.log(__dirname);

// __filename = arquivo atual completo
// Exemplo: C:/Usuarios/Julio/Desktop/BACK_FASE1/001/app.js
console.log(__filename);

/* ===== O QUE VOCÊ APRENDEU =====
 * ✅ Node.js é JavaScript no servidor
 * ✅ console.log funciona igual
 * ✅ Funções funcionam igual
 * ✅ setTimeout funciona igual
 * ✅ __dirname e __filename são específicas do Node.js
 */