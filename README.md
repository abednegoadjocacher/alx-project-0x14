## API overview
The MoviesDatabase is collection of information for movies, tv-shows, actors. Includes youtube trailer url, awards, full biography, and many other usefull informations

## API version
v1 (current)

## Available Endpoints 
- ## Titles
    -   Titles - Multiple:
    - path: /titles
    - description: returns array of titles according to filters / sorting query parameters provided
- ## Search
    - Titles by Keyword
    - path: /titles/search/keyword/{keyword}
    - path parameter (required) : keyword
    - description: returns array of titles according to filters / sorting query parameters provided and the keyword provided in path
- ## Actors
    - path: /actors
    - description: returns array of actors according to filters provided
    - query parameters: limit, page
    - model: actor
- ## Utils
    - path: /title/utils/titleType
    - description: returs array of title types
## Request and Response Format
- top_rated_english_250
- description: Top 250 english movies by rating, according to imdb ranking
__base_info exemple__:
titleText: ... , id: ... , primaryImage: ... , titleType: ... , releaseDate: ... , genres: ... , runtime: ... , plot: ... , meterRanking: ... , ratingsSummary: ... , episodes: ... , series: ...

## Authentication
the request-target which can be a URI or an URL to either a path or a protocol. URI is an identifier for a specific page, while the URL is a special type of identifier that can also contain information about how to access the resource.

## Error Handling
I will always use __catch()__to make sure that I always have a .catch() at the end of my fetch chains to handle any unexpected errors.

 ## Usage Limits and Best Practices
- __Always use catch()__: Make sure you always have a .catch() at the end of your fetch chains to handle any unexpected errors.
- __Clone the response__: Considering the fact that the response of a fetch() request is a Stream object that can only be read once, remember to clone the response if you need to read it multiple times.
- __Provide user feedback__: In a practical setting or real-world application, remember to always provide feedback to the user. Be it an error message if something goes wrong or a loading spinner during the fetch, user feedback is essential for a good user experience.