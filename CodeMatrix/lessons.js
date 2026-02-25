// Lesson content data
const lessons = {
    input: {
        title: "Lesson 1: How to Input Data in Python",
        content: `
            <h3>Getting User Input</h3>
            <p>In Python, we use the <code>input()</code> function to get data from the user.</p>
            
            <h4>Syntax:</h4>
            <pre>variable_name = input("Enter your message: ")</pre>
            
            <h4>Example:</h4>
            <pre>name = input("What is your name? ")
print("Hello, " + name + "!")</pre>
            
            <h4>Converting Input Types:</h4>
            <p>By default, <code>input()</code> returns a string. To get numbers, you need to convert:</p>
            <pre>age = int(input("Enter your age: "))
height = float(input("Enter your height: "))</pre>
            
            <h4>Key Points:</h4>
            <ul>
                <li><code>input()</code> always returns a string</li>
                <li>Use <code>int()</code> to convert to integer</li>
                <li>Use <code>float()</code> to convert to decimal number</li>
                <li>The text in quotes is the prompt shown to the user</li>
            </ul>
        `
    },
    
    operators: {
        title: "Lesson 2: Basic Numeric Operators",
        content: `
            <h3>Arithmetic Operators in Python</h3>
            <p>Python supports various mathematical operations:</p>
            
            <h4>Basic Operators:</h4>
            <pre>+ (Addition)        5 + 3 = 8
- (Subtraction)     5 - 3 = 2
* (Multiplication)  5 * 3 = 15
/ (Division)        5 / 2 = 2.5
// (Floor Division) 5 // 2 = 2
% (Modulus)         5 % 2 = 1
** (Exponent)       5 ** 2 = 25</pre>
            
            <h4>Example Program:</h4>
            <pre>num1 = 10
num2 = 3

print("Addition:", num1 + num2)
print("Subtraction:", num1 - num2)
print("Multiplication:", num1 * num2)
print("Division:", num1 / num2)</pre>
            
            <h4>Order of Operations:</h4>
            <p>Python follows PEMDAS (Parentheses, Exponents, Multiplication/Division, Addition/Subtraction)</p>
            <pre>result = (5 + 3) * 2  # Result: 16
result = 5 + 3 * 2    # Result: 11</pre>
            
            <h4>Key Points:</h4>
            <ul>
                <li>Use parentheses to control order of operations</li>
                <li><code>/</code> gives decimal result, <code>//</code> gives whole number</li>
                <li><code>%</code> gives the remainder after division</li>
                <li><code>**</code> is for powers (e.g., 2**3 = 8)</li>
            </ul>
        `
    },
    
    conditions: {
        title: "Lesson 3: Conditions (if/else)",
        content: `
            <h3>Conditional Statements</h3>
            <p>Conditions allow your program to make decisions based on different situations.</p>
            
            <h4>Basic if Statement:</h4>
            <pre>age = 18

if age >= 18:
    print("You are an adult")
    print("You can vote")</pre>
            
            <h4>if-else Statement:</h4>
            <pre>temperature = 25

if temperature > 30:
    print("It's hot outside")
else:
    print("It's comfortable outside")</pre>
            
            <h4>if-elif-else Statement:</h4>
            <pre>grade = 85

if grade >= 90:
    print("A - Excellent!")
elif grade >= 80:
    print("B - Great job!")
elif grade >= 70:
    print("C - Good work!")
else:
    print("Keep trying!")</pre>
            
            <h4>Comparison Operators:</h4>
            <pre>== (equal to)           5 == 5
!= (not equal)          5 != 3
>  (greater than)       5 > 3
<  (less than)          3 < 5
>= (greater or equal)   5 >= 5
<= (less or equal)      3 <= 5</pre>
            
            <h4>Key Points:</h4>
            <ul>
                <li>Indentation is crucial in Python (use 4 spaces)</li>
                <li><code>elif</code> is short for "else if"</li>
                <li>You can have multiple <code>elif</code> statements</li>
                <li>Only one block of code will execute</li>
            </ul>
        `
    },
    
    loops: {
        title: "Lesson 4: Loops (for/while)",
        content: `
            <h3>Loop Structures in Python</h3>
            <p>Loops allow you to repeat code multiple times.</p>
            
            <h4>For Loop:</h4>
            <p>Use when you know how many times to repeat:</p>
            <pre>for i in range(5):
    print("Iteration:", i)

# Output: 0, 1, 2, 3, 4</pre>
            
            <h4>For Loop with Lists:</h4>
            <pre>fruits = ["apple", "banana", "orange"]

for fruit in fruits:
    print("I like", fruit)</pre>
            
            <h4>While Loop:</h4>
            <p>Use when you don't know how many iterations you need:</p>
            <pre>count = 0

while count < 5:
    print("Count is:", count)
    count = count + 1</pre>
            
            <h4>range() Function:</h4>
            <pre>range(5)          # 0, 1, 2, 3, 4
range(1, 6)       # 1, 2, 3, 4, 5
range(0, 10, 2)   # 0, 2, 4, 6, 8</pre>
            
            <h4>Loop Control:</h4>
            <pre>for i in range(10):
    if i == 5:
        break      # Exit loop completely
    if i == 3:
        continue   # Skip this iteration
    print(i)</pre>
            
            <h4>Key Points:</h4>
            <ul>
                <li><code>for</code> loops are great for known iterations</li>
                <li><code>while</code> loops continue until condition is false</li>
                <li><code>break</code> exits the loop immediately</li>
                <li><code>continue</code> skips to next iteration</li>
                <li>Be careful with while loops to avoid infinite loops!</li>
            </ul>
        `
    },
    
    output: {
        title: "Lesson 5: How to Display Output",
        content: `
            <h3>Displaying Output in Python</h3>
            <p>The <code>print()</code> function displays information to the user.</p>
            
            <h4>Basic Print:</h4>
            <pre>print("Hello, World!")
print(42)
print(3.14)</pre>
            
            <h4>Printing Multiple Items:</h4>
            <pre>name = "Alice"
age = 25

print("Name:", name, "Age:", age)
# Output: Name: Alice Age: 25</pre>
            
            <h4>String Formatting with f-strings:</h4>
            <pre>name = "Bob"
score = 95

print(f"Student {name} scored {score} points")
# Output: Student Bob scored 95 points</pre>
            
            <h4>Formatting Numbers:</h4>
            <pre>price = 19.99
quantity = 3

print(f"Total: ${price * quantity:.2f}")
# Output: Total: $59.97</pre>
            
            <h4>Print with Separators:</h4>
            <pre>print("apple", "banana", "cherry", sep=", ")
# Output: apple, banana, cherry

print("Line 1", end=" ")
print("Line 2")
# Output: Line 1 Line 2</pre>
            
            <h4>Special Characters:</h4>
            <pre>print("Hello\\nWorld")  # New line
print("Tab\\there")      # Tab space
print("Quote: \\"text\\"") # Quotation marks</pre>
            
            <h4>Key Points:</h4>
            <ul>
                <li><code>print()</code> automatically adds a new line at the end</li>
                <li>Use f-strings for easy variable insertion</li>
                <li><code>sep</code> changes the separator between items</li>
                <li><code>end</code> changes what's printed at the end</li>
                <li><code>:.2f</code> formats numbers to 2 decimal places</li>
            </ul>
        `
    }
};

// Show selected lesson
function showLesson(lessonId) {
    const lessonContent = document.getElementById('lesson-content');
    const lessonText = document.getElementById('lesson-text');
    const lessonContainer = document.querySelector('.lesson-container');
    const lessonIntro = document.querySelector('.lessons-intro');
    
    // Get lesson data
    const lesson = lessons[lessonId];
    
    // Update content
    lessonText.innerHTML = `
        <h2>${lesson.title}</h2>
        ${lesson.content}
    `;
    
    // Hide lesson selection, show content
    lessonContainer.style.display = 'none';
    lessonIntro.style.display = 'none';
    lessonContent.style.display = 'block';
    
    // Scroll to top
    window.scrollTo(0, 0);
}

// Close lesson and return to selection
function closeLesson() {
    const lessonContent = document.getElementById('lesson-content');
    const lessonContainer = document.querySelector('.lesson-container');
    const lessonIntro = document.querySelector('.lessons-intro');
    
    lessonContent.style.display = 'none';
    lessonContainer.style.display = 'grid';
    lessonIntro.style.display = 'block';
    
    // Scroll to top
    window.scrollTo(0, 0);
}