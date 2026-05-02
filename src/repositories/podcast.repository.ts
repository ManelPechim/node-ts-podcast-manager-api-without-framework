import fs from 'fs';
import path from 'path';
import { PodcastModel } from '../models/podcast-model';

const pathData = path.join(__dirname, "../repositories/podcast.json");

export async function repositoryPodcast(inputedPodcastName?: string): Promise<PodcastModel[]> {
  const rawData = fs.readFileSync(pathData, "utf-8");
  let jsonFile = JSON.parse(rawData);

  if (inputedPodcastName) jsonFile = jsonFile.filter((podcast: PodcastModel) => podcast.podcastName === inputedPodcastName); // serviceFilterEpisodes

  return jsonFile;
};
