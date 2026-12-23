import { TestBed } from '@angular/core/testing';
import { MultiSelect } from './multi-select';

describe('MultiSelect', () => {
  async function render(selected: string[] = []) {
    const fixture = TestBed.createComponent(MultiSelect<string>);
    fixture.componentRef.setInput('label', 'Fruta');
    fixture.componentRef.setInput('emptyText', 'Todas');
    fixture.componentRef.setInput('options', ['Pera', 'Uva', 'Kiwi']);
    fixture.componentRef.setInput('selected', selected);
    // Para mover el foco, el componente tiene que estar en la página.
    document.body.append(fixture.nativeElement);
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    const button = element.querySelector('button')!;
    return {
      element,
      button,
      component: fixture.componentInstance,
      stable: () => fixture.whenStable(),
      value: () => element.querySelector('.value')!.textContent,
      checkboxes: () => [...element.querySelectorAll('input')],
      open: async () => {
        button.click();
        await fixture.whenStable();
      },
    };
  }

  it('resume lo elegido sin abrirlo', async () => {
    expect((await render()).value()).toBe('Todas');
    expect((await render(['Uva'])).value()).toBe('Uva');
    expect((await render(['Pera', 'Uva'])).value()).toBe('(2) Pera, Uva');
  });

  it('marca y desmarca sin cerrarse', async () => {
    const { component, checkboxes, open, stable } = await render(['Uva']);
    await open();
    expect(checkboxes().map((c) => c.checked)).toEqual([false, true, false]);

    checkboxes()[0].click();
    await stable();
    expect(component.selected()).toEqual(['Uva', 'Pera']);

    checkboxes()[1].click();
    await stable();
    expect(component.selected()).toEqual(['Pera']);
    expect(checkboxes()).toHaveLength(3);
  });

  it('Escape lo cierra y devuelve el foco al botón', async () => {
    const { button, checkboxes, open, stable } = await render();
    await open();
    checkboxes()[0].focus();
    checkboxes()[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await stable();
    expect(checkboxes()).toHaveLength(0);
    expect(document.activeElement).toBe(button);
  });

  it('se cierra al pulsar fuera o al salir con el tabulador', async () => {
    const { checkboxes, open, stable } = await render();
    await open();
    document.body.click();
    await stable();
    expect(checkboxes()).toHaveLength(0);

    const outside = document.createElement('button');
    document.body.append(outside);
    await open();
    checkboxes()[2].focus();
    outside.focus();
    await stable();
    expect(checkboxes()).toHaveLength(0);
    outside.remove();
  });
});
