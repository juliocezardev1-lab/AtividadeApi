#include <iostream>

using namespace std;

main()
{
    int pin, pin2;
    int contador = 5;

    cout << "Digite a sua senha pela primeira vez:" << endl;
    cin >> pin;

    do
    {

        cout << "Digite sua senha (" << contador <<"chnces)" << endl;
        cin >> pin2;

        contador--;

    } while ((pin2 != pin) && (contador > 0));

    if(pin2 == pin){

        cout << "voce entrou" << endl;

    }
    else{

        cout << "Numero de tentativas totais exedidas" << endl;

    }
    
    
}