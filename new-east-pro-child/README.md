# New East Film Symposium — Pro child theme

This theme extends **Themeco Pro**. Its `Template: pro` header requires the Pro parent theme to be installed. It is NOT a stand-alone block theme.

## Safe workflow
1. Confirm backups/rollback and obtain Maria/admin approval before activating or uploading to staging.
2. Keep the staging site separate from the public/live site.
3. Manage this child theme's CSS, JavaScript, and PHP in a private GitHub repository.
4. Upload a ZIP containing the `new-east-pro-child` directory through WordPress > Appearance > Themes > Add Theme > Upload Theme (if permitted). Install first; activate only after a backup and test plan.
5. Do not edit the Pro parent theme or other installed plugins.
6. Cornerstone content, headers, footers, and layouts are stored in WordPress, not in this Git repo. Export `.tco` templates separately and keep a backup of the database/media.
7. Keep private university credentials, unpublished video/media, database files, and secrets out of the Git repo.

## Files
- `style.css`: theme identity and scoped CSS
- `functions.php`: loads CSS and JavaScript via WordPress enqueue APIs
- `assets/js/main.js`: blank JavaScript entrypoint for interactive features

## Development approach
Build the approved homepage as a new **draft** page using Cornerstone, using unique classes like `new-east-home` so CSS and JS can target that layout. Avoid modifying shared headers, live homepage assignments, or global navigation without explicit approval.

## Important
The parent Pro theme is commercial software and is **not** included. Local development requires an authorized Pro installation/license. This scaffold makes no content or layout changes until you add styles or scripts and activate it.
