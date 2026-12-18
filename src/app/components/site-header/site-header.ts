import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SITE, whatsappLink } from '../../site.config';

@Component({
  selector: 'app-site-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './site-header.html',
  styleUrl: './site-header.css',
})
export class SiteHeader {
  protected readonly site = SITE;
  protected readonly whatsapp = whatsappLink();
}
