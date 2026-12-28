# Hentian Terakhir

Teater muzikal dua babak (kira-kira 1 jam 55 minit). Bahasa Melayu, Tamil, Mandarin dan Inggeris.

| Folder | Isi |
| --- | --- |
| `pdf/` | Naskah penuh dan Buku Vokal |
| `naskah/` | Sumber naskah, lirik, kord dan melodi |
| `midi/` | Setiap lagu dalam MIDI, untuk pengarah muzik |
| `alat/` | Skrip yang menghasilkan muzik, buku dan laman latihan |

MP3 tidak disimpan di sini kerana saiznya. Bina semula dengan:

```
cd alat
python muzik.py <folder-mp3>
python buku.py <folder-mp3> <folder-buku>
node pdf.cjs <folder-buku>/buku.html ../pdf/Hentian-Terakhir-Naskah.pdf
python lembaran.py <folder-buku>
```

Perlu: fluidsynth, musescore-general-soundfont, lilypond, ffmpeg, fonts-noto-core, fonts-noto-cjk, dan pakej Python mido, numpy, scipy, pyloudnorm, soundfile.
