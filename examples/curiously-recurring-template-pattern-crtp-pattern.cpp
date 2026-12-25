#include <iostream>

template <typename T>
struct Beacon {
    void run() {
        // The base casts itself to the derived type; no virtual call.
        static_cast<T*>(this)->flash();
        std::cout << "dark\n";
    }

private:
    Beacon() = default;
    friend T;  // Only T itself may derive from Beacon<T>.
};

// Skerry passes its own name to its base.
struct Skerry : Beacon<Skerry> {
    void flash() { std::cout << "short, short, "; }
};

struct Holm : Beacon<Holm> {
    void flash() { std::cout << "long, "; }
};

int main() {
    Skerry skerry;
    Holm holm;
    skerry.run();  // Bound to Skerry::flash at compile time.
    holm.run();    // Bound to Holm::flash at compile time.
}
