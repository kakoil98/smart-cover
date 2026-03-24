import { Injectable, signal, computed } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class QuoteStateService {
  firstName = signal('');
  lastName = signal('');
  phone = signal('');
  email = signal('');
  zipCode = signal('');
  dateOfBirth = signal('');
  state = signal('NJ');
  maritalStatus = signal('');
  coverages = signal<string[]>([]);
  contactMethod = signal<'phone' | 'email' | 'text'>('phone');
  bestTime = signal<'morning' | 'afternoon' | 'evening'>('afternoon');

  fullName = computed(() => `${this.firstName()} ${this.lastName()}`.trim());

  toggleCoverage(type: string): void {
    const current = this.coverages();
    if (current.includes(type)) {
      this.coverages.set(current.filter(c => c !== type));
    } else {
      this.coverages.set([...current, type]);
    }
  }

  hasCoverage(type: string): boolean {
    return this.coverages().includes(type);
  }

  reset(): void {
    this.firstName.set('');
    this.lastName.set('');
    this.phone.set('');
    this.email.set('');
    this.zipCode.set('');
    this.dateOfBirth.set('');
    this.state.set('NJ');
    this.maritalStatus.set('');
    this.coverages.set([]);
    this.contactMethod.set('phone');
    this.bestTime.set('afternoon');
  }
}
