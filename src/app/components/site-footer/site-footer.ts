import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ADDRESS_LINE, SITE, whatsappLink } from '../../site.config';

@Component({
  selector: 'app-site-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './site-footer.html',
  styleUrl: './site-footer.css',
})
export class SiteFooter {
  protected readonly site = SITE;
  protected readonly addressLine = ADDRESS_LINE;
  protected readonly whatsapp = whatsappLink();
  protected readonly year = new Date().getFullYear();
}
