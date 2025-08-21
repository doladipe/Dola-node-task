const generator = require('generate-password');

function generatePassword() {
  const password = generator.generate({
    length: 16,
    numbers: true,
    symbols: true,
    uppercase: true,
    lowercase: true,
    strict: true,
  });
  console.log(password);
}

generatePassword();
