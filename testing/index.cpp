#include <iostream>
#include <windows.h>

int main() {
    SetConsoleOutputCP(CP_UTF8); // Устанавливаем UTF-8 для консоли
    std::cout << "Привет, мир!" << std::endl;
    return 0;
}
