import bodyParser from 'body-parser';
import * as crypto from 'crypto';
import express, { Application } from 'express';
import session from 'express-session';
import { GraphQLSchema } from 'graphql';
import http from 'http';
import log from 'loglevel';
import { makeExecutableSchema } from '@graphql-tools/schema';

import { createHandler } from 'graphql-http/lib/use/express';
import { useServer } from 'graphql-ws/use/ws';
import { WebSocketServer } from 'ws';

import { getAuthResolvers } from './Security.js';
import getResolvers from './Resolvers.js';
import { IAppContext } from './AppContext.js';
import { Schema } from './Schema.js';

export const API = '/api'
const HOST = '0.0.0.0';

export default async function createServer(port: number, appContext: IAppContext): Promise<http.Server> {
	const debug: boolean = process.argv.join().indexOf("-debug") >= 0;

	if (debug) {
		log.setLevel(log.levels.DEBUG);
	}

	return new Promise((resolve, reject) => {
		const resolvers = getAuthResolvers(appContext, getResolvers(appContext));
		const schema: GraphQLSchema = makeExecutableSchema({ typeDefs: Schema, resolvers: resolvers as any });
		const app: Application = express();
		const handler = createHandler({
			schema: schema,
			context: async (req) => { return { request: req.raw } },
			onSubscribe: async (req, params) => {
				if (debug) {
					if (params.operationName) {
						let msg: string = "Query: " + params.operationName;

						if (params.variables && Object.keys(params.variables).length > 0) {
							msg = msg + " Variables: " + JSON.stringify(params.variables);
						}

						log.debug(msg);
					}
				}
			}
		});

		app.use(session({ cookie: {}, secret: crypto.randomBytes(64).toString('hex'), resave: false, saveUninitialized: false }));
		app.use(bodyParser.json());
		app.use(bodyParser.urlencoded({ extended: false }));
		app.all(API, handler);

		const httpServer: http.Server = app.listen(port, HOST, () => {
			const wsServer = new WebSocketServer({ server: httpServer });

			useServer({
				schema: schema,
				context: (ctx) => {
					const request = ctx.extra.request;
					const headers = {
						...(request?.headers ?? {}),
						...(ctx.connectionParams ?? {})
					};

					return {
						headers,
						request
					}
				}
			}, wsServer);

			log.info("Running on http://" + HOST + ":" + port);

			function shutdown() {
				httpServer.close(() => {
					process.exit(0);
				})
			}

			process.on('SIGTERM', function () {
				log.info('Shutting down on SIGTERM');
				shutdown();
			})

			process.on('SIGINT', function () {
				log.info('Shutting down on SIGINT');
				shutdown();
			})

			resolve(httpServer);

		}).on("error", (e) => {
			reject(e);
		});
	})
}
