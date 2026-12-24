# Components

This library includes components for Angular, based on Angular Material: a table, dialogs, a loading button, a renderer for Strapi rich text and helpers for enums.

- [Documentation](projects/components/README.md)
- [Demo](https://bolzplatzarena.github.io/Components/browser/)
- [Changelog](CHANGELOG.md)

## Development

```
npm ci
npm run build           # library and demo
npm start               # demo, needs a built library
npm run test-component
npm run lint
```

## Publishing

Push a tag that matches the version in `projects/components/package.json` (for example `0.22.3`).
The `Publish to npm` workflow builds, tests and lints the library and publishes it via npm trusted publishing.
