const { askAI } = require('./ai');

async function main() {
  const response = await askAI("Say hello in one short sentence.");
  console.log(response);
}

main();