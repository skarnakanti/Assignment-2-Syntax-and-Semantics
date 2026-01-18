// C++: Static Typing
#include <iostream>
#include <string>
using namespace std;

int main() {
    int val1 = 10;
    string val2 = "20";

    // Uncommenting the line below causes a Compile Error (invalid operands)
    // cout << val1 + val2 << endl; 

    cout << "C++ Result: Compilation Failed (Type mismatch)" << endl;
    return 0;
}