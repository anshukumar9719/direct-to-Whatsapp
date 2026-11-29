import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  countryCode = '+91';
  phoneNumber = '';
  message = '';

  whatsappLink = '';
  errorMessage = '';
  successMessage = '';

  isLoading = false;

  readonly countryCodes = [
    { name: 'India', code: '+91' },
    { name: 'United States', code: '+1' },
    { name: 'United Kingdom', code: '+44' },
    { name: 'Canada', code: '+1' },
    { name: 'Australia', code: '+61' },
    { name: 'United Arab Emirates', code: '+971' },
    { name: 'Saudi Arabia', code: '+966' },
    { name: 'Pakistan', code: '+92' },
    { name: 'Bangladesh', code: '+880' },
    { name: 'Nepal', code: '+977' },
    { name: 'Sri Lanka', code: '+94' },
    { name: 'Singapore', code: '+65' },
    { name: 'Germany', code: '+49' },
    { name: 'France', code: '+33' },
    { name: 'Japan', code: '+81' },
    { name: 'Brazil', code: '+55' },
    { name: 'South Africa', code: '+27' }
  ];

  get digitsOnly(): string {
    return this.phoneNumber.replace(/\D/g, '');
  }

  get fullPhoneNumber(): string {
    return this.countryCode.replace('+', '') + this.digitsOnly;
  }

  get canGenerateLink(): boolean {
    return (
      this.digitsOnly.length >= 6 &&
      this.digitsOnly.length <= 14 &&
      this.fullPhoneNumber.length <= 15
    );
  }

  generateLink(): void {
    this.errorMessage = '';
    this.successMessage = '';
    this.whatsappLink = '';

    if (!this.phoneNumber.trim()) {
      this.errorMessage = 'Please enter a phone number.';
      return;
    }

    if (!this.canGenerateLink) {
      this.errorMessage =
        'Please enter a valid phone number with the selected country code.';
      return;
    }

    const encodedMessage = this.message.trim()
      ? '?text=' + encodeURIComponent(this.message.trim())
      : '';

    this.whatsappLink =
      `https://wa.me/${this.fullPhoneNumber}${encodedMessage}`;

    this.successMessage = 'Your WhatsApp link is ready!';
  }

  openWhatsApp(): void {
    this.errorMessage = '';

    if (!this.whatsappLink) {
      this.generateLink();
    }

    if (!this.whatsappLink) {
      return;
    }

    window.open(
      this.whatsappLink,
      '_blank',
      'noopener,noreferrer'
    );
  }

  async copyLink(): Promise<void> {
    this.errorMessage = '';
    this.successMessage = '';

    if (!this.whatsappLink) {
      this.generateLink();
    }

    if (!this.whatsappLink) {
      return;
    }

    try {
      await navigator.clipboard.writeText(this.whatsappLink);
      this.successMessage = 'WhatsApp link copied successfully!';
    } catch {
      this.errorMessage =
        'Could not copy automatically. Please copy the link from the box.';
    }
  }

  resetForm(): void {
    this.countryCode = '+91';
    this.phoneNumber = '';
    this.message = '';
    this.whatsappLink = '';
    this.errorMessage = '';
    this.successMessage = '';
  }
}