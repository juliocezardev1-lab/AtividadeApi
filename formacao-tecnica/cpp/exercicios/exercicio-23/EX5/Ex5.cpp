#include <iostream>

using namespace std;


void exponecial();

main()
{
    exponencial();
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