# Everything She Likes

A digital magazine website focusing on helping female and queer artists in the community. We share art created by the gays and the gals, and listen to their personal experiences through an artist's lens.

🌐 **Live Site**: [https://jnadal14.github.io/everything-she-likes/](https://jnadal14.github.io/everything-she-likes/)

📸 **Instagram**: [@everythingshelikes.mag](https://instagram.com/everythingshelikes.mag)

📰 **Substack**: [everythingshelikes.substack.com](https://everythingshelikes.substack.com)

---

## About

Everything She Likes is a magazine that publishes essays, interviews, and features exploring identity, art, culture, and what it means to exist as a woman or queer person in today's world.

**Founded by**: Bigé ([@bigeisawesome](https://instagram.com/bigeisawesome)) & Makena ([@makena.sebben](https://instagram.com/makena.sebben))

---

## Issues

| Issue | Title | Date |
|-------|-------|------|
| 001 | The Pieces We Keep: Rayna Fang | June 2025 |
| 002 | How to Eat A Woman | July 2025 |
| 003 | Under the Skin: Tiramisu Tattoo | August 2025 |
| 004 | Under the Influence | November 2025 |

---

## Tech Stack

This is a static website built with:

- **HTML5** — Semantic markup
- **CSS3** — Custom properties, Flexbox, Grid, responsive design
- **Vanilla JavaScript** — Mobile menu, scroll animations, cursor effects
- **Google Fonts** — Cormorant Garamond & Karla

No build tools or frameworks required.

---

## Project Structure

```
everything-she-likes/
├── index.html              # Homepage
├── article-001.html        # Issue 001
├── article-002.html        # Issue 002
├── article-003.html        # Issue 003
├── article-004.html        # Issue 004
├── styles.css              # Main stylesheet
├── article.css             # Article page styles
├── script.js               # JavaScript interactions
├── images/
│   ├── 001/                # Issue 001 images
│   ├── 002/                # Issue 002 images
│   ├── 003/                # Issue 003 images
│   └── 004/                # Issue 004 images
└── README.md
```

---

## Local Development

1. Clone the repository:
   ```bash
   git clone https://github.com/jnadal14/everything-she-likes.git
   cd everything-she-likes
   ```

2. Open in browser:
   ```bash
   open index.html
   ```
   
   Or use a local server:
   ```bash
   python3 -m http.server 8000
   # Then visit http://localhost:8000
   ```

---

## Deployment

This site is hosted on **GitHub Pages**. Any push to the `main` branch automatically deploys.

To deploy manually:
1. Go to repo Settings → Pages
2. Set Source to `main` branch, `/ (root)` folder
3. Save and wait for deployment

---

## Adding New Issues

1. Duplicate an existing article file (e.g., `article-004.html`)
2. Rename it to `article-005.html`
3. Update the content, title, and images
4. Add images to `images/005/`
5. Update `index.html`:
   - Add new issue card to the issues grid
   - Update the featured article section if needed
6. Update issue navigation in all article files

---

## License

© 2025 Everything She Likes. All rights reserved.

Content, images, and articles are property of Everything She Likes magazine and its contributors.

