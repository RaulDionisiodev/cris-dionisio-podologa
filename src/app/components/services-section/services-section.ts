import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { Flourish } from '../flourish/flourish';
import { whatsappLink } from '../../site.config';

interface Service {
  name: string;
  description: string;
  image: string;
  alt: string;
  link: string;
}

const SERVICES: Omit<Service, 'link'>[] = [
  {
    name: 'Podologia',
    description:
      'Tratamento de unhas encravadas, calosidades, rachaduras e cuidados preventivos para manter seus pés saudáveis.',
    image: '/images/servico-podologia.webp',
    alt: 'Podóloga com luvas tratando as unhas dos pés de uma cliente',
  },
  {
    name: 'Pé e Mão',
    description:
      'Manicure e pedicure com acabamento delicado, cutilagem cuidadosa e esmaltação impecável.',
    image: '/images/servico-pe-e-mao.webp',
    alt: 'Mãos com manicure francesinha ao lado de uma orquídea',
  },
  {
    name: 'Spa dos Pés',
    description:
      'Escalda-pés, esfoliação, hidratação profunda e massagem relaxante para renovar a pele e a energia.',
    image: '/images/servico-spa-dos-pes.webp',
    alt: 'Pés em bacia com água morna e pétalas de rosa em ambiente de spa',
  },
];

@Component({
  selector: 'app-services-section',
  imports: [NgOptimizedImage, Flourish],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './services-section.html',
  styleUrl: './services-section.css',
})
export class ServicesSection {
  protected readonly services: Service[] = SERVICES.map((service) => ({
    ...service,
    link: whatsappLink(`Olá, Cris! Gostaria de agendar: ${service.name}.`),
  }));
}
