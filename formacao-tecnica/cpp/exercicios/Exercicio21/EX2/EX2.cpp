#include <iostream>

using namespace std;

main()
{
    int num1 = 0;
    char escolha;

    for (int i = 1; ; i++)
    {

        cout << "Seu numero atual e " << num1 << endl << endl;

        cout << "Gostaria de adicionar " << i << "?" <<  endl;

        cout << "y/Y ' n/N ' QUalquer outro acaba" << endl;
        cin >> escolha;

        if ((escolha == 'Y') || (escolha == 'y'))
        {
            num1 += i;
        }
        else if ((escolha == 'N') || (escolha == 'n'))
        {
            continue;
        }
        else{
            break;
        }
    }
    


}