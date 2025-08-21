const fs = require('fs');

fs.writeFile('welcome.txt', 'Hello Node', 'utf8', (error) => {
  if (error) throw error;
  console.log('welcome.txt created');
});
