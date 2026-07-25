#!/usr/bin/env python3
import json
import re
import urllib.request
import xml.etree.ElementTree as ET

CHANNEL_ID = 'UCAOBDe7I0R6IVbAZZ7cROkg'
OUTPUT_PATH = 'js/bass-videos.json'

NS = {
    'atom': 'http://www.w3.org/2005/Atom',
    'yt': 'http://www.youtube.com/xml/schemas/2015',
}


def is_short_title(title: str) -> bool:
    return bool(re.search(r'shorts', title, re.I))


def fetch_feed(channel_id: str) -> str:
    url = f'https://www.youtube.com/feeds/videos.xml?channel_id={channel_id}'
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req, timeout=30) as response:
        return response.read().decode('utf-8', errors='ignore')


def parse_videos(xml_data: str) -> list[dict]:
    root = ET.fromstring(xml_data)
    videos = []

    for entry in root.findall('atom:entry', NS):
        title = entry.find('atom:title', NS).text or ''
        video_id = entry.find('yt:videoId', NS).text or ''
        if not title or not video_id or is_short_title(title):
            continue

        videos.append({
            'instrument': 'Baixo',
            'title': title.strip(),
            'description': 'Aula do canal Gui Barreto Baixo.',
            'url': f'https://www.youtube.com/watch?v={video_id}',
        })

    return videos


def write_json(videos: list[dict], path: str) -> None:
    with open(path, 'w', encoding='utf-8') as output_file:
        json.dump(videos, output_file, indent=2, ensure_ascii=False)
        output_file.write('\n')


def main() -> None:
    print('Buscando vídeos completos do canal Gui Barreto Baixo...')
    xml_data = fetch_feed(CHANNEL_ID)
    videos = parse_videos(xml_data)

    if not videos:
        raise SystemExit('Nenhum vídeo completo encontrado no feed. Verifique o canal ou o filtro de shorts.')

    write_json(videos, OUTPUT_PATH)
    print(f'Arquivo gerado em {OUTPUT_PATH} com {len(videos)} vídeos completos.')


if __name__ == '__main__':
    main()
