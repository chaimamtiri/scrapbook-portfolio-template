<div align="center">

<img src="public/banner.png" alt="Scrapbook Portfolio" width="100%">

A portfolio template with pastel folders, Polaroid-style project cards and a local visual editor.

![React](https://img.shields.io/badge/React-19-B9CCDB?style=flat-square&logo=react&logoColor=271E1D)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-EDBBC2?style=flat-square&logo=typescript&logoColor=271E1D)
![Vite](https://img.shields.io/badge/Vite-8-F2D89E?style=flat-square&logo=vite&logoColor=271E1D)
![Node.js](https://img.shields.io/badge/Node.js-24-C1CEAF?style=flat-square&logo=nodedotjs&logoColor=271E1D)

[**🌐 Live Demo**](https://chaimamtiri.github.io/scrapbook-portfolio-template/) · [**✨ Use this template**](https://github.com/chaimamtiri/scrapbook-portfolio-template/generate) · [**📖 Documentation**](#quick-start)

</div>

## Preview

### Desktop

Browse the sample projects by technology or switch from the card grid to a list.

[![Desktop portfolio showing pastel folder tabs and three project cards](docs/preview/desktop.webp)](https://chaimamtiri.github.io/scrapbook-portfolio-template/)

### Mobile and visual editor

<p align="center">
  <a href="docs/preview/mobile.webp"><img src="docs/preview/mobile.webp" width="30%" alt="Mobile layout with the first project and technology filters"></a>
  <a href="docs/preview/editor.webp"><img src="docs/preview/editor.webp" width="63%" alt="Local project editor showing the description, technology tags, five cover choices and draft option"></a>
</p>

The mobile layout stacks the cards in one column. To open the editor on your computer, run `npm run dev`, select **Personnaliser** and click the pencil beside a project. The [live demo](https://chaimamtiri.github.io/scrapbook-portfolio-template/) is read-only.

## What you can create

The live demo features a fictional profile and five sample projects. Your copy starts blank. The demo workflow runs only in the original repository.

Give each project a cover, a short story, a list of technologies and a link to the code or demo. Visitors can filter projects by technology, switch between grid and list views, and explore your profile, background and contact details.

The editor runs on your computer. Once the project is running, you can update all your content without editing code. The interface is in French, and you can write your content in any language.

## Quick start

1. Select **Use this template** on GitHub and create your own repository.
2. Clone your new repository or download and extract its ZIP.
3. Install [Node.js](https://nodejs.org/) 24 LTS. Open a terminal in the folder containing `package.json`.
4. Run the following commands.

```sh
npm ci
npm run dev
```

Open the **127.0.0.1** address printed by Vite, usually [http://127.0.0.1:5173](http://127.0.0.1:5173). Keep the terminal open while editing. Press **Ctrl+C** to stop the server.

## Customize your portfolio

| In the editor | What to do |
| --- | --- |
| **Personnaliser → Modifier mon profil** | Replace the sample photo and text. Add your bio, background and optional contact links. |
| **Personnaliser → Ajouter un projet** | Enter a title and description. Separate technologies with commas, such as `React, TypeScript`. |
| **Image de couverture** | Choose one of five illustrations or upload your own image. |
| **Garder en brouillon** | Keep an unfinished project local until you are ready to show it. |
| **Enregistrer** | Save changes to files on your computer. |

Use the pencil icon to edit a project or the trash icon to remove it. To publish a draft in your next build, edit it, clear **Garder en brouillon** and save.

> [!IMPORTANT]
> Everything in `portfolio.json` and `public/` can be seen by visitors. Only include information you want to share. Drafts are stored in `.drafts.json`, which Git ignores. Back up that file privately if you move computers. Moving a previously published project to drafts does not erase its Git history.

## Build for visitors

```sh
npm test
npm run build
npm run preview
```

Open the preview address shown in your terminal. The visitor version has no editing controls. To change your content, return to `npm run dev`.

The build produces a static site in `dist/`. Deploy the contents of that folder to a static host. If your host builds directly from Git, use `npm ci` to install dependencies, `npm run build` to build, and `dist` as the output directory. Saving locally does not update a live site. Rebuild and redeploy after changes.

## Project files

| Path | Purpose |
| --- | --- |
| [portfolio.json](portfolio.json) | Profile, visible projects and uploaded images |
| [public/](public/) | Built-in cover illustrations, photos and textures |
| [src/main.tsx](src/main.tsx) | Portfolio views and editing forms |
| [src/globals.css](src/globals.css) | Color palette, typography and responsive layout |
| [vite.config.js](vite.config.js) | Local editing and file storage |
| [content.js](content.js) | Content validation and draft separation |
| [content.test.js](content.test.js) | Automated tests for content handling |

## Credits and license

Created by [Chaima Mtiri](https://github.com/chaimamtiri). The template uses [Lucide](https://lucide.dev/) icons and [Caveat](https://fontsource.org/fonts/caveat) and [DM Sans](https://fontsource.org/fonts/dm-sans) from Fontsource. The included cover illustrations were generated with AI.

See [LICENSE](LICENSE) for reuse terms.
