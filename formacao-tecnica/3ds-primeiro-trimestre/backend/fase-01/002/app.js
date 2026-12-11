/* ===== AULA BACK_FASE1 - AULA 2: MÓDULOS DO NODE.JS =====
 * 
 * Um MÓDULO é uma "caixa" com funções prontas
 * 
 * Para usar um módulo:
 * const nomeDoModulo = require('nome-do-modulo');
 * 
 * require() = importa/carrega um módulo
 */

// === MÓDULO 1: OS (Operating System) ===
// O módulo 'os' fornece informações sobre o computador
const os = require('os');
// os = operational system (sistema operacional)

// FUNÇÕES DO MÓDULO OS:
// os.version() = versão do SO
// os.machine() = tipo de máquina (x64, arm64, etc)
// os.release() = número da release
// os.cpus() = informações dos processadores
// os.cpus()[0].model = modelo do primeiro processador

// Descomente para testar:
// console.log(os.version());
// console.log(os.machine());
// console.log(os.release());
// console.log(os.cpus()[0].model);

// === MÓDULO 2: FS (File System) ===
// O módulo 'fs' trabalha com ARQUIVOS e PASTAS
const fs = require('fs');
// fs = file system (sistema de arquivos)

console.log(fs);
// Resultado: Ver TODAS as funções de fs

/* ===== FUNÇÕES IMPORTANTES DO FS =====
 * 
 * fs.readFile() = ler um arquivo
 * fs.writeFile() = escrever um arquivo
 * fs.existsSync() = verificar se arquivo existe
 * fs.unlinkSync() = deletar um arquivo
 * fs.mkdirSync() = criar uma pasta
 * fs.readdirSync() = listar arquivos de uma pasta
 */
