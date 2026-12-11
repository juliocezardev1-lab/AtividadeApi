#include <iostream>

using namespace std;

void adicao();

main()
{
    adicao();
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