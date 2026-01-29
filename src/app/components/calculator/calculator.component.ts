import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-calculator',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="bg-light min-vh-100">
      <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
        <div class="container">
          <a class="navbar-brand">EMI Calculator</a>
          <div class="ms-auto d-flex align-items-center gap-3">
            <span *ngIf="currentUser" class="text-white">Welcome, {{ currentUser.name }}</span>
            <button class="btn btn-outline-light btn-sm" (click)="logout()">Logout</button>
          </div>
        </div>
      </nav>

      <div class="container">
        <div class="card mx-auto my-4" style="max-width: 600px;">
          <div class="card-body">
            <h2 class="card-title text-center mb-4">Calculate Your EMI</h2>
            <form (ngSubmit)="calculateEMI()">
              <div class="mb-3">
                <label for="loanAmount" class="form-label">Loan Amount (₹)</label>
                <input
                  type="number"
                  id="loanAmount"
                  class="form-control"
                  [(ngModel)]="formData.loanAmount"
                  name="loanAmount"
                  required
                  min="1"
                  placeholder="Enter loan amount"
                />
              </div>

              <div class="mb-3">
                <label for="interestRate" class="form-label">Annual Interest Rate (%)</label>
                <input
                  type="number"
                  id="interestRate"
                  class="form-control"
                  [(ngModel)]="formData.interestRate"
                  name="interestRate"
                  required
                  min="0"
                  step="0.01"
                  placeholder="Enter interest rate"
                />
              </div>

              <div class="mb-3">
                <label for="tenure" class="form-label">Tenure (Months)</label>
                <input
                  type="number"
                  id="tenure"
                  class="form-control"
                  [(ngModel)]="formData.tenure"
                  name="tenure"
                  required
                  min="1"
                  placeholder="Enter tenure in months"
                />
              </div>

              <button type="submit" class="btn btn-primary w-100">Calculate EMI</button>
            </form>

            <div *ngIf="emiResult !== null" class="mt-4">
              <h3 class="h5">Monthly EMI</h3>
              <div class="display-6 text-primary fw-bold">₹ {{ emiResult | number: '1.2-2' }}</div>

              <div class="mt-3 card p-3">
                <div class="row mb-2">
                  <div class="col-6 text-muted">Loan Amount:</div>
                  <div class="col-6 text-end">₹ {{ formData.loanAmount | number: '1.2-2' }}</div>
                </div>
                <div class="row mb-2">
                  <div class="col-6 text-muted">Interest Rate:</div>
                  <div class="col-6 text-end">{{ formData.interestRate }}%</div>
                </div>
                <div class="row mb-2">
                  <div class="col-6 text-muted">Tenure:</div>
                  <div class="col-6 text-end">{{ formData.tenure }} months</div>
                </div>
                <div class="row mb-2">
                  <div class="col-6 text-muted">Total Amount to Pay:</div>
                  <div class="col-6 text-end">₹ {{ (emiResult! * formData.tenure!) | number: '1.2-2' }}</div>
                </div>
                <div class="row">
                  <div class="col-6 text-muted">Total Interest:</div>
                  <div class="col-6 text-end">₹ {{ (emiResult! * formData.tenure! - formData.loanAmount!) | number: '1.2-2' }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .calculator-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }

    .navbar {
      background: rgba(0, 0, 0, 0.8);
      color: white;
      padding: 15px 0;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
    }

    .navbar-content {
      max-width: 800px;
      margin: 0 auto;
      padding: 0 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .navbar h1 {
      margin: 0;
      font-size: 1.8em;
    }

    .user-info {
      display: flex;
      align-items: center;
      gap: 20px;
    }

    .btn-logout {
      padding: 8px 20px;
      background-color: #ff6b6b;
      color: white;
      border: none;
      border-radius: 5px;
      cursor: pointer;
      font-weight: 600;
      transition: background-color 0.3s;
    }

    .btn-logout:hover {
      background-color: #ff5252;
    }

    .calculator-card {
      max-width: 600px;
      margin: 40px auto;
      background: white;
      padding: 40px;
      border-radius: 10px;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
    }

    h2 {
      text-align: center;
      color: #333;
      margin-bottom: 30px;
      font-size: 1.8em;
    }

    h3 {
      color: #333;
      font-size: 1.3em;
      margin-top: 30px;
      margin-bottom: 15px;
    }

    .form-group {
      margin-bottom: 20px;
    }

    label {
      display: block;
      margin-bottom: 8px;
      color: #333;
      font-weight: 600;
    }

    input {
      width: 100%;
      padding: 12px;
      border: 1px solid #ddd;
      border-radius: 5px;
      font-size: 1em;
      transition: border-color 0.3s;
      box-sizing: border-box;
    }

    input:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 5px rgba(102, 126, 234, 0.3);
    }

    .btn-calculate {
      width: 100%;
      padding: 12px;
      background-color: #667eea;
      color: white;
      border: none;
      border-radius: 5px;
      font-size: 1.1em;
      font-weight: 600;
      cursor: pointer;
      transition: background-color 0.3s;
      margin-top: 20px;
    }

    .btn-calculate:hover {
      background-color: #5568d3;
    }

    .result-section {
      background-color: #f5f5f5;
      padding: 25px;
      border-radius: 8px;
      margin-top: 30px;
      border-left: 4px solid #667eea;
    }

    .result-amount {
      font-size: 2.5em;
      color: #667eea;
      font-weight: bold;
      text-align: center;
      margin-bottom: 25px;
    }

    .calculation-details {
      background: white;
      padding: 20px;
      border-radius: 5px;
    }

    .detail-row {
      display: flex;
      justify-content: space-between;
      padding: 12px 0;
      border-bottom: 1px solid #eee;
    }

    .detail-row:last-child {
      border-bottom: none;
    }

    .detail-row .label {
      font-weight: 600;
      color: #666;
    }

    .detail-row .value {
      color: #333;
      font-weight: 600;
    }
  `]
})
export class CalculatorComponent {
  formData = {
    loanAmount: null as number | null,
    interestRate: null as number | null,
    tenure: null as number | null
  };
  emiResult: number | null = null;
  currentUser: any = null;

  constructor(private authService: AuthService, private router: Router) {
    this.currentUser = this.authService.getCurrentUser();
  }

  calculateEMI(): void {
    if (this.formData.loanAmount === null || this.formData.interestRate === null || this.formData.tenure === null) {
      alert('Please fill in all fields');
      return;
    }

    if (this.formData.loanAmount <= 0 || this.formData.tenure <= 0 || this.formData.interestRate < 0) {
      alert('Please enter valid values');
      return;
    }

    // EMI Formula: EMI = (P × R × (1 + R)^N) / ((1 + R)^N - 1)
    // Where:
    // P = Principal Loan Amount
    // R = Monthly Interest Rate (Annual Rate / 12 / 100)
    // N = Number of Months (Tenure)

    const principal = this.formData.loanAmount;
    const monthlyRate = this.formData.interestRate / 12 / 100;
    const numberOfPayments = this.formData.tenure;

    if (monthlyRate === 0) {
      // If interest rate is 0, EMI is simply principal / number of payments
      this.emiResult = principal / numberOfPayments;
    } else {
      const numerator = principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments);
      const denominator = Math.pow(1 + monthlyRate, numberOfPayments) - 1;
      this.emiResult = numerator / denominator;
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}
