import { Injectable } from '@angular/core';

export type Operation = 'add' | 'subtract' | 'multiply' | 'divide';

@Injectable({
  providedIn: 'root'
})
export class CalculatorService {

  /**
   * Performs the requested arithmetic operation on two numbers.
   * @throws Error when attempting to divide by zero.
   */
  calculate(a: number, b: number, operation: Operation): number {
    switch (operation) {
      case 'add':
        return this.add(a, b);
      case 'subtract':
        return this.subtract(a, b);
      case 'multiply':
        return this.multiply(a, b);
      case 'divide':
        return this.divide(a, b);
      default:
        throw new Error(`Unsupported operation: ${operation}`);
    }
  }

  add(a: number, b: number): number {
    return a + b;
  }

  subtract(a: number, b: number): number {
    return a - b;
  }

  multiply(a: number, b: number): number {
    return a * b;
  }

  divide(a: number, b: number): number {
    if (b === 0) {
      throw new Error('Division by zero is not allowed');
    }
    return a / b;
  }
}
