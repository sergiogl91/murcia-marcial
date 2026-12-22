# Murcia Marcial

Buscador de dojos y clases de artes marciales en la Región de Murcia, hecho con Angular 22.

> Es una demo de portfolio: los municipios son reales, pero los dojos, horarios y clases son ficticios.

## Qué hace

- Filtra por arte marcial, municipio, edad y día. Una misma clase tiene que cumplir todos los filtros.
- Guarda los filtros en la URL, así que cada búsqueda se puede compartir.
- Avisa mientras carga, si algo falla (con opción de reintentar) y si no hay resultados.
- Se adapta al móvil y revisa la accesibilidad con axe en los tests.

## Decisiones técnicas

- **La URL es la única fuente de los filtros.** La página los lee con `input()` y los cambia navegando.
- **El acceso a datos está aislado en `DojoApi`.** Hoy lee un JSON; cambiar a una API no afecta a la interfaz.
- **El filtrado es una función sin dependencias de Angular**, fácil de probar y reutilizar.
- **Los datos externos se validan:** los valores desconocidos de la URL se ignoran y un test revisa el JSON.
- **El código se organiza por funcionalidad**, como recomienda la guía de estilo de Angular.

## Cómo está hecho

Desarrollado con Claude Code, paso a paso, revisando y entendiendo cada cambio. Las reglas que sigue la IA están en [CLAUDE.md](CLAUDE.md).

## Desarrollo

```bash
npm install
npm start
npm test -- --watch=false
npm run build
```

## Próximos pasos

- Ficha del dojo, mapa y calendario.
- API con NestJS y reservas de clases de prueba.
- Panel para el dojo.
