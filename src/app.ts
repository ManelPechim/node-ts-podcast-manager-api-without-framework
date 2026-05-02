import * as http from 'http';

import { getFilteredEpisodes, getListEpisodes } from './controllers/podcast.controller'
import { RoutesPodcast } from './routes/podcast.route';
import { HttpMethod } from './utils/http-method';

export const app = async (request: http.IncomingMessage, response: http.ServerResponse) => {
  // baseUrl: http://localhost:3333/api/episode /// queryString: ?p=podcastName
  // const [baseUrl, queryString] = request.url?.split("?") ?? ["", ""];
  const baseUrl = request.url?.split("?")[0];

  if (request.method === HttpMethod.GET, baseUrl === RoutesPodcast.LIST) await getListEpisodes(request, response);  // listar podcasts

  if (request.method === HttpMethod.GET, baseUrl === RoutesPodcast.EPISODE) await getFilteredEpisodes(request, response);   // filtrar podcasts
}