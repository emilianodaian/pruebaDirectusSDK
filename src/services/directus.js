import { createDirectus, rest, authentication } from '@directus/sdk';

const directus = createDirectus('https://mintrabajo.innobitsolutions.com.ar')
  .with(authentication())
  .with(rest());

export default directus;
