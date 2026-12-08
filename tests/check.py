from html.parser import HTMLParser
from pathlib import Path

class Site(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids, self.links = set(), []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if 'id' in attrs:
            assert attrs['id'] not in self.ids, attrs['id']
            self.ids.add(attrs['id'])
        for key in ('href', 'src'):
            if key in attrs:
                self.links.append(attrs[key])

site = Site()
site.feed(Path('index.html').read_text())
for link in site.links:
    if link.startswith('#'):
        assert link[1:] in site.ids, link
    elif not link.startswith(('https://', 'mailto:')):
        assert Path(link).is_file(), link
assert Path('resume.pdf').read_bytes().startswith(b'%PDF-')
assert {'projects', 'performance', 'contact', 'experience', 'skills'} <= site.ids
print('Passed local links, page sections, unique IDs and PDF header checks.')
