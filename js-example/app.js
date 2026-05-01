const Calculator = require('./calculator');

class CalculationRunner {
  constructor() {
    this.calculator = new Calculator();
  }

  run() {
    const a = 10;
    const b = 5;

    console.log(`${a} + ${b} = ${this.calculator.add(a, b)}`);
    console.log(`${a} - ${b} = ${this.calculator.subtract(a, b)}`);
    console.log(`${a} * ${b} = ${this.calculator.multiply(a, b)}`);
    console.log(`${a} / ${b} = ${this.calculator.divide(a, b)}`);
  }
}

const runner = new CalculationRunner();
runner.run();
