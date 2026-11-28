# highlightjs-euphoria &middot; [![GitHub license](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/exercism/highlightjs-euphoria/blob/main/LICENSE) [![npm version](https://img.shields.io/npm/v/@exercism/highlightjs-euphoria.svg?style=flat)](https://www.npmjs.com/package/@exercism/highlightjs-euphoria)

This repository contains a highlightjs plugin for the [Euphoria language](https://openeuphoria.org/) (OpenEuphoria 4).
It registers the language as `euphoria`, with the aliases `openeuphoria` and `eu`.

The keyword and built-in routine lists come from OpenEuphoria's [`include/euphoria/keywords.e`](https://github.com/OpenEuphoria/euphoria/blob/master/include/euphoria/keywords.e).
The grammar uses no regex lookbehind, so it works in every browser that highlight.js supports.

## Installation

To install the package, run:

```shell
npm install @exercism/highlightjs-euphoria
```

Then register the language:

```javascript
import hljs from "highlight.js";
import hljsDefineEuphoria from "@exercism/highlightjs-euphoria";

hljs.registerLanguage("euphoria", hljsDefineEuphoria);
```

## Tests

To run the tests, run:

```shell
bun test
```

The tests in `test/markup/` compare the HTML for each `.txt` file with its `.expected` file.
Some of them are example solutions from the [Euphoria track](https://github.com/exercism/euphoria).

To render every example solution in a checkout of the Euphoria track, run:

```shell
bin/render-examples ../euphoria
```

It prints each token as `«scope|text»`, so mis-highlighting is easy to spot.

## Publish on NPM

To publish the package, run:

```shell
bun publish
```

## Local development

First, install the dependencies:

```shell
bun install
```

Then run:

```shell
bun dev
```

This will start a [Vite dev server](https://vite.dev/) that contains some Euphoria code and some highlighted text.
