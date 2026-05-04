// --- Task 1: Create the Profile ---
// The order is: name, age, subscription status, location, hobbies array
const userProfile = [
    "Anna Smith", 
    28, 
    true, 
    "St. Louis", 
    ["Coding", "Reading"]
];

// --- Task 2: Access and Log Profile Details ---
// Log the user's name (index 0)
console.log("User Name:", userProfile[0]);

// Log the second hobby (index 1 of the nested array at index 4)
console.log("Second Hobby:", userProfile[4][1]);

// --- Task 3: Modify the Profile ---
// Update the age (index 1) to a new value
userProfile[1] = 29;

// Add a new hobby to the hobbies array (at index 4)
userProfile[4].push("Gaming");

// --- Task 4: Display the Updated Profile ---
console.log("Updated Profile:", userProfile);
