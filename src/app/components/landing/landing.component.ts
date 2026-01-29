import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-landing',
  standalone: true,
  template: `
    <div class="container py-5">
      <div class="text-center mb-4">
        <h1 class="mb-3">Welcome to EMI Calculator</h1>
        <p class="lead text-muted">
          Calculate your monthly EMI payments easily and efficiently.
          Register or login to access the calculator.
        </p>
      </div>

      <div class="row g-4 mb-4">
        <div class="col-md-4">
          <div class="card h-100">
            <div class="card-body">
              <h5 class="card-title">Easy Registration</h5>
              <p class="card-text">Quick and simple registration process with secure password storage.</p>
            </div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="card h-100">
            <div class="card-body">
              <h5 class="card-title">Fast Calculations</h5>
              <p class="card-text">Get instant EMI calculations based on loan amount, interest rate, and tenure.</p>
            </div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="card h-100">
            <div class="card-body">
              <h5 class="card-title">Secure Login</h5>
              <p class="card-text">Your data is securely stored and protected during your session.</p>
            </div>
          </div>
        </div>
      </div>

      <div class="text-center">
        <button class="btn btn-primary me-2" (click)="goToRegister()">Register</button>
        <button class="btn btn-outline-secondary" (click)="goToLogin()">Login</button>
      </div>
    </div>
  `,
  styles: [`
    .landing-container {
      max-width: 900px;
      margin: 0 auto;
      padding: 60px 20px;
      text-align: center;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    h1 {
      font-size: 3em;
      margin-bottom: 20px;
      color: #333;
      font-weight: 700;
    }

    .intro-text {
      font-size: 1.2em;
      color: #666;
      margin-bottom: 50px;
      line-height: 1.6;
    }

    .features {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 30px;
      margin-bottom: 50px;
    }

    .feature {
      padding: 25px;
      background: #f5f5f5;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    .feature h3 {
      font-size: 1.3em;
      margin-bottom: 10px;
      color: #333;
    }

    .feature p {
      color: #666;
      line-height: 1.5;
    }

    .action-buttons {
      display: flex;
      gap: 20px;
      justify-content: center;
      flex-wrap: wrap;
    }

    .btn {
      padding: 12px 30px;
      font-size: 1.1em;
      border: none;
      border-radius: 5px;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.3s ease;
    }

    .btn-primary {
      background-color: #007bff;
      color: white;
    }

    .btn-primary:hover {
      background-color: #0056b3;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 123, 255, 0.4);
    }

    .btn-secondary {
      background-color: #6c757d;
      color: white;
    }

    .btn-secondary:hover {
      background-color: #545b62;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(108, 117, 125, 0.4);
    }
  `]
})
export class LandingComponent {
  constructor(private router: Router) {}

  goToRegister(): void {
    this.router.navigate(['/register']);
  }

  goToLogin(): void {
    this.router.navigate(['/login']);
  }
}
