// 1. Require the external 'generate-password' package
const generator = require('generate-password');

/**
 * Generates a complex, random password.
 */
function generateRandomPassword() {
  // 2. Configure and generate the password
  const password = generator.generate({
    length: 12,           // Set the length to 12 characters
    numbers: true,        // Include numbers
    symbols: true,        // Include symbols
    uppercase: true,      // Include uppercase letters
    excludeSimilarCharacters: true // Avoid characters like 'l', '1', 'O', '0'
  });

  // 3. Log the generated password to the console
  console.log("Generated Password:", password);
}

// Execute the function
generateRandomPassword();
