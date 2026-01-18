// Rust: Ownership Model
fn main() {
    // 1. s1 "owns" the memory for "Hello"
    let s1 = String::from("Hello Rust"); 
    
    // 2. Ownership is MOVED to s2. s1 is now invalid.
    let s2 = s1; 
    
    // 3. Trying to use s1 here would cause a Compile Error
    // println!("s1 is: {}", s1); // This line would fail to compile
    
    println!("Rust: Ownership moved to s2. Value is: {}", s2);
    // 4. Memory is automatically freed when s2 goes out of scope here.
}