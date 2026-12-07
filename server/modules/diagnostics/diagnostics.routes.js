import express from 'express';
import logger from '../../lib/winston.js';

const router = express.Router();

router.get('/test-logs', (req, res) => {
  logger.error('Esto es un mensaje de ERROR');
  logger.warn('Esto es un mensaje de WARN');
  logger.info('Esto es un mensaje de INFO');
  logger.http('Esto es un mensaje de HTTP');
  logger.debug('Esto es un mensaje de DEBUG');

  res.json({
    message: 'Logs de prueba generados',
  });
});

export { router };
export default router;
