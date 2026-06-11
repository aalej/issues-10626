# Repro for issue 10626

## Version

firebase-tools: v15.20.0

## Steps to reproduce

1. Run `cd scripts`
2. Run `node .`
   - This script will automatically just run `dataconnect:sdk:generate` and check for the diff

Example output

````bash
 node .
-- run "firebase dataconnect:sdk:generate"
--- retry 1
-- run "firebase dataconnect:sdk:generate"
--- retry 2
-- run "firebase dataconnect:sdk:generate"
--- retry 3
-- run "firebase dataconnect:sdk:generate"
--- retry 4
--------------- git diff ---------------
diff --git a/admin-app/src/dataconnect-generated/.guides/usage.md b/admin-app/src/dataconnect-generated/.guides/usage.md
index d60ef73..a61605e 100644
--- a/admin-app/src/dataconnect-generated/.guides/usage.md
+++ b/admin-app/src/dataconnect-generated/.guides/usage.md
@@ -14,17 +14,17 @@ If a user is not using a supported framework, they can use the generated SDK dir
 Here's an example of how to use it with the first 5 operations:

 ```js
-import { insertMovie, deleteAllMovies, listMovies } from '@dataconnect/generated';
+import { listMovies, insertMovie, deleteAllMovies } from '@dataconnect/generated';


+// Operation ListMovies:
+const { data } = await ListMovies(dataConnect);
+
 // Operation InsertMovie:  For variables, look at type InsertMovieVars in ../index.d.ts
 const { data } = await InsertMovie(dataConnect, insertMovieVars);

 // Operation DeleteAllMovies:
 const { data } = await DeleteAllMovies(dataConnect);

-// Operation ListMovies:
-const { data } = await ListMovies(dataConnect);
-

 ```
\ No newline at end of file
diff --git a/admin-app/src/dataconnect-generated/esm/index.esm.js b/admin-app/src/dataconnect-generated/esm/index.esm.js
index e93a1ab..c18f781 100644
--- a/admin-app/src/dataconnect-generated/esm/index.esm.js
+++ b/admin-app/src/dataconnect-generated/esm/index.esm.js
@@ -10,6 +10,19 @@ export const dataConnectSettings = {
     cacheProvider: makeMemoryCacheProvider()
   }
 };
+export const listMoviesRef = (dc) => {
+  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
+  dcInstance._useGeneratedSdk();
+  return queryRef(dcInstance, 'ListMovies');
+}
+listMoviesRef.operationName = 'ListMovies';
+
+export function listMovies(dcOrOptions, options) {
+
+  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrOptions, options, undefined,false, false);
+  return executeQuery(listMoviesRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
+}
+
 export const insertMovieRef = (dcOrVars, vars) => {
   const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
   dcInstance._useGeneratedSdk();
@@ -34,16 +47,3 @@ export function deleteAllMovies(dc) {
   return executeMutation(deleteAllMoviesRef(dcInstance, inputVars));
 }

-export const listMoviesRef = (dc) => {
-  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
-  dcInstance._useGeneratedSdk();
-  return queryRef(dcInstance, 'ListMovies');
-}
-listMoviesRef.operationName = 'ListMovies';
-
-export function listMovies(dcOrOptions, options) {
-
-  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrOptions, options, undefined,false, false);
-  return executeQuery(listMoviesRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
-}
-
diff --git a/admin-app/src/dataconnect-generated/index.cjs.js b/admin-app/src/dataconnect-generated/index.cjs.js
index cbe4e54..c4472e4 100644
--- a/admin-app/src/dataconnect-generated/index.cjs.js
+++ b/admin-app/src/dataconnect-generated/index.cjs.js
@@ -13,6 +13,21 @@ const dataConnectSettings = {
 };
 exports.dataConnectSettings = dataConnectSettings;

+const listMoviesRef = (dc) => {
+  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
+  dcInstance._useGeneratedSdk();
+  return queryRef(dcInstance, 'ListMovies');
+}
+listMoviesRef.operationName = 'ListMovies';
+exports.listMoviesRef = listMoviesRef;
+
+exports.listMovies = function listMovies(dcOrOptions, options) {
+
+  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrOptions, options, undefined,false, false);
+  return executeQuery(listMoviesRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
+}
+;
+
 const insertMovieRef = (dcOrVars, vars) => {
   const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
   dcInstance._useGeneratedSdk();
@@ -40,18 +55,3 @@ exports.deleteAllMovies = function deleteAllMovies(dc) {
   return executeMutation(deleteAllMoviesRef(dcInstance, inputVars));
 }
 ;
-
-const listMoviesRef = (dc) => {
-  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
-  dcInstance._useGeneratedSdk();
-  return queryRef(dcInstance, 'ListMovies');
-}
-listMoviesRef.operationName = 'ListMovies';
-exports.listMoviesRef = listMoviesRef;
-
-exports.listMovies = function listMovies(dcOrOptions, options) {
-
-  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrOptions, options, undefined,false, false);
-  return executeQuery(listMoviesRef(dcInstance, inputVars), inputOpts && { fetchPolicy: inputOpts.fetchPolicy });
-}
-;
diff --git a/admin-app/src/dataconnect-generated/index.d.ts b/admin-app/src/dataconnect-generated/index.d.ts
index a4baf49..638d528 100644
--- a/admin-app/src/dataconnect-generated/index.d.ts
+++ b/admin-app/src/dataconnect-generated/index.d.ts
@@ -37,6 +37,18 @@ export interface Movie_Key {
   __typename?: 'Movie_Key';
 }

+interface ListMoviesRef {
+  /* Allow users to create refs without passing in DataConnect */
+  (): QueryRef<ListMoviesData, undefined>;
+  /* Allow users to pass in custom DataConnect instances */
+  (dc: DataConnect): QueryRef<ListMoviesData, undefined>;
+  operationName: string;
+}
+export const listMoviesRef: ListMoviesRef;
+
+export function listMovies(options?: ExecuteQueryOptions): QueryPromise<ListMoviesData, undefined>;
+export function listMovies(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListMoviesData, undefined>;
+
 interface InsertMovieRef {
   /* Allow users to create refs without passing in DataConnect */
   (vars: InsertMovieVariables): MutationRef<InsertMovieData, InsertMovieVariables>;
@@ -61,15 +73,3 @@ export const deleteAllMoviesRef: DeleteAllMoviesRef;
 export function deleteAllMovies(): MutationPromise<DeleteAllMoviesData, undefined>;
 export function deleteAllMovies(dc: DataConnect): MutationPromise<DeleteAllMoviesData, undefined>;

-interface ListMoviesRef {
-  /* Allow users to create refs without passing in DataConnect */
-  (): QueryRef<ListMoviesData, undefined>;
-  /* Allow users to pass in custom DataConnect instances */
-  (dc: DataConnect): QueryRef<ListMoviesData, undefined>;
-  operationName: string;
-}
-export const listMoviesRef: ListMoviesRef;
-
-export function listMovies(options?: ExecuteQueryOptions): QueryPromise<ListMoviesData, undefined>;
-export function listMovies(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListMoviesData, undefined>;
-

--------------- git diff ---------------
--- ran "firebase dataconnect:sdk:generate" 4 times with 15.20.0 before changes occurred

````
