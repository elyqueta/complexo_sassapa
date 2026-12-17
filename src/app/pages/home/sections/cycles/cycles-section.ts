import { NgClass } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Ciclo } from '../../../../core/models/ciclo';
import { RevealDirective } from '../../../../shared/directives/reveal/reveal.directive';
import { RevealGroupDirective } from '../../../../shared/directives/reveal/reveal-group.directive';
import { Container } from '../../../../shared/ui/container/container';
import { IconName } from '../../../../shared/ui/icon/icon.constants';
import { Icon } from '../../../../shared/ui/icon/icon';
import { MediaImage } from '../../../../shared/ui/media-image/media-image';
import { VerticalLabel } from '../../../../shared/ui/vertical-label/vertical-label';
import { ORDEM_CICLOS } from '../../../../shared/ui/page-hero/page-hero.constants';

interface CartaoCiclo {
  ciclo: Ciclo;
  titulo: string;
  classes: string;
  icone: IconName;
}

@Component({
  selector: 'app-cycles-section',
  standalone: true,
  imports: [
    NgClass,
    RouterLink,
    Container,
    Icon,
    MediaImage,
    VerticalLabel,
    RevealDirective,
    RevealGroupDirective,
  ],
  templateUrl: './cycles-section.html',
})
export class CyclesSection {
  readonly ciclos = input<Ciclo[]>([]);

  protected readonly cartoes = computed<CartaoCiclo[]>(() =>
    ORDEM_CICLOS.map((slug) => this.ciclos().find((ciclo) => ciclo.slug === slug))
      .filter((ciclo): ciclo is Ciclo => ciclo !== undefined)
      .map((ciclo) => ({
        ciclo,
        titulo:
          ciclo.slug === 'segundo-ciclo' ? '2.º Ciclo (Ensino Médio)' : ciclo.nome,
        classes:
          ciclo.slug === 'iniciacao' ? 'Pré-escolar' : this.intervaloClasses(ciclo.classes),
        icone: this.iconeDoCiclo(ciclo.slug),
      })),
  );

  protected readonly formacoes = computed(() =>
    [...new Set(this.ciclos().flatMap((ciclo) => ciclo.formacoes))].slice(0, 2),
  );

  protected readonly temPlanoFerias = computed(() =>
    this.ciclos().some((ciclo) => ciclo.planoFerias),
  );

  protected readonly alturasCartoes = [
    'xl:min-h-[25rem]',
    'xl:min-h-[29rem]',
    'xl:min-h-[33rem]',
    'xl:min-h-[37rem]',
  ];

  protected readonly imagemFormacoes = computed(
    () => this.ciclos().find((ciclo) => ciclo.slug === 'iniciacao')?.imagem ?? '',
  );

  protected readonly imagemPlanoFerias = computed(
    () => this.ciclos().find((ciclo) => ciclo.slug === 'ensino-primario')?.imagem ?? '',
  );

  private iconeDoCiclo(slug: string): IconName {
    switch (slug) {
      case 'iniciacao':
        return 'network';
      case 'ensino-primario':
        return 'book-open';
      case 'primeiro-ciclo':
        return 'flask';
      default:
        return 'graduation-cap';
    }
  }

  private intervaloClasses(classes: string[]): string {
    if (!classes.length) return 'Classes a confirmar';
    const primeira = classes[0];
    const ultima = classes[classes.length - 1];
    return primeira === ultima ? primeira : `${primeira} a ${ultima}`;
  }
}
