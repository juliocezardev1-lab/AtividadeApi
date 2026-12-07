/* ===== AULA BACK_FASE1 - AULA 3: LEITURA DE ARQUIVOS =====
 * 
 * ASSÍNCRONO vs SÍNCRONO?
 * 
 * SÍNCRONO: Espera terminar uma coisa para fazer a próxima
 * ASSÍNCRONO: Faz várias coisas ao mesmo tempo
 * 
 * Exemplo de ASSÍNCRONO:
 * - Ler um arquivo não interrompe o resto do código
 * - Quando termina, chama uma função callback
 */

const fs = require('fs');

// === LEITURA ASSÍNCRONA (Com callback) ===
// fs.readFile() = ler um arquivo SEM BLOQUEAR
fs.readFile('./dados.csv', (err, data) => {
    // Essa função só é executada quando o arquivo é lido
    // err = erro (null se não tiver erro)
    // data = conteúdo do arquivo (em bytes/buffer)

    if (err) {
        // Se teve erro, mostra o erro
        console.log(err);
    }
    else {
        // Se não teve erro, mostra o conteúdo
        // data.toString() = converte bytes em texto
        console.log(data.toString());
    }
});

// === LEITURA SÍNCRONA (Comentada abaixo) ===
// ATENÇÃO: Isso BLOQUEIA o resto do código!
// Use apenas em casos especiais

// let dados = '';
// if(fs.existsSync('./dados.csv')){
//     // Se arquivo existe
//     dados = fs.readFileSync('./dados.csv');
//     // ReadFileSync = ler de forma SÍNCRONA (espera terminar)
//     console.log(dados.toString());
// }
// else{
//     // Se não existe
//     console.log('Pasta não encontrada');
// }

// === IMPORTANTE ===
// Esta linha é executada IMEDIATAMENTE
// Não espera a leitura do arquivo terminar
console.log("Fim");
// Resultado: "Fim" aparece ANTES do conteúdo do arquivo

/* ===== ORDEM DE EXECUÇÃO =====
 * 1. "Fim" é exibido (é síncrono)
 * 2. O arquivo é lido (é assíncrono)
 * 3. O conteúdo do arquivo é exibido
 */