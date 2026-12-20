# Website setup

This is the SHA-1 Git repository for the public Naim UnitiServe Preservation Project.

## GitHub Pages

1. Open **Settings → Pages** for this repository.
2. Set **Build and deployment → Source** to **GitHub Actions**.
3. Pushes to `main` trigger `.github/workflows/pages.yml`.
4. Expected website URL: https://babern1.github.io/NaimUnitiServePreservation/

The workflow uses the standard `actions/checkout@v4` process appropriate for a SHA-1 repository.

## Local development

With Node.js 24 or later:

```sh
npm install
npm run dev
npm run build
```

## Preservation and migration note

The former `Babern1/UnitiServePreservation` repository was not accessible when this repository was populated. These articles and site pages were reconstructed from previously inspected content and recorded findings rather than copied byte-for-byte. Prior Git commit history was not migrated.

The public scope is original UnitiServe hardware, its maintenance and preservation. No proprietary firmware, software, disk images, alternative-platform migration research, or unlicensed third-party photographs are included.
