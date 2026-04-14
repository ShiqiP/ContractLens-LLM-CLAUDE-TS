import express from 'express';
import { ApolloServer } from 'apollo-server-express';
import { typeDefs } from './graphql/schemas';
import { resolvers } from './graphql/resolvers';
import routes from './routes';
import { corsMiddleware } from './middleware';
import swaggerUi from 'swagger-ui-express';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import YAML from 'yaml';

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const swaggerFile = join(__dirname, '../swagger/swagger.yaml');
const swaggerDocument = YAML.parse(readFileSync(swaggerFile, 'utf8'));

const server = new ApolloServer({ typeDefs, resolvers });

async function startServer() {
  await server.start();
  server.applyMiddleware({ app });

  app.use(corsMiddleware);
  app.use('/api', routes);
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

  app.listen(4000, () => {
    console.log('Server running on http://localhost:4000');
    console.log('Swagger docs available at http://localhost:4000/api-docs');
  });
}

startServer();