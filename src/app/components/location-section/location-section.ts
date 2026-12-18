import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { DomSanitizer } from '@angular/platform-browser';
import { Flourish } from '../flourish/flourish';
import { ADDRESS_LINE, MAPS_EMBED, MAPS_LINK, SITE, whatsappLink } from '../../site.config';

@Component({
  selector: 'app-location-section',
  imports: [NgOptimizedImage, Flourish],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './location-section.html',
  styleUrl: './location-section.css',
})
export class LocationSection {
  protected readonly site = SITE;
  protected readonly addressLine = ADDRESS_LINE;
  protected readonly maps = MAPS_LINK;
  protected readonly whatsapp = whatsappLink();
  // MAPS_EMBED is a constant built from our own config, so trusting it is safe.
  protected readonly mapEmbed = inject(DomSanitizer).bypassSecurityTrustResourceUrl(MAPS_EMBED);
}
