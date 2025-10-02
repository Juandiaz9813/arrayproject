let secretMessage = ['Learning', 'is', 'not', 'about', 'what', 'you', 'get', 'easily', 'the', 'first', 'time,', 'it', 'is', 'about', 'what', 'you', 'can', 'figure', 'out.', '-2015,', 'Chris', 'Pine,', 'Learn', 'JavaScript'];
console.log(secretMessage.length);
//Task 1
secretMessage.pop();

//Task 2
console.log(secretMessage.length);

//Task 3
secretMessage.push('to', 'Program');

//Task 4
secretMessage[7] = 'right';
console.log(secretMessage);

//Task 5
secretMessage.shift();

//Task 6
secretMessage.unshift('Programming');

//Task 7
secretMessage.splice(6, 5, 'know');
console.log(secretMessage);

//Task 8
console.log(secretMessage.join(' '));
