const fs = require('fs');

fs.readFile('hello.txt', 'utf8', (error, data) => {
  if (error) throw error;
  console.log(data);
});
