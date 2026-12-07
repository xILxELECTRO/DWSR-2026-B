import express from 'express';

import { router as diagnosticsRouter } from '../modules/diagnostics/diagnostics.routes.js';
import { router as homeRouter } from '../modules/home/home.routes.js';
import { router as projectsRouter } from '../modules/projects/projects.routes.js';
import { router as usersRouter } from '../modules/users/users.routes.js';

const router = express.Router();

router.use('/', homeRouter);
router.use('/users', usersRouter);
router.use('/projects', projectsRouter);

if (process.env.NODE_ENV !== 'production') {
  router.use('/', diagnosticsRouter);
}

export default router;
