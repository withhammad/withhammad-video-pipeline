"""Update a live YouTube video's title, description and tags from an SEO JSON entry.

Usage: studio/.venv/bin/python tools/youtube_update_meta.py <seo.json> <key> [--video-id ID] [--live]
The entry is {"video_id", "titles": [{"title", "recommended"}], "description", "tags": [...]}.
Default is a dry run that prints the change; --live writes it with videos.update (needs the youtube or
youtube.force-ssl scope on the saved channel token). Category, language and everything else stay as they are.
"""
import json, sys
from pathlib import Path

import httpx

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'studio'))
from app import publish_youtube as yt

API = 'https://www.googleapis.com/youtube/v3/videos'


def token(creds):
    r = httpx.post('https://oauth2.googleapis.com/token', data={
        'client_id': creds['client_id'], 'client_secret': creds['client_secret'],
        'refresh_token': creds['refresh_token'], 'grant_type': 'refresh_token'}, timeout=30)
    r.raise_for_status()
    return r.json()['access_token']


def main():
    seo_path, key = sys.argv[1], sys.argv[2]
    entry = json.load(open(seo_path))[key]
    vid = sys.argv[sys.argv.index('--video-id') + 1] if '--video-id' in sys.argv else entry['video_id']
    assert vid, 'no video id'
    title = next(t['title'] for t in entry['titles'] if t.get('recommended'))
    assert len(title) <= 100 and len(entry['description']) <= 5000
    assert sum(len(t) + (2 if ' ' in t else 0) for t in entry['tags']) + len(entry['tags']) - 1 <= 500
    h = {'Authorization': f'Bearer {token(yt.load_credentials())}'}
    cur = httpx.get(API, params={'part': 'snippet', 'id': vid}, headers=h, timeout=30).json()['items'][0]['snippet']
    print('OLD TITLE:', cur['title']); print('NEW TITLE:', title)
    print('OLD TAGS:', len(cur.get('tags', [])), 'NEW TAGS:', len(entry['tags']))
    if '--live' not in sys.argv:
        print('dry run'); return
    snip = {k: cur[k] for k in ('categoryId', 'defaultLanguage', 'defaultAudioLanguage') if k in cur}
    snip.update(title=title, description=entry['description'], tags=entry['tags'])
    r = httpx.put(API, params={'part': 'snippet'}, headers=h, json={'id': vid, 'snippet': snip}, timeout=30)
    if r.status_code >= 400:
        print('ERROR', r.status_code, r.text[:500]); sys.exit(1)
    out = r.json()['snippet']
    print('UPDATED:', out['title'], '| tags', len(out.get('tags', [])))


if __name__ == '__main__':
    main()
