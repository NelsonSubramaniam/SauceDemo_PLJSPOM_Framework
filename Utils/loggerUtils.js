import fs from 'fs';

export function logger(message) {
  fs.mkdirSync('logs', { recursive: true });

  const time = new Date().toLocaleString();
  const msg = `${time} - ${message}`;

  console.log(msg);

  fs.appendFileSync('logs/execution.log', msg + '\n');
}

//mkdirSync- create new directory
//recursive- to avoid conflict during folder creation- if folder/file already exists- uploads latest content in the existing file

//fs- filesystem
//appendFileSync- to create a file and store the message