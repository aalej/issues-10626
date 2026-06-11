import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, ExecuteQueryOptions, MutationRef, MutationPromise, DataConnectSettings } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;
export const dataConnectSettings: DataConnectSettings;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface DeleteAllMoviesData {
  movie_deleteMany: number;
}

export interface InsertMovieData {
  movie_insert: Movie_Key;
}

export interface InsertMovieVariables {
  title: string;
  genre: string;
}

export interface ListMoviesData {
  movies: ({
    id: UUIDString;
    title: string;
    genre?: string | null;
  } & Movie_Key)[];
}

export interface Movie_Key {
  id: UUIDString;
  __typename?: 'Movie_Key';
}

interface InsertMovieRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: InsertMovieVariables): MutationRef<InsertMovieData, InsertMovieVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: InsertMovieVariables): MutationRef<InsertMovieData, InsertMovieVariables>;
  operationName: string;
}
export const insertMovieRef: InsertMovieRef;

export function insertMovie(vars: InsertMovieVariables): MutationPromise<InsertMovieData, InsertMovieVariables>;
export function insertMovie(dc: DataConnect, vars: InsertMovieVariables): MutationPromise<InsertMovieData, InsertMovieVariables>;

interface DeleteAllMoviesRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeleteAllMoviesData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<DeleteAllMoviesData, undefined>;
  operationName: string;
}
export const deleteAllMoviesRef: DeleteAllMoviesRef;

export function deleteAllMovies(): MutationPromise<DeleteAllMoviesData, undefined>;
export function deleteAllMovies(dc: DataConnect): MutationPromise<DeleteAllMoviesData, undefined>;

interface ListMoviesRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListMoviesData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListMoviesData, undefined>;
  operationName: string;
}
export const listMoviesRef: ListMoviesRef;

export function listMovies(options?: ExecuteQueryOptions): QueryPromise<ListMoviesData, undefined>;
export function listMovies(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListMoviesData, undefined>;

