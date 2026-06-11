# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.





## Advanced Usage
If a user is not using a supported framework, they can use the generated SDK directly.

Here's an example of how to use it with the first 5 operations:

```js
import { insertMovie, deleteAllMovies, listMovies } from '@dataconnect/generated';


// Operation InsertMovie:  For variables, look at type InsertMovieVars in ../index.d.ts
const { data } = await InsertMovie(dataConnect, insertMovieVars);

// Operation DeleteAllMovies: 
const { data } = await DeleteAllMovies(dataConnect);

// Operation ListMovies: 
const { data } = await ListMovies(dataConnect);


```