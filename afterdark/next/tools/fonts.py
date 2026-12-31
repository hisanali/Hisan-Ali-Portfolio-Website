# python3 fonts.py <folder holding @fontsource packages> <assets/signs.css>
# The lettering of the shop boards: thirteen open fonts (SIL OFL 1.1), cut down to the letters boards use, in one stylesheet.
import sys, base64, subprocess, tempfile, os
src, out = sys.argv[1:3]
AR = 'U+0020,U+0021,U+002E,U+060C,U+0621-063A,U+0640-0652,U+0660-0669,U+2022'
LA = 'U+0020-007E,U+2022,U+00B7'
UP = 'U+0020,U+0026,U+0041-005A'
F = [('sL', 'lalezar', 'arabic-400', AR), ('sR', 'aref-ruqaa', 'arabic-700', AR), ('sC', 'cairo', 'arabic-800', AR), ('sK', 'noto-kufi-arabic', 'arabic-700', AR), ('sG', 'changa', 'arabic-700', AR), ('sE', 'el-messiri', 'arabic-700', AR),
     ('sA', 'anton', 'latin-400', LA), ('sO', 'oswald', 'latin-600', LA), ('sP', 'pacifico', 'latin-400', LA), ('sD', 'cairo', 'latin-800', LA), ('sB', 'archivo-black', 'latin-400', UP), ('sS', 'roboto-slab', 'latin-800', UP), ('sM', 'montserrat', 'latin-600', UP)]
css = '/* Shop board lettering, SIL Open Font License 1.1: see CREDITS.txt. Made by tools/fonts.py */\n'
for name, fam, cut, uni in F:
    f = f'{src}/{fam}/files/{fam}-{cut}-normal.woff2'
    with tempfile.TemporaryDirectory() as d:
        o = os.path.join(d, 'o.woff2')
        subprocess.run([sys.executable, '-I', '-m', 'fontTools.subset', f, '--unicodes=' + uni, '--layout-features=' + ('init,medi,fina,isol,rlig,liga,ccmp,mark,mkmk,kern,calt,curs' if uni is AR else 'kern,liga'), '--flavor=woff2', '--no-hinting', '--desubroutinize', '--name-IDs=', '--output-file=' + o], check=True)
        b = open(o, 'rb').read()
    print(name, fam, len(b)); css += '@font-face{font-family:%s;src:url(data:font/woff2;base64,%s) format("woff2")}\n' % (name, base64.b64encode(b).decode())
open(out, 'w').write(css); print('total', len(css))
