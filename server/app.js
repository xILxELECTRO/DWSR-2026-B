//Funcion para manejar errores en la aplicacion
import createError from 'http-errors';
//Importar el framework express
import express from 'express';
//Imprtar modulos para el manejo de rutas
import path from 'node:path';
//Importar modulos para el manejo de cookies
import cookieParser from 'cookie-parser';
//Importar modulos para el manejo de logs
import morgan from 'morgan';
//import createDebug from 'debug'; //☝️
//importando bliblioteca de debug
//Import para crear Dirname
import { fileURLToPath } from 'node:url';
// importando la configuracion de winston logger

//Importando el template engine Handlebars
//import hbs from 'hbs';

//Importar las rutas de la aplicacion
import indexRouter from '#routes/index.js';
import usersRouter from '#routes/users.js';
//importando la funcion de configuracion de Hbs
import configureHandlebars from '#server/lib/handlebars.js';
import logger from '#server/lib/winston.js';
//import { registerViteHelper } from './lib/vite.js';

//Creacion del objeto debug

//const debug = createDebug('dwsr-2026-b:server'); //☝️

//Creando la variable
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

//Importar las rutas de la aplicacion
logger.info('🔨 Creando backend');
const app = express();

//Configura el motor de vistas con hbs
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'hbs');
//registro Helper de Vite
configureHandlebars(app);

app.use(
  morgan('dev', {
    stream: {
      write: (msg) => logger.info(msg.trim()),
    },
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

//Archivos estaticos para produccion
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '..', 'dist')));
}

// debug('🔨 Creando servidor de Archivos Estáticos');
logger.info('🔨 Creando servidor de Archivos Estaticos');
//configura la carpeta de archivos estaticos
app.use(express.static(path.join(__dirname, '..', 'public')));

// debug('🛣️ Registrando rutas');
logger.info('🔨 Registrando rutas');
app.use('/', indexRouter);
app.use('/users', usersRouter);

// catch 404 and forward to error handler
app.use((req, res, next) => {
  next(createError(404));
});

// error =>
app.use((err, req, res, _next) => {
  // set locals, only providing error in development
  
  res.locals.message = err.message;
  res.locals.error =
    req.app.get('env') === 'development'
      ? {
          status: err.status || 500,
          stack: err.stack,
        }
      : {};
  // render the error page
  res.status(err.status || 500);
  res.render('error');
});
/*
(()=>{
  let age =10
  return age 
  if (age == 10){
    console.log("Codigo")
  }
}
)()*/

//module.exports = app;
export default app;
