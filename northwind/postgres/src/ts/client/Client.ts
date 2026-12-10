import { Client, ClientOptions, createClient, Sink } from 'graphql-ws';
import makeFetchCookie from 'fetch-cookie';

import { GraphQLArg, GraphQLArgs, GraphQLOperationArg, GraphQLOperation, GRAPHQL_ARGS, GRAPHQL_OPERATION_NAME, GRAPHQL_UNION, MutationClient, QueryClient, SubscriptionClient } from './ClientModel.js';
import { Mutation, Query } from '../model/GraphQLModel.js';

class StringWriter {
	private buffer: String[] = [];

	public append(text: string) {
		this.buffer.push(text);
	}

	public toString(): string {
		return this.buffer.join("");
	}
}

function getTabs(tabCount: number): string {
	let result = "";

	while (tabCount--) {
		result += "\t";
	}
	return result;
}

type ChildField = {
	hasArgument: boolean;
	hasField: boolean;
}

function getChildField(object: any): ChildField {
	const keys = Object.keys(object);
	const length = keys.length;

	if (object[GRAPHQL_ARGS] != null && length == 1) {
		const graphQLArgs: GraphQLArgs = object[GRAPHQL_ARGS] as GraphQLArgs;

		if (graphQLArgs.selected) {
			return {
				hasArgument: true,
				hasField: true
			}
		}
	}

	for (let index = 0; index < length; index++) {
		const key = keys[index];

		if (key != GRAPHQL_ARGS) {
			const value = object[key];

			if (typeof value == "object") {
				const child: ChildField = getChildField(value);

				if (child.hasArgument || child.hasField) {
					return child;
				}
			}
			else {
				if (value == true) {
					return {
						hasArgument: false,
						hasField: true
					}
				}
			}
		}
	}
	return {
		hasArgument: false,
		hasField: false
	}
}

function getGraphQLArgs(graphQLArgs: GraphQLArgs): string {
	const sw: StringWriter = new StringWriter();

	sw.append("(");
	graphQLArgs.args.forEach((arg: GraphQLArg, index) => {
		if (index > 0) {
			sw.append(",");
		}
		sw.append(arg.name + ": " + arg.value);
	})
	sw.append(") ");

	return sw.toString();
}

function getOperation(operation: GraphQLOperation): string {
	const args: GraphQLOperationArg[] = operation.arguments;
	const sw: StringWriter = new StringWriter();

	sw.append(operation.name);
	if (args.length > 0) {
		sw.append("(");
		args.forEach((arg: GraphQLOperationArg, index) => {
			if (index > 0) {
				sw.append(",");
			}
			sw.append(arg.argName + ": " + arg.typeName);
		})
		sw.append(")");
	}
	sw.append(" ");
	return sw.toString();
}

function getGraphQLString(object: any, sw: StringWriter, tabCount: number) {
	const operation: GraphQLOperation = object[GRAPHQL_OPERATION_NAME] as GraphQLOperation;
	const operationS = (operation != null) ? getOperation(operation) : "";
	const keys: string[] = Object.keys(object);
	const keysWithoutArgs: string[] = keys.filter(key => key != GRAPHQL_ARGS);

	if (keysWithoutArgs.length > 0) {
		sw.append(operationS + " {\n")
	}

	keys.forEach((key, index) => {
		const value = object[key];
		const property = (!key.startsWith(GRAPHQL_UNION)) ? key : "... on " + key.substring(GRAPHQL_UNION.length);
		const graphQLArgs: GraphQLArgs = value[GRAPHQL_ARGS] as GraphQLArgs;
		const argS = (graphQLArgs != null && graphQLArgs.selected) ? getGraphQLArgs(graphQLArgs) : "";

		if (typeof value == "object") {
			if (!(key == GRAPHQL_ARGS || key == GRAPHQL_OPERATION_NAME)) {
				const childField: ChildField = getChildField(value);

				if (childField.hasField) {
					sw.append(getTabs(tabCount + 1) + property + argS);
					getGraphQLString(value, sw, tabCount + 1);
					sw.append("\n");
				}
				else {
					if (childField.hasArgument) {
						sw.append(getTabs(tabCount + 1) + property + argS + "\n");
					}
				}
			}
		}
		else {
			if (value == true) {
				sw.append(getTabs(tabCount + 1) + property + argS + "\n")
			}
		}
	})

	if (keysWithoutArgs.length > 0) {
		sw.append(getTabs(tabCount) + "}")
	}
}

