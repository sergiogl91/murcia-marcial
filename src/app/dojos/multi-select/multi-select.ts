import {
  Component,
  computed,
  ElementRef,
  inject,
  input,
  model,
  signal,
  viewChild,
} from '@angular/core';
import { toggle } from '../selection';

@Component({
  selector: 'app-multi-select',
  styleUrl: './multi-select.scss',
  templateUrl: './multi-select.html',
  host: {
    '(keydown.escape)': 'closeWithKeyboard()',
    '(focusout)': 'closeIfOutside($event.relatedTarget)',
    '(document:click)': 'closeIfOutside($event.target)',
  },
})
export class MultiSelect<T extends string> {
  readonly label = input.required<string>();
  // Lo que se lee cuando no hay nada elegido: "Todas", "Todos"…
  readonly emptyText = input.required<string>();
  readonly options = input.required<readonly T[]>();
  readonly selected = model.required<T[]>();

  protected readonly open = signal(false);
  protected readonly summary = computed(() => {
    const selected = this.selected();
    if (selected.length === 0) return this.emptyText();
    // El número va delante para que se vea aunque la lista no quepa entera.
    return selected.length === 1 ? selected[0] : `(${selected.length}) ${selected.join(', ')}`;
  });

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly button = viewChild.required<ElementRef<HTMLButtonElement>>('button');

  protected toggleOption(option: T): void {
    this.selected.update((selected) => toggle(selected, option));
  }

  protected closeWithKeyboard(): void {
    if (!this.open()) return;
    this.open.set(false);
    // La casilla enfocada desaparece: sin esto, el teclado volvería al principio de la página.
    this.button().nativeElement.focus();
  }

  protected closeIfOutside(target: EventTarget | null): void {
    // Sin destino (al cambiar de pestaña, por ejemplo) no sabemos si ha salido, así que no cierra.
    if (target instanceof Node && !this.host.nativeElement.contains(target)) {
      this.open.set(false);
    }
  }
}
