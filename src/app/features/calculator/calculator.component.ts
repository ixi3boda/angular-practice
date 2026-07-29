import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CalculatorService, Operation } from '../../core/services/calculator.service';

interface OperationOption {
  value: Operation;
  label: string;
  symbol: string;
}

@Component({
  selector: 'app-calculator',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './calculator.component.html',
  styleUrl: './calculator.component.css'
})
export class CalculatorComponent {
  firstValue: number | null = null;
  secondValue: number | null = null;
  selectedOperation: Operation = 'add';
  result: number | null = null;
  errorMessage: string | null = null;

  readonly operations: OperationOption[] = [
    { value: 'add', label: 'Addition', symbol: '+' },
    { value: 'subtract', label: 'Subtraction', symbol: '−' },
    { value: 'multiply', label: 'Multiplication', symbol: '×' },
    { value: 'divide', label: 'Division', symbol: '÷' }
  ];

  constructor(private readonly calculatorService: CalculatorService) {}

  calculate(): void {
    this.errorMessage = null;
    this.result = null;

    if (this.firstValue === null || this.secondValue === null) {
      this.errorMessage = 'Please enter both numbers.';
      return;
    }

    try {
      this.result = this.calculatorService.calculate(
        this.firstValue,
        this.secondValue,
        this.selectedOperation
      );
    } catch (error) {
      this.errorMessage = (error as Error).message;
    }
  }

  reset(): void {
    this.firstValue = null;
    this.secondValue = null;
    this.selectedOperation = 'add';
    this.result = null;
    this.errorMessage = null;
  }
}
