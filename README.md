# Obsidian Black Screen Renderer Crash Fix

Windows üzerinde büyük ve yapısal olarak yoğun Markdown dosyaları indekslenirken Obsidian renderer sürecinin kapanmasıyla oluşan siyah ekran için anonimleştirilmiş kök neden analizi ve veri kayıpsız çözüm.

## Canlı makale

- [Türkçe](https://baranseren.github.io/obsidian-black-screen-renderer-crash-fix/)
- [English](https://baranseren.github.io/obsidian-black-screen-renderer-crash-fix/en/)

## Kısa sonuç

Ana Obsidian süreci ayakta kalırken <code>--type=renderer</code> süreci, binlerce başlık ve wikilink içeren büyük Markdown arşivlerinin metadata indekslenmesi sırasında kapanıyordu. Yoğun 10 dosya, byte-exact asılları korunarak en fazla 384 KB büyüklüğünde 50 parçaya ayrıldı. Düzeltme sonrası renderer aynı PID ile 90 saniyelik kabul testini geçti.

## Repository contents

| Path | Purpose |
|---|---|
| `index.html` | Full Turkish article |
| `en/index.html` | Full English article |
| `assets/style.css` | Shared responsive and print styling |
| `assets/site.js` | Reading progress, link copy, and print controls |
| `robots.txt` | Search crawler policy |
| `sitemap.xml` | Turkish and English canonical URL map |

## Privacy

The published case is anonymized. Usernames, computer names, vault names, original filenames, absolute paths, credentials, and private note content are not included.