export function getMutation(mutation: MutationClient): string {
	const sw: StringWriter = new StringWriter();

	getGraphQLString(mutation, sw, 0);

	return "mutation " + sw.toString();
}

export function getQuery(query: QueryClient): string {
	const sw: StringWriter = new StringWriter();

	getGraphQLString(query, sw, 0);

	return "query " + sw.toString();
}

export function getSubscription(subscription: SubscriptionClient): string {
	const sw: StringWriter = new StringWriter();

	getGraphQLString(subscription, sw, 0);

	return "subscription " + sw.toString();
}

type GQLClientResult = {
	error: string;
	json: any;
}

export type GQLMutationResult = {
	error: string;
	mutation: Mutation;
}

export type GQLQueryResult = {
	error: string;
	query: Query;
}

export type GQLSubscriptionResult = {
	cleanup: Function;
	client: Client | null;
	error: string;
}

export type GQLSubscriptionSink = Sink;

export type Header = {
	name: string;
	value: string;
}

export async function executeMutation(url: string, operationName: string, query: string, variables: any, headers: Header[]): Promise<GQLMutationResult> {
	const result: GQLClientResult = await fetchGQL(url, operationName, query, variables, headers);

	return {
		error: result.error,
		mutation: result.json as Mutation
	}
}

export async function executeQuery(url: string, operationName: string, query: string, variables: any, headers: Header[]): Promise<GQLQueryResult> {
	const result: GQLClientResult = await fetchGQL(url, operationName, query, variables, headers);

	return {
		error: result.error,
		query: result.json as Query
	}
}

export async function executeSubscription(url: string, query: string, variables: any, headers: Header[], sink: Sink): Promise<GQLSubscriptionResult> {

	async function createWebSocket(customHeaders: Header[]): Promise<Client> {
		const headers: Record<string, string> = {};

		customHeaders.forEach(header => {
			headers[header.name] = header.value;
		});

		const options: ClientOptions = {
			url: url,
			lazy: false,
		};

		if (customHeaders.length > 0) {
			options.connectionParams = headers;
		};

		return new Promise((resolve) => {
			const client: Client = createClient({
				...options,
				on: {
					connected: () => resolve(client)
				}
			})
		})
	}

	try {
		const client: Client = await createWebSocket(headers);

		const cleanup: Function = client.subscribe({ query, variables }, sink);

		return { cleanup: cleanup, client: client, error: "" };
	}
	catch (e: any) {
		return { cleanup: () => { }, client: null, error: e.message };
	}
}

const fetchCookie = makeFetchCookie(fetch);

async function fetchGQL(url: string, operationName: string, query: string, variables: any, customHeaders: Header[]): Promise<GQLClientResult> {

	try {
		const headers: any = {
			'Accept': 'application/json',
			'Content-Type': 'application/json'
		};
		customHeaders.forEach(header => headers[header.name] = header.value);
		const response = await fetchCookie(url, {
			method: "POST",
			headers: headers,
			body: JSON.stringify({ operationName, query, variables }),
		});

		if (response.ok) {
			const result: any = await response.json();

			if (result.errors) {
				const error = result.errors[0];

				return { error: error.message, json: "" };
			}
			else {
				return { error: "", json: result.data };
			}
		}
		else {
			return { error: response.statusText, json: "" };
		}
	}
	catch (e: any) {
		return { error: e.message, json: "" };
	}
}
