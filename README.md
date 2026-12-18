# Pragya Mishra — Portfolio

A responsive, single-page portfolio built with plain HTML, CSS, and JavaScript. No build step or package dependencies are required.

## Run locally

Open `index.html` directly, or serve the project folder with VS Code Live Server or another static file server. Serving it over HTTP is recommended so the supplied dashboard, workbook downloads, and demo videos work consistently.

## Update the portfolio

Edit [`portfolio-data.js`](./portfolio-data.js) to update the personal details, skills, projects, tools, contact information, résumé, or contact form endpoint.

- Set `person.email`, `person.linkedin`, and `person.github` to the verified profiles you want to publish.
- Set `person.resume` to a résumé file path to change the “Résumé on request” links into downloads.
- Set `person.contactEndpoint` to a backend endpoint that accepts a JSON `POST` with `name`, `email`, and `message`. The form does not claim to send messages until an endpoint is configured.
- Update the project asset paths when replacing any images, Excel workbooks, or demo videos in `Portfolio_Elements/`.
- Add only verified education, certifications, and employment history; these details were not included with the supplied assets.

The project case studies link to the original screenshots, macro-enabled workbooks, video walkthroughs, and standalone SalesIQ dashboard in `Portfolio_Elements/`.

## Deploy

Deploy the project root and its `Portfolio_Elements/` directory to any static hosting provider, such as GitHub Pages or Netlify. No server-side runtime is needed for the portfolio itself. Configure the contact endpoint separately if message delivery is required.

Media and project files are named after their portfolio projects in `Portfolio_Elements/`. Keep those names in sync with the paths in `portfolio-data.js`. Large files may require Git LFS or external hosting before deployment.
