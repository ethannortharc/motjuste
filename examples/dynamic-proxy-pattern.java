import java.lang.reflect.*;
import java.time.LocalTime;
import java.util.Set;

interface Crane { void lift(int tons); }
interface Lamp  { void dim(int percent); }
interface Ferry { void depart(); }

record HarbourHandler(Object target, Set<String> permits) implements InvocationHandler {

    // Every method of every stand-in lands here
    @Override
    public Object invoke(Object standIn, Method method, Object[] args) throws Throwable {
        boolean allowed = permits.contains(method.getName());
        System.out.printf("%s %s allowed=%b%n", LocalTime.now(), method.getName(), allowed);
        if (!allowed) throw new SecurityException("no permit: " + method.getName());
        try {
            return method.invoke(target, args); // Only now is the real object called
        } catch (InvocationTargetException e) {
            throw e.getCause();
        }
    }

    static <T> T guard(Class<T> type, T target, Set<String> permits) {
        // The class implementing T is generated at this moment, for any interface
        return type.cast(Proxy.newProxyInstance(
            type.getClassLoader(), new Class<?>[] {type}, new HarbourHandler(target, permits)));
    }

    public static void main(String[] args) {
        var permits = Set.of("lift", "dim");
        Crane crane = guard(Crane.class, tons -> System.out.println("lifting " + tons + " t"), permits);
        Lamp lamp = guard(Lamp.class, percent -> System.out.println("lamp at " + percent + "%"), permits);
        Ferry ferry = guard(Ferry.class, () -> System.out.println("ferry leaves"), permits);

        crane.lift(40);
        lamp.dim(30);
        ferry.depart(); // SecurityException: the real ferry is never reached
    }
}
