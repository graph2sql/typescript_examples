# **Graph2SQL TypeScript Examples**

This repository contains a collection of example Graph2SQL servers
demonstrating various features and use cases.

## Project Structure

The examples are organized into subdirectories by feature type. For
examples that support multiple database engines (specifically
**DataType**, **Embedded**, **Northwind**, and **Sakila**), there are
separate sub-projects for MySQL, PostgreSQL, SQLite, and SQL Server.
Additionally, the **DataType** example includes separate sub-projects
for MariaDB and Oracle.

- **[Authentication](https://github.com/graph2sql/typescript_examples/tree/main/authentication)**
  shows how graph2sql security directives are used to generate secured
  resolvers.

- **[Datatype](https://github.com/graph2sql/typescript_examples/tree/main/datatype)**
  demonstrates custom scalar mapping to database data types (includes
  sub-projects for MariaDB, MySQL, Oracle, PostgreSQL, SQLite and SQL
  Server).

- **[Demo](https://github.com/graph2sql/typescript_examples/tree/main/demo)**
  contains the code of the default project in [browser based demo
  app](https://app.graph2sql.com/).

- **[Embedded](https://github.com/graph2sql/typescript_examples/tree/main/embedded)**
  shows how the embedded directive maps GraphQL types on embedded SQL
  tables (with database-specific sub-projects).

- **[Nodatabase](https://github.com/graph2sql/typescript_examples/tree/main/nodatabase)**
  shows that Graph2SQL can be used without a database. It also illustrates how custom resolvers work.

- **[Northwind](https://github.com/graph2sql/typescript_examples/tree/main/northwind)**
  is a GraphQL representation of the [Northwind
  database](https://github.com/microsoft/sql-server-samples/tree/master/samples/databases/northwind-pubs)
  (with database-specific sub-projects).

- **[Sakila](https://github.com/graph2sql/typescript_examples/tree/main/sakila)**
  is a GraphQL representation of the [Sakila
  database](https://dev.mysql.com/doc/sakila/en/) (with
  database-specific sub-projects).

- **[Scalararray](https://github.com/graph2sql/typescript_examples/tree/main/scalararray)**
  example shows how Graph2SQL handles scalar arrays in databases that do
  not natively support them.

- **[Subscriptions](https://github.com/graph2sql/typescript_examples/tree/main/subscriptions)**
  shows how messages can be sent via GraphQL subscriptions.

## **Prerequisites**

- Node.js: Ensure you have a modern version of Node.js and npm installed
  on your machine.

- Database Instances & Credentials: For projects utilizing databases
  that require user and password credentials (MySQL, PostgreSQL, Oracle,
  MariaDB, and SQL Server---excluding SQLite), ensure you have the
  appropriate database service running locally and provide an **.env**
  file containing your connection credentials within the respective
  project directory before running the server.

## **Running the Examples**

To run any of the example projects, navigate to its directory and use
the following npm commands:

1.  **npm install** --- installs all required packages.

2.  **npm compile** --- compiles the server code.

3.  **npm test** --- tests the API of the server.

4.  **npm run server** --- starts the server.
