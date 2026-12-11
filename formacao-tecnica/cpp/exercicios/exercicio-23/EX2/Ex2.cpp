#include <iostream>

using namespace std;

void subtracao();

main()
{
    subtracao();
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