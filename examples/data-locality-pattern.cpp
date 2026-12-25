#include <array>
#include <cstddef>
#include <string>

constexpr std::size_t kGeese = 8;
constexpr std::size_t kCacheLine = 64;

// Hot: the only fields the movement loop touches, 8 bytes per goose.
struct GooseMotion {
    float x;
    float vx;
};

// Cold: rarely read, so it lives elsewhere and never rides along.
struct GooseProfile {
    std::string name;
    std::string honkSound;
    int breadEaten = 0;
};

struct Flock {
    // Contiguous and aligned: all 8 geese share a single cache line.
    alignas(kCacheLine) std::array<GooseMotion, kGeese> motion{};
    std::array<GooseProfile, kGeese> profile{};
};

static_assert(sizeof(Flock::motion) == kCacheLine);

void moveGeese(Flock& flock, float dt) {
    // Front to back: the first read loads the line, the next seven hit it.
    for (GooseMotion& goose : flock.motion) {
        goose.x += goose.vx * dt;
    }
}
