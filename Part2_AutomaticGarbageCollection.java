// Java: Automatic Garbage Collection
public class Main {
    public static void main(String[] args) {
        // 1. Allocate object on heap
        String data = new String("Java manages this memory");
        System.out.println("Java: Created object -> " + data);
        
        // 2. Dereference the object (make it unreachable)
        data = null; 
        
        // 3. Request Garbage Collection (GC)
        // We cannot force it, but we can request the JVM to run it.
        System.gc(); 
        System.out.println("Java: Object set to null. Garbage Collector will free it eventually.");
    }
}