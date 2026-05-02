import { IncomingMessage, ServerResponse } from "http";
import { serviceListEpisodes, serviceFilterEpisodes } from "../services/podcast.service";
import { StatusCode } from "../utils/status-code";
import { ContentType } from "../utils/content-type";
import { PodcastDTO } from "../models/podcast-DTO-model";

const headerConfig = { "Content-Type": ContentType.JSON }

export async function getListEpisodes(req: IncomingMessage, res: ServerResponse) {
  res.writeHead(StatusCode.OK, headerConfig );
  res.end(JSON.stringify(await serviceListEpisodes()));
};

export async function getFilteredEpisodes(req: IncomingMessage, res: ServerResponse) {
  const content: PodcastDTO = await serviceFilterEpisodes(req.url);

  res.writeHead(content.statusCode, headerConfig);
  res.write(JSON.stringify(content.body));
  res.end();
}; 