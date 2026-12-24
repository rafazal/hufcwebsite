# Photos (`public/media/`)

Every photo of people on the site (gallery albums, home carousel, page photos,
board headshots) lives in `public/media/`. That folder is ignored by Git on
purpose: the photos never go into the repository.

- **Local development:** keep the photos in `public/media/` on your machine.
  `npm run dev` serves them at `/media/...` like any other public file.
- **Production:** the photos are uploaded to the `media/` folder of the site's
  S3 bucket in a separate step. The CI pipeline deploys code only and never
  touches `media/`.
- **Master copies:** the original photos are kept in the club's Google Drive.
  Strip location data (EXIF/GPS) before adding a photo here.

Logos, icons and the favicon are not photos of people and stay in
`public/images/`, which is tracked.
