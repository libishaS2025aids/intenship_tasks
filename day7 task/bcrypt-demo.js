import bcrypt from "bcrypt";

// Original password
const password = "Hello@123";

// Async function
async function passwordDemo() {

    // 1. Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    console.log("Original password:", password);
    console.log("Hashed password:", hashedPassword);

    // 2. Compare the correct password
    const isMatch = await bcrypt.compare(
        password,
        hashedPassword
    );

    console.log("Matched password:", isMatch);

    // 3. Compare the wrong password
    const isWrongMatch = await bcrypt.compare(
        "Wrong@123",
        hashedPassword
    );

    console.log("Wrong password:", isWrongMatch);
}

// Call the function
passwordDemo();