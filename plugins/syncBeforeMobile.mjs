import fs from 'fs';
import capacitorConfigs from '../capacitor.config.json' with { type: 'json' };

delete capacitorConfigs.server.url;

fs.writeFileSync(
  './capacitor.config.json',
  JSON.stringify(capacitorConfigs, '', 2),
  'utf8',
);
