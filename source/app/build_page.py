# Assemble the app page from its parts: head+styles+markup, astronomy math, star data, app code.
import sys
src = '/tmp/app3/src/'
hb = open(src + 'head_body.html', encoding='utf-8').read()
parts = [open(src + f, encoding='utf-8').read() for f in ('astro.js', 'sky_data.js', 'app.js')]
out = hb + ''.join('<script>' + p + '</script>\n' for p in parts) + '</body>\n</html>\n'
open('/tmp/app3/index.html', 'w', encoding='utf-8').write(out)
print('built /tmp/app3/index.html', len(out.encode('utf-8')), 'bytes')
