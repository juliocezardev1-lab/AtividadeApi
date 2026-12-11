#include <iostream> // fornece std::cin, std::cout e outros objetos de fluxo de E/S
#include <cstdlib>  // fornece system() e outras funções utilitárias

using namespace std; // traz todo o namespace std para o escopo global

// Declarações antecipadas (protótipos) das funções addition sobrecarregadas.
// Cada versão aceita um número diferente de argumentos e apenas imprime a
// soma desses argumentos. O compilador usa esses protótipos para resolver as
// chamadas feitas posteriormente em main().
void addition(double, double);
void addition(double, double, double);
void addition(double, double, double, double);
void addition(double, double, double, double, double);


int main ()
{
    // howManyValues armazenará quantos números o usuário deseja somar.
    // O intervalo válido é de 2 a 5, inclusive.
    int howManyValues;

    // Um array de tamanho fixo que pode conter até cinco valores digitados pelo
    // usuário. Usamos um array para poder coletar todas as entradas antes de
    // realizar a soma, independentemente de quantos foram solicitados.
    double values[5];

    // \n-- laço de validação de entrada ----------------------------------------
    // Continua perguntando ao usuário até que ele digite um valor entre 2 e 5
    // (inclusive). Limpamos a tela após cada entrada para manter o console
    // organizado. Em sistemas não-Windows a chamada a system("cls") falharia
    // ou não teria efeito; este código assume um ambiente Windows como
    // indicado pelo caminho original do projeto.
    do
    {
        cout << "How many values you would like to add together (2 - 5): ";
        cin >> howManyValues;
        system("cls"); // clear screen (Windows specific)

    } while(howManyValues < 2 || howManyValues > 5);
    // \n-------------------------------------------------------------------------

    // Solicita os números propriamente ditos. O laço executa exatamente
    // howManyValues vezes, armazenando cada entrada na posição correspondente
    // do array values. Observa-se que mostramos i+1 ao usuário para que a
    // numeração comece em 1 em vez de 0.
    for (int i = 0; i < howManyValues; i++)
    {
        cout << "Input " << i+1 << " value: ";
        cin >> values[i];
    }

    // Depois de coletar os valores, delegamos para uma das funções
    // addition() sobrecarregadas. O switch seleciona o protótipo correto com
    // base em howManyValues; cada caso passa exatamente aquela quantidade de
    // elementos do array.
    switch (howManyValues)
    {
        case 2:
            addition(values[0], values[1]);
            break;
        case 3:
            addition(values[0], values[1], values[2]);
            break;
        case 4:
            addition(values[0], values[1], values[2], values[3]);
            break;
        case 5:
            addition(values[0], values[1], values[2], values[3], values[4]);
            break;
    }

    // Retorna zero para sinalizar término bem‑sucedido do programa ao sistema
    // operacional. Isso é convencional em funções main() em C++.
    return 0;
}

// Definições das quatro funções sobrecarregadas. Cada versão simplesmente
// imprime os operandos separados por " + " e calcula sua soma.
// As assinaturas diferem apenas pelo número de parâmetros, demonstrando
// a sobrecarga de funções em C++.

void addition(double n1, double n2)
{
    // versão com dois argumentos: imprime a expressão e seu resultado
    cout << n1 << " + " << n2 << " = " << n1 + n2;
}

void addition(double n1, double n2, double n3)
{
    // versão com três argumentos
    cout << n1 << " + " << n2 << " + " << n3
         << " = " << n1 + n2 + n3;
}

void addition(double n1, double n2, double n3, double n4)
{
    // versão com quatro argumentos
    cout << n1 << " + " << n2 << " + " << n3 << " + " << n4
         << " = " << n1 + n2 + n3 + n4;
}

void addition(double n1, double n2, double n3, double n4, double n5)
{
    // versão com cinco argumentos
    cout << n1 << " + " << n2 << " + " << n3 << " + " << n4
         << " + " << n5 << " = " << n1 + n2 + n3 + n4 + n5;
}

