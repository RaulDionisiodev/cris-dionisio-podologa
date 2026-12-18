import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-flourish',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true', '[class.center]': 'align() === "center"' },
  template: `
    <span class="line"></span>
    <svg viewBox="0 0 24 24" class="heart" fill="none" stroke="currentColor" stroke-width="1.6">
      <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
    </svg>
    <span class="line"></span>
  `,
  styles: `
    :host {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: var(--color-gold);
      max-width: 16rem;
    }
    :host(.center) {
      margin-inline: auto;
    }
    .line {
      flex: 1;
      height: 1px;
      background: linear-gradient(90deg, transparent, currentColor);
    }
    .line:last-child {
      background: linear-gradient(90deg, currentColor, transparent);
    }
    .heart {
      width: 1.25rem;
      height: 1.25rem;
    }
  `,
})
export class Flourish {
  readonly align = input<'start' | 'center'>('start');
}
