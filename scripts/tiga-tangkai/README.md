# How the Tiga Tangkai pictures are made

Everything is drawn by code: crops, fields, sheds and sacks, with no people or
animals. You need Python 3 with NumPy and Pillow, and Node 22 or later. Run from
the root of the repository:

```bash
mkdir -p /tmp/tiga-tangkai/fonts   # Vollkorn-700.ttf, Vollkorn-800.ttf, Asap-600.ttf and Asap-700.ttf from Google Fonts go here
python3 scripts/tiga-tangkai/label.py            # what is printed on the sacks
node scripts/tiga-tangkai/shapes.mjs 170000      # the same shapes the home page uses
python3 scripts/tiga-tangkai/stills.py padi      # then jagung, then lada
python3 scripts/tiga-tangkai/estates.py padi     # then jagung, then lada: the estates from above, as PNG
```
