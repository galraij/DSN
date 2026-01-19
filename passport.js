
// const { a, b } = obj;
// const { a: a1, b: b1 } = obj;
// const { a: a1 = aDefault, b = bDefault } = obj;
// const { a, b, ...rest } = obj;
// const { a: a1, b: b1, ...rest } = obj;
// const { [key]: a } = obj;





var firstPiece = { id: 101, name: 'Ofri' };

var secondPiece = { country: 'Israel' };

const passport = { ...firstPiece, ...secondPiece };

console.log(passport)