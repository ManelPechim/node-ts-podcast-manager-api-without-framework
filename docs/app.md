### Nome do Aplicativo
Podcast Manager.

### Descrição
Um app ao estilo Netflix aonde posso centralizar diferentes podcasts separados por categoria.

### Domínio
Podcast feitos em vídeo.

### Features
- Listar os episódios dos podcasts em sessões de categorias
  - [saúde, bodybuilder, mentalidade, humor]
- Filtrar episódios por nome de podcast

## Como 

#### Listar os episódios dos podcasts em sessões de categorias:
- Vou retornar em uma API REST (JSON) o nome do podcast, nome do episódio, imagem de capa, link do youtube e categoria

GET: retorna lista de episódios

````json

[
  {
    "podcastName": "flow",
    "episode": "FÁBIO AKITA - Flow #588",
    "videoId": "4c7pbOxYn_A",
    "cover": "https://i.ytimg.com/vi/4c7pbOxYn_A/maxresdefault.jpg",
    "link": "https://www.youtube.com/live/4c7pbOxYn_A",
    "categories": ["tecnologia", "futuro"]
  },
  {
    "podcastName": "flow",
    "episode": "CBUM - Flow #319",
    "videoId": "pQSuQmUfS30",    
    "cover": "https://i.ytimg.com/vi/pQSuQmUfS30/hq720.jpg",
    "link": "https://www.youtube.com/live/pQSuQmUfS30",
    "categories": ["saúde", "esporte", "bodybuilder"]
  }
]

````

GET: retornar lista de episódios baseado em um parâmetro enviado pelo nome do podcast