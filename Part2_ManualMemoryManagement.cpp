// C++: Manual Memory Management
#include <iostream>

void manualAllocation() {
    // 1. Allocate memory manually on the heap using 'new'
    int* ptr = new int(42); 
    std::cout << "C++: Allocated integer on heap with value: " << *ptr << std::endl;

    // 2. We must manually free this memory. 
    // If we forget the line below, it causes a "Memory Leak".
    delete ptr; 
    std::cout << "C++: Memory manually freed." << std::endl;
}

int main() {
    manualAllocation();
    return 0;
}