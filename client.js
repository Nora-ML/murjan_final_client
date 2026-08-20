import { InMemoryCache, ApolloClient, HttpLink } from "@apollo/client";

const endpointURI = "http://localhost:9000/graphql";

const client = new ApolloClient({
	link: new HttpLink({ uri: endpointURI }),
	cache: new InMemoryCache(),
});

export default client;
