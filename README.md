# mobile-app-architecture

State reducer for mobile loading, cancellation and out-of-order responses.

**Developer preview · MIT**

Use distinct request IDs from the screen coordinator. Rendering reads immutable state. The repository returns result events. Cancellation preserves the last visible data.

Use Node 22 or newer. The test file doubles as a runnable example.

## Check locally

```sh
node --test test.mjs
```

See [next steps](ROADMAP.md) and [contribution guidance](CONTRIBUTING.md).
