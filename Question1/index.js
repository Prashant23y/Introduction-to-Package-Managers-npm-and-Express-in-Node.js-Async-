const boxen = require("boxen");
const chalk = require("chalk");

const title = chalk.yellow.bold("Hurray!!!");
const message = chalk.whiteBright.bgMagenta(
  " I am using my first external module! "
);

// Classic box
const box1 = boxen(message, {
  title,
  titleAlignment: "center",
  padding: 1,
  margin: 1,
  borderStyle: "classic",
  borderColor: "yellow",
});

// SingleDouble box
const box2 = boxen(message, {
  title,
  titleAlignment: "center",
  padding: 1,
  margin: 1,
  borderStyle: "singleDouble",
  borderColor: "cyan",
});

// Round box
const box3 = boxen(message, {
  title,
  titleAlignment: "center",
  padding: 1,
  margin: 1,
  borderStyle: "round",
  borderColor: "magenta",
});

console.log(box1);
console.log(box2);
console.log(box3);
