import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { CalculatorComponent } from './calculator.component';

describe('CalculatorComponent', () => {
  let component: CalculatorComponent;
  let fixture: ComponentFixture<CalculatorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalculatorComponent, FormsModule]
    }).compileComponents();

    fixture = TestBed.createComponent(CalculatorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show an error when inputs are missing', () => {
    component.firstValue = null;
    component.secondValue = 5;
    component.calculate();
    expect(component.errorMessage).toBe('Please enter both numbers.');
    expect(component.result).toBeNull();
  });

  it('should calculate addition correctly', () => {
    component.firstValue = 4;
    component.secondValue = 6;
    component.selectedOperation = 'add';
    component.calculate();
    expect(component.result).toBe(10);
    expect(component.errorMessage).toBeNull();
  });

  it('should surface a division-by-zero error', () => {
    component.firstValue = 4;
    component.secondValue = 0;
    component.selectedOperation = 'divide';
    component.calculate();
    expect(component.result).toBeNull();
    expect(component.errorMessage).toBe('Division by zero is not allowed');
  });

  it('should reset all fields', () => {
    component.firstValue = 4;
    component.secondValue = 6;
    component.result = 10;
    component.reset();
    expect(component.firstValue).toBeNull();
    expect(component.secondValue).toBeNull();
    expect(component.result).toBeNull();
    expect(component.errorMessage).toBeNull();
  });
});
