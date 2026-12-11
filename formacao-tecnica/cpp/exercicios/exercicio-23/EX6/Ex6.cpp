#include <iostream>

using namespace std;

void adicao();
void subtracao();
void multiplication();
void division();
void exponencial();

void escolherOperacao(char);

main()
{
    while (true)
    {
        char choice;
        cout << "What mathematical operation you want to use ?" << endl;
        cout << "Type: '+' - addition, '-' - subtraction, '*' - multiplication, '/' - division, '^' - exponentiation: ";
        cin >> choice;

        escolherOperacao(choice);
    }
}
void adicao(){
    int num, num2;

    cout << "Digite o primeiro numero" << endl;
    cin >> num;

    cout << "Digite o segundo numero" << endl;
    cin >> num2;

    int soma;
    soma = num + num2;

    cout << "A soma do " << num << " Com o " << num2 << " e igual a: " << soma << endl;
}

void subtracao(){
    int num, num2;

    cout << "Digite o primeiro numero" << endl;
    cin >> num;

    cout << "Digite o segundo numero" << endl;
    cin >> num2;

    int soma;
    soma = num - num2;

    cout << "A subtracao do " << num << " Com o " << num2 << " e igual a: " << soma << endl;
}

void multiplication()
{
    int a, b;

    cout << "Digite o primeiro numero: " << endl;
    cin >> a;

    cout << "Digite o segundo numero: " << endl;
    cin >> b;

    int multiplicacao;

    multiplicacao = a * b;

}

void division()
{
    int a, b;

    cout << "Digite o primeiro numero";
    cin >> a;

    cout << "Digite o segundo numero";
    cin >> b;

    int divisao;

    divisao = a / b;
}

void exponencial()
{
    int a, b, resultado = 1;

    cout << "Digite o primeiro numero: " << endl;
    cin >> a;

    cout << "Digite o segundo numero: " << endl;
    cin >> b;

    for (int i = 0; i < b; i++)
    {
        resultado *= a;
    }

    cout << "Resultado: " << resultado << endl;
}

void escolherOperacao(char choice)
{
    switch(choice)
    {
        case '+':
            adicao();
            break;
        case '-':
            subtracao();
            break;
        case '*':
            multiplication();
            break;
        case '/':
            division();
            break;
        case '^':
            exponencial();
            break;
    }

}