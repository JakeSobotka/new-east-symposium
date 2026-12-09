# Final demo and handoff — New East Film Symposium

## Links
- [Live prototype](https://jakesobotka.github.io/new-east-symposium/)
- [Source repository](https://github.com/JakeSobotka/new-east-symposium)
- [Client-reviewed Figma Flow 6](https://www.figma.com/design/BIwnqpM7kn9VMuX3LHVf5p/New-Symosium?node-id=360-1031)

## Visitor guide
- **Home:** learn about the symposium, expand the About / Our Work / History cards, browse sample featured programming, and select dates in the weekly calendar.
- **Photos:** browse three historic photo collections; select a photograph to enlarge it. Use the previous/next controls or arrow keys; Escape closes the viewer.
- **Resources:** explore film collections, readings, faculty and campus partner links.
- **Cinema at Pitt:** open the shared dropdown to reach partner film programs.
- **Past Symposia:** search by year or theme, filter by decade, change sort order, and follow historical records to the original Pitt site. Clear a search or select All to return to the full list.

## Demonstration sequence
1. Homepage and title: show the introduction and explicitly note that 2027 programming is illustrative.
2. Expand and close an information card; show featured programming and select a calendar day.
3. Open Past Symposia, search for 2024, clear the search, choose a decade and change sort order.
4. Open Photos and enlarge a photograph if the source is reachable.
5. Show Resources, Cinema at Pitt and the shared footer.

## Maintain and deploy
The static HTML, CSS, JavaScript and local image assets are in `new-east-site/`. From that directory, run `python -m http.server 8000` and open http://localhost:8000. Updates to `main` trigger the GitHub Actions Pages workflow, which publishes this directory. Check the Actions tab for successful deployment and then test the public URL in a private browser window. The separate WordPress child theme is not the deployed site.

Before production use, confirm programming with the client, verify all external URLs and photo permissions, replace illustrative artwork with approved archival materials where appropriate, and coordinate integration into Pitt's WordPress environment. External historical resources and images may be unavailable independently of the prototype.

## Pre-demo verification
- Load all four pages without being signed into GitHub.
- Expand/close cards; change calendar days; verify boundary arrows.
- Open the Cinema at Pitt menu by click and close with Escape.
- Search the archive, combine search and decade filters, reset an empty result and sort.
- Test photo enlargement and keyboard controls, or check the unavailable-image message if a source fails.
- Check a mobile-width viewport and keyboard tab order.
- Download a repository ZIP as a backup; extract it and test a local server. Remote photos and external destinations still need network access.

This is a functional student prototype, not the official Pitt production site. The client gave positive feedback on the reviewed interactive version. Do not present tentative dates as a confirmed schedule.
