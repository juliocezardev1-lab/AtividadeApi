#include <iostream>

using namespace std;

main()
{
    int num;
    int num2 = 0;
    int temp;

    cout << "Digite o seu numero" << endl;
    cin >> num;

    for ( int i = 1; i <= num; i++ )
    {
        if (i % 2 == 1)
        continue;

        temp = num2;
        num2 += i;
        cout << temp << " + " << i << " = " << num2 << endl;
    }
}