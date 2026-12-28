#!/usr/bin/env python3
"""공유 화면(s/글번호.html)과 달력 파일(calendar.ics)을 다시 만듭니다.

- 누구나 읽을 수 있는 공개 자료만 읽습니다. 아래 키는 화면 코드에도 들어 있는 공개용 키입니다.
- 공개 글(공지, 동문 동정, 학부·동문 뉴스, 산업·정책 소식)마다 제목과 사진이 든 작은 화면을 만들어,
  카카오톡이나 문자에 주소를 붙였을 때 카드로 보이게 합니다. 사람이 열면 본문으로 넘어갑니다.
- 내린 글의 공유 화면은 지웁니다.
쓰는 법: python3 tools/build_static.py
"""
import datetime as dt, html, json, os, re, sys, urllib.request

U = 'https://uzfocbhtydbxtsginzkb.supabase.co'
K = 'sb_publishable_O-jpvLawus2oC2YAvEy1Mw_4C_wAjet'
SITE = 'https://pnu-me.org'
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HASH = {'notice': 'notice', 'feed': 'feed', 'news': 'mnews', 'policy': 'policy'}
LABEL = {'notice': '공지', 'feed': '동문 동정', 'news': '학부·동문 뉴스', 'policy': '산업·정책 소식'}


def call(path, body=None):
    req = urllib.request.Request(U + path, data=None if body is None else json.dumps(body).encode(),
                                 headers={'apikey': K, 'content-type': 'application/json'})
    with urllib.request.urlopen(req, timeout=40) as r:
        return json.load(r)


def lead(text, n=150):
    t = re.sub(r'\s+', ' ', text or '').strip()
    return t if len(t) <= n else t[:n - 1].rstrip() + '…'


def image(u):
    u = u or ''
    if re.match(r'^https://', u):
        return u
    if re.match(r'^assets/[\w\-./]+$', u):
        return SITE + '/' + u
    return SITE + '/assets/og.png'


def page(p):
    e = lambda x: html.escape(x or '', quote=True)
    to = '/%s?p=%s#%s' % ('info.html' if p['category'] == 'policy' else 'news.html', p['id'], HASH[p['category']])
    title, desc, img = p['title'], lead(p.get('body')) or LABEL[p['category']], image(p.get('image_url'))
    return f'''<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{e(title)} | 부산대학교 기계동문회</title>
<meta name="robots" content="noindex,follow"><link rel="canonical" href="{SITE}{e(to)}">
<meta name="description" content="{e(desc)}">
<meta property="og:type" content="article"><meta property="og:site_name" content="부산대학교 기계동문회"><meta property="og:locale" content="ko_KR">
<meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="{SITE}/s/{p['id']}.html"><meta property="og:image" content="{e(img)}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="48x48"><meta name="theme-color" content="#102A43">
<script>location.replace({json.dumps(to)})</script>
</head><body style="font-family:sans-serif;max-width:640px;margin:0 auto;padding:48px 20px;line-height:1.7;color:#1C2A38">
<p style="font-size:14px;color:#5F6E80">부산대학교 기계동문회 · {LABEL[p['category']]} · {p['published_at']}</p>
<h1 style="font-size:22px;margin:8px 0 12px">{e(title)}</h1>
<p>{e(desc)}</p>
<p><a href="{e(to)}" style="color:#005AA9;font-weight:700">글 읽으러 가기</a></p>
</body></html>
'''


def ics_text(s):
    return (s or '').replace('\\', '\\\\').replace(';', '\\;').replace(',', '\\,').replace('\r', '').replace('\n', '\\n')


def fold(line):
    b, out = line.encode(), []
    while len(b) > 75:
        n = 75
        while (b[n] & 0xC0) == 0x80:
            n -= 1
        out.append(b[:n].decode())
        b = b' ' + b[n:]
    out.append(b.decode())
    return '\r\n'.join(out)


def calendar(rows):
    L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//PNU ME Alumni//Calendar//KO', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
         'X-WR-CALNAME:부산대학교 기계동문회 기계인 달력', 'X-WR-TIMEZONE:Asia/Seoul', 'REFRESH-INTERVAL;VALUE=DURATION:PT12H', 'X-PUBLISHED-TTL:PT12H']
    for r in rows:
        a = dt.date.fromisoformat(r['starts_on'])
        z = dt.date.fromisoformat(r['ends_on'] or r['starts_on']) + dt.timedelta(days=1)
        note = ' · '.join(x for x in [r['kind'], r.get('note')] if x)
        L += ['BEGIN:VEVENT', 'UID:%s@pnu-me.org' % r['id'], 'DTSTAMP:%sT000000Z' % a.strftime('%Y%m%d'),
              'DTSTART;VALUE=DATE:' + a.strftime('%Y%m%d'), 'DTEND;VALUE=DATE:' + z.strftime('%Y%m%d'),
              'SUMMARY:' + ics_text(r['title']), 'DESCRIPTION:' + ics_text(note), 'TRANSP:TRANSPARENT']
        if r.get('place'):
            L.append('LOCATION:' + ics_text(r['place']))
        if r.get('url'):
            L.append('URL:' + r['url'])
        L.append('END:VEVENT')
    L.append('END:VCALENDAR')
    return '\r\n'.join(fold(x) for x in L) + '\r\n'


def put(path, text):
    try:
        if open(path, encoding='utf8', newline='').read() == text:
            return 0
    except OSError:
        pass
    with open(path, 'w', encoding='utf8', newline='') as f:
        f.write(text)
    return 1


def main():
    posts = call('/rest/v1/posts?select=id,category,title,body,image_url,published_at&status=eq.published'
                 '&category=in.(notice,feed,news,policy)&order=published_at.desc&limit=2000')
    if not isinstance(posts, list) or not posts:
        sys.exit('글을 읽지 못해 아무것도 바꾸지 않았습니다.')
    d = os.path.join(ROOT, 's')
    os.makedirs(d, exist_ok=True)
    keep, changed = set(), 0
    for p in posts:
        if not re.fullmatch(r'[0-9a-f-]{36}', p['id']):
            continue
        keep.add(p['id'] + '.html')
        changed += put(os.path.join(d, p['id'] + '.html'), page(p))
    gone = [f for f in os.listdir(d) if f.endswith('.html') and f not in keep]
    for f in gone:
        os.remove(os.path.join(d, f))
    today = (dt.datetime.now(dt.timezone.utc) + dt.timedelta(hours=9)).date()
    rows = call('/rest/v1/rpc/calendar_list', {'p_from': str(today - dt.timedelta(days=60)), 'p_to': str(today + dt.timedelta(days=540))})
    c = put(os.path.join(ROOT, 'calendar.ics'), calendar(rows))
    print('공유 화면 %d건 (바뀜 %d, 지움 %d), 달력 일정 %d건%s' % (len(keep), changed, len(gone), len(rows), ' (바뀜)' if c else ''))


if __name__ == '__main__':
    main()
