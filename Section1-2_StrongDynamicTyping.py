# Python: Strong Dynamic Typing
def add_values(a, b):
    try:
        # This will raise a TypeError because Python does not implicitly convert int to str
        return a + b
    except TypeError as e:
        return f"Error: {e}"

val1 = 10
val2 = "20"
result = add_values(val1, val2)
print("Python Result:", result)