import { repositoryPodcast } from '../repositories/podcast.repository';
import { PodcastDTO } from '../models/podcast-DTO-model';
import { StatusCode } from '../utils/status-code';

export async function serviceListEpisodes() {
  const data = await repositoryPodcast();

  return data;
};

export async function serviceFilterEpisodes(reqUrl: string | undefined): Promise<PodcastDTO> {
  let responseFormat: PodcastDTO = { // define contrato de interface de retorno 
    statusCode: 0,
    body: [],
  };

  // http://localhost:3333/api/episode?p=flow
  const queryString = reqUrl?.split("?p=")[1] || "";
  const data = await repositoryPodcast(queryString);

  responseFormat.statusCode = data.length !== 0 ? StatusCode.OK : StatusCode.NoContent; // verifica se tem conteudo

  responseFormat.body = data;

  return responseFormat;
};