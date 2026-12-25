#!/usr/bin/env bash
# Downloads the four pairings' fonts (all SIL OFL) from github.com/google/fonts,
# subsets to Latin, and writes woff2 to fonts/woff2/<Family>__<weight>__<style>.woff2
# (the name the build reads). <weight> is one weight (static fonts) or a range
# like 400-800 (variable fonts, cut to that weight range).
# 0.0.20: variable fonts stay variable. One variable file is smaller than three or
# four pinned weights (all faces: ~418 KB -> ~300 KB) and every weight in its range
# is real, so a 500 or 525 body weight renders as asked, not snapped to 400/600.
# Sources (TTF) go to fonts/src/ and are gitignored; woff2 + licences are committed.
# Needs: curl, uv (uvx runs fonttools + brotli without installing them).
set -euo pipefail
cd "$(dirname "$0")/.."
RAW=https://raw.githubusercontent.com/google/fonts/main/ofl
SRC=fonts/src; OUT=fonts/woff2; LIC=fonts/licenses
mkdir -p "$SRC" "$OUT" "$LIC"

# Google Fonts' "latin" range + arrows (design §6).
UNICODES="U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2199,U+2212,U+2215,U+FEFF,U+FFFD"
FT="uvx --quiet --with brotli --from fonttools"

fetch() { # dir file
  [ -s "$SRC/$1/$2" ] || { mkdir -p "$SRC/$1"; curl -fsSL --globoff "$RAW/$1/$2" -o "$SRC/$1/$2"; }
}
licence() { # dir family
  curl -fsSL "$RAW/$1/OFL.txt" -o "$LIC/$2 - OFL.txt"
}
emit() { # ttf family weight style
  $FT pyftsubset "$1" --unicodes="$UNICODES" --flavor=woff2 --layout-features='*' --name-IDs='*' \
    --output-file="$OUT/$2__$3__$4.woff2"
}
variable_range() { # dir file family style axes-extra min max
  local dir=$1 file=$2 fam=$3 style=$4 extra=$5 lo=$6 hi=$7
  fetch "$dir" "$file"
  local tmp="$SRC/$dir/${fam// /_}-$lo-$hi-$style.ttf"
  $FT fonttools varLib.instancer -q "$SRC/$dir/$file" wght=$lo:$hi $extra -o "$tmp"
  emit "$tmp" "$fam" "$lo-$hi" "$style"
}
from_static() { # dir file family weight style
  fetch "$1" "$2"; emit "$SRC/$1/$2" "$3" "$4" "$5"
}

rm -f "$OUT"/*.woff2

# Weight ranges: 400 body up to 800 (bold over a 600 body; Obsidian bold = body + 200), italics included,
# so bold italic is real at every body weight.
variable_range atkinsonhyperlegiblenext 'AtkinsonHyperlegibleNext[wght].ttf'        'Atkinson Hyperlegible Next' normal '' 400 800
variable_range atkinsonhyperlegiblenext 'AtkinsonHyperlegibleNext-Italic[wght].ttf' 'Atkinson Hyperlegible Next' italic '' 400 800
variable_range atkinsonhyperlegiblemono 'AtkinsonHyperlegibleMono[wght].ttf'        'Atkinson Hyperlegible Mono' normal '' 400 800
variable_range atkinsonhyperlegiblemono 'AtkinsonHyperlegibleMono-Italic[wght].ttf' 'Atkinson Hyperlegible Mono' italic '' 400 800
variable_range jetbrainsmono 'JetBrainsMono[wght].ttf'        'JetBrains Mono' normal '' 400 800
variable_range jetbrainsmono 'JetBrainsMono-Italic[wght].ttf' 'JetBrains Mono' italic '' 400 800
# Inter: pin the optical-size axis to its display end for headings.
variable_range inter 'Inter[opsz,wght].ttf' 'Inter' normal 'opsz=28' 400 800

from_static poppins 'Poppins-Regular.ttf'   'Poppins' 400 normal
from_static poppins 'Poppins-Bold.ttf'      'Poppins' 700 normal
from_static poppins 'Poppins-ExtraBold.ttf' 'Poppins' 800 normal
from_static ibmplexmono 'IBMPlexMono-Regular.ttf'    'IBM Plex Mono' 400 normal
# 600 (0.0.25, #14): body weight of the 600 palettes; without it body drew at 700, the same as bold.
from_static ibmplexmono 'IBMPlexMono-SemiBold.ttf'   'IBM Plex Mono' 600 normal
from_static ibmplexmono 'IBMPlexMono-Bold.ttf'       'IBM Plex Mono' 700 normal
from_static ibmplexmono 'IBMPlexMono-Italic.ttf'     'IBM Plex Mono' 400 italic
from_static ibmplexmono 'IBMPlexMono-BoldItalic.ttf' 'IBM Plex Mono' 700 italic
# IBM Plex Mono's OFL reserves the name "Plex", and a subset is a modified version, so the
# embedded copy is renamed "EL Mono C" (file name AND name table). Licence fields are kept.
for f in "$OUT"/"IBM Plex Mono__"*.woff2; do
  $FT python scripts/rename-font.py "$f" "$OUT/EL Mono C__${f##*/IBM Plex Mono__}" "IBM Plex Mono" "EL Mono C" >/dev/null && rm "$f"
done

licence atkinsonhyperlegiblenext 'Atkinson Hyperlegible Next'
licence atkinsonhyperlegiblemono 'Atkinson Hyperlegible Mono'
licence poppins 'Poppins'
licence inter 'Inter'
licence jetbrainsmono 'JetBrains Mono'
licence ibmplexmono 'IBM Plex Mono'

ls -1 "$OUT" | wc -l | xargs echo "faces:"
du -ch "$OUT"/*.woff2 | tail -1
