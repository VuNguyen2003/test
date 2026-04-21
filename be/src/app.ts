import 'express-async-errors';
import express, { Express } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './config/swagger';
import { errorHandlerMiddleware } from './middlewares/error-handler';
import userRouter from './routes/user.routes';
import path from 'path';

const app: Express = express();

// Middlewares
app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Static Files
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Swagger Documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Base Route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to HolaGroup CRM API' });
});

// Routes
app.use('/api/v1/users', userRouter);

// Error Handler
app.use(errorHandlerMiddleware);

export default app;
