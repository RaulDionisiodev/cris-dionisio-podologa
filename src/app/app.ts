import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SiteHeader } from './components/site-header/site-header';
import { HeroSection } from './components/hero-section/hero-section';
import { ServicesSection } from './components/services-section/services-section';
import { LocationSection } from './components/location-section/location-section';
import { SiteFooter } from './components/site-footer/site-footer';

@Component({
  selector: 'app-root',
  imports: [SiteHeader, HeroSection, ServicesSection, LocationSection, SiteFooter],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
})
export class App {}
