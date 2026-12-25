#include <cstddef>
#include <cstdint>
#include <fstream>
#include <iostream>
#include <iterator>
#include <stdexcept>
#include <vector>

struct Tortoise { int health = 35; int wisdom = 12; };

// The whole instruction set: a spell can do nothing else.
enum class Op : std::uint8_t { Push = 1, Add = 2, Wisdom = 3, Heal = 4 };

void cast(const std::vector<std::uint8_t>& spell, Tortoise& target) {
    std::vector<int> stack;
    auto pop = [&stack] {
        if (stack.empty()) throw std::runtime_error("stack underflow");
        int value = stack.back();
        stack.pop_back();
        return value;
    };
    for (std::size_t ip = 0; ip < spell.size(); ++ip) {
        switch (static_cast<Op>(spell[ip])) {  // each byte selects one behaviour
            case Op::Push:   stack.push_back(spell.at(++ip)); break;
            case Op::Add:    stack.push_back(pop() + pop()); break;
            case Op::Wisdom: stack.push_back(target.wisdom); break;
            case Op::Heal:   target.health += pop(); break;
            default: throw std::runtime_error("unknown instruction");
        }
    }
}

int main() {
    // Behaviour arrives as data: 01 1E 03 02 04. Edit the file, not the game.
    std::ifstream file("moss_mend.spell", std::ios::binary);
    std::vector<std::uint8_t> spell(std::istreambuf_iterator<char>(file), {});

    Tortoise tansy;
    cast(spell, tansy);
    std::cout << tansy.health << '\n';  // 35 + (30 + 12) = 77
}
