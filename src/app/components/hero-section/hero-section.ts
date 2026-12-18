import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { Flourish } from '../flourish/flourish';
import { whatsappLink } from '../../site.config';

@Component({
  selector: 'app-hero-section',
  imports: [NgOptimizedImage, Flourish],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero-section.html',
  styleUrl: './hero-section.css',
})
export class HeroSection {
  protected readonly whatsapp = whatsappLink();
  protected readonly benefits = ['Pés saudáveis', 'Mais conforto', 'Autoestima lá em cima!'];
}
