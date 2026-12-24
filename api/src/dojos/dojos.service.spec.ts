import { DojosService } from './dojos.service.js';

describe('DojosService', () => {
  const service = new DojosService();

  it('lee los dojos del archivo de la web', () => {
    expect(service.findAll().length).toBeGreaterThan(0);
  });

  it('encuentra un dojo por su id', () => {
    const [first] = service.findAll();

    expect(service.findOne(first.id)).toBe(first);
  });

  it('no encuentra un id que no existe', () => {
    expect(service.findOne('no-existe')).toBeUndefined();
  });
});
