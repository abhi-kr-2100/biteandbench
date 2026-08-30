# biteandbench contribution guide

* See @README.md for what the project is about.
* Use Jujutsu VCS instead of git. Use the jj-commit skill when committing.
* flake.nix is used to manage dependencies.

## Frontend

* The frontend exists at biteandbench-frontend/ directory.
* It uses Bun with Expo/React Native.
* Add, edit, and use styles from biteandbench-frontend/src/styles/*.
* If a style is very specific, don't add it to biteandbench-frontend/src/styles/*.
* Run `bun fmt` and `bun lint` before committing.
