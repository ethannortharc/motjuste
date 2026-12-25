#include <iostream>

struct Shadow { double length; };

Shadow castShadow(int floors) {
    std::cout << "redraw shadow for " << floors << " floors\n";
    return {floors * 95.0};
}

class Tower {
public:
    explicit Tower(int floors) : floors_(floors), shadow_(castShadow(floors)) {}

    void addFloor()    { ++floors_; changed_ = true; }  // every change sets the flag
    void removeFloor() { --floors_; changed_ = true; }

    const Shadow& shadow() {
        if (changed_) {                     // costly work only when the flag is set
            shadow_ = castShadow(floors_);
            changed_ = false;               // the shadow matches the tower again
        }
        return shadow_;
    }

private:
    int floors_;
    Shadow shadow_;
    bool changed_ = false;
};

int main() {
    Tower pelmarHeights(3);
    for (int frame = 1; frame <= 8; ++frame) {
        std::cout << "frame " << frame << ": " << pelmarHeights.shadow().length << '\n';
        if (frame == 3) { pelmarHeights.addFloor(); pelmarHeights.addFloor(); }
        if (frame == 7) { pelmarHeights.removeFloor(); pelmarHeights.removeFloor(); }
    }
}
