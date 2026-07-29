import { TestBed } from '@angular/core/testing';
import { CalculatorService } from './calculator.service';

describe('CalculatorService', () => {
  let service: CalculatorService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CalculatorService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should add two numbers', () => {
    expect(service.add(2, 3)).toBe(5);
  });

  it('should subtract two numbers', () => {
    expect(service.subtract(5, 3)).toBe(2);
  });

  it('should multiply two numbers', () => {
    expect(service.multiply(4, 3)).toBe(12);
  });

  it('should divide two numbers', () => {
    expect(service.divide(10, 2)).toBe(5);
  });

  it('should throw an error when dividing by zero', () => {
    expect(() => service.divide(10, 0)).toThrowError('Division by zero is not allowed');
  });

  it('should delegate to the correct operation via calculate()', () => {
    expect(service.calculate(2, 2, 'add')).toBe(4);
    expect(service.calculate(2, 2, 'subtract')).toBe(0);
    expect(service.calculate(2, 2, 'multiply')).toBe(4);
    expect(service.calculate(2, 2, 'divide')).toBe(1);
  });

  it('should throw for an unsupported operation', () => {
    expect(() => service.calculate(1, 1, 'modulo' as any)).toThrowError('Unsupported operation: modulo');
  });
});
