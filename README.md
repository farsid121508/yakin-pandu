# Yakin Pandu @ Car Rental

Landing page satu halaman. HTML, CSS dan JavaScript biasa, tak perlu install atau build apa apa.

## Upload to GitHub

1. Create a new repository on GitHub.
2. Unzip the file on your computer.
3. In the repository, choose **Add file**, then **Upload files**.
4. Drag in everything inside the folder: `index.html`, `README.md`, and the `css`, `js`, `images` and `fonts` folders. Then commit.
5. Go to **Settings**, then **Pages**. Under Branch choose `main` and `/ (root)`, then save.
6. GitHub shows the review link on the same page after a short wait.

## What to edit

1. **Car price:** in `index.html`, find the car and change both `data-harga` and the RM price on that card. The showroom, meter and form update by themselves.
2. **Main WhatsApp number:** change `WA_UTAMA` in `js/main.js`, and replace `60168308949` everywhere in `index.html`.
3. **Second WhatsApp number:** replace `60168234108` in `index.html` (footer).
4. **Add a car:** copy one `<li class="unit">` block, give it a new `data-id`, then add `images/cars/ID.webp` and `images/cars/ID_kecil.webp`. Update the number 15 in the text.
5. **Share image:** once the domain is ready, change `og:image` in `index.html` to the full address.
