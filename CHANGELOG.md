3.1.1 / 2026-12-27
------------------

- Security: fixed quadratic processing time for emoji and shortcuts across text tokens.


3.1.0 / 2026-07-22
------------------

- Replace `md.utils.assign` and `md.utils.has` with native equivalents (for
  compatibility with markdown-it 15).
- Fix npm package metadata.
- Dev dependencies and CI cleanup.


3.0.0 / 2023-12-07
------------------

- Breaking: changed exports. See README.
- Rewrite to ESM.
- Remove `dist/` from repo (build on package publish).


2.0.2 / 2022-04-22
------------------

- Updated `dist` build, missed in previous release.


2.0.1 / 2022-04-22
------------------

- Emojis can now be escaped (e.g. `\:)`) with markdown-it@13 and above.


2.0.0 / 2020-10-15
------------------

- Update emojis db.
- Added `bare.js` with zero config.
- istanbul => nyc
- browserify => rollup.js
- Dev deps bump & cleanup.
- Configs cleanup


1.4.0 / 2017-06-20
------------------

- Emoji list update (full set only).


1.3.0 / 2016-10-04
------------------

- Emoji lists update.
- Don't miss emojis with variation chars after.
- Filter emojis with fake names ("uXXXX").


1.2.0 / 2016-05-27
------------------

- Don't apply replacements in auto-generated links.
- More strong restrictions for aliaces - don't allow letters before and after.


1.1.1 / 2016-03-24
------------------

- Fixed shortcuts for `>:(` and `>:-(`.


1.1.0 / 2015-08-13
------------------

- Fixed improper names mapping.


1.0.0 / 2015-03-12
------------------

- Markdown-it 4.0.0 support. Use previous version for 2.x-3.x.


0.1.3 / 2014-12-28
------------------

- Removed conflicting shortcuts :/ & :\ until logic improved


0.1.2 / 2014-12-24
------------------

- Updated emoticon shortcuts


0.1.1 / 2014-12-23
------------------

- Updated twemoji instructions.
- Minor code & tests cleanup.


0.1.0 / 2014-12-22
------------------

- First release.
