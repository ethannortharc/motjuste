#include <stdexcept>

// Valve driver and garden steps, defined elsewhere.
bool driver_open(int valve);
void driver_close(int valve) noexcept;
struct Bed;
void soak(Bed& bed);
void checkPressure();  // throws std::runtime_error when the pipe bursts
void writeLog();

class OpenValve {
public:
    explicit OpenValve(int id) : id_{id} {
        if (!driver_open(id_))  // acquire: a constructed object means an open valve
            throw std::runtime_error{"valve did not open"};
    }

    ~OpenValve() { driver_close(id_); }  // release: tied to the end of the lifetime

    OpenValve(const OpenValve&) = delete;  // one owner, so it closes exactly once
    OpenValve& operator=(const OpenValve&) = delete;

private:
    int id_;
};

void waterFerns(Bed& ferns) {
    OpenValve tap{7};  // valve 7 opens here
    soak(ferns);
    checkPressure();
    writeLog();
}  // valve 7 closes here, after a normal return or during a throw
