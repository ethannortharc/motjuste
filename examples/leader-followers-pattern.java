class TernBayGateway {
    private final ReentrantLock watch = new ReentrantLock(true);
    private final Selector buoys = Selector.open();

    TernBayGateway(int... buoyPorts) throws IOException {
        for (int port : buoyPorts)
            DatagramChannel.open().bind(new InetSocketAddress(port))
                .configureBlocking(false).register(buoys, SelectionKey.OP_READ);
    }

    void serve() {
        while (true) {
            ByteBuffer reading;
            watch.lock();                   // followers sleep here, in line
            try {
                reading = nextReading();    // only the leader waits on the buoys
            } catch (IOException e) {
                throw new UncheckedIOException(e);
            } finally {
                watch.unlock();             // promote the next follower to leader
            }
            handle(reading);                // the former leader does the work itself
        }
    }

    private ByteBuffer nextReading() throws IOException {
        while (true) {
            var ready = buoys.selectedKeys().iterator();
            if (!ready.hasNext()) { buoys.select(); continue; }
            var buoy = (DatagramChannel) ready.next().channel();
            ready.remove();
            var reading = ByteBuffer.allocate(512);
            if (buoy.receive(reading) != null) return reading.flip();
        }
    }

    private void handle(ByteBuffer reading) {
        System.out.println(Thread.currentThread().getName() + " " + UTF_8.decode(reading));
    }

    public static void main(String[] args) throws IOException {
        var gateway = new TernBayGateway(7001, 7002, 7003);
        for (int i = 1; i <= 6; i++) new Thread(gateway::serve, "T" + i).start();
    }
}
