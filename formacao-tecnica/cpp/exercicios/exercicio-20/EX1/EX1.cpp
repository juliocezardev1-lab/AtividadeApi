#include <iostream>

using namespace std;

main()
{
    char cordenadas[3][3];
    char valor = '1';

    for ( int i = 0; i < 3; i++)
    {
        cout << endl << endl;
        for ( int j= 0; j < 3; j++)
        {
            cordenadas[i][j] = valor;
            valor++;

            cout.width(5);
            cout << cordenadas[i][j] << " ";
        }
        cout << endl << endl;
    }



}