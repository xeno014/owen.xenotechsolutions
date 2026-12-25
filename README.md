# Owen Lourd L. Ravina: portfolio

IT and systems development by Owen Lourd L. Ravina, South Cotabato, Philippines: networks, systems integration, software and automation.

**[Open the portfolio](https://owen-xenotechsolutions.pages.dev/)**

## Projects

| Project | Status | Documentation | Demo | Code |
|---|---|---|---|---|
| Xeno PisoNet Manager | Live in 5 branches | [Preview](https://owen-xenotechsolutions.pages.dev/pisonet) | [Video](https://owen-xenotechsolutions.pages.dev/pisonet) | Private |
| XenoWiFi Vendo OS | Being built | [Preview](https://owen-xenotechsolutions.pages.dev/#wifi) | [Video](https://owen-xenotechsolutions.pages.dev/#wifi) | Private |
| XenoTech IP Monitor | Tested by me | [README](https://github.com/xeno014/xnetwork.monitoring#readme) | [Video](https://owen-xenotechsolutions.pages.dev/#homelab) | [Public](https://github.com/xeno014/xnetwork.monitoring) |
| XenoMedia | Being built | [About it](https://owen-xenotechsolutions.pages.dev/#homelab) | [Trailer](https://owen-xenotechsolutions.pages.dev/#homelab) | Private |
| Xeno Wireless Security Lab | Being built | [About it](https://owen-xenotechsolutions.pages.dev/#homelab) | [Trailer](https://owen-xenotechsolutions.pages.dev/#homelab) | Private |

The code and technical details of my products are private. If you want to know more, [ask me](https://owen-xenotechsolutions.pages.dev/#contact).

Hiring? [Download my general resume](https://owen-xenotechsolutions.pages.dev/resume), or ask for one made for your job.

Reviewing my work? Start with [how my systems are built and tested](https://owen-xenotechsolutions.pages.dev/engineering): a simplified architecture and database, a [sample API](docs/sample-api.yaml), a test report and three problems I solved.

## Change this site

Plain HTML, CSS and JavaScript. There is no build step: open `index.html` to view it.

| Change | File |
|---|---|
| Email and Facebook buttons | `js/contact-details.js` |
| Text and projects | `index.html` |
| PisoNet preview | `pisonet.html` |
| Preview videos and covers | `video/` and `js/video.js` |
| Engineering page | `engineering.html` and `docs/sample-api.yaml` |
| Resume page | `resume.html`, `js/request.js` and `files/` |
| Colors and layout | `css/style.css` |
| Light and dark mode | `js/theme.js` and `css/style.css` |
| Design rules | `DESIGN.md` |

## Publish

Each push to `main` updates both sites:

- Main address: https://owen-xenotechsolutions.pages.dev/ (Cloudflare Pages)
- Second copy: https://xeno014.github.io/owen.xenotechsolutions/ (GitHub Pages)

Both copies tell Google that the Cloudflare address is the main one.

## Help Google find it

1. Open Google Search Console and add the site address as a **URL prefix** property.
2. Choose the **HTML tag** check, and paste the tag into the `<head>` of `index.html`.
3. Submit `sitemap.xml`.

Keep `google6df991a456274427.html` and the `google-site-verification` tag in `index.html`. Google checks them again from time to time.

A new sitemap can show "Couldn't fetch" at first. Wait a day or more, then look again.

If the site address changes, update it in the `<head>` of the four pages and in `sitemap.xml`.

Some projects on this site are LLM-assisted. I verify the code and every database myself.

The font is Mona Sans, under the license in `fonts/OFL.txt`.
