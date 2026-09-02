# biteandbench contribution guide

* See @README.md for what the project is about.
* Use Jujutsu VCS instead of git. Use the jj-commit skill when committing.
* flake.nix is used to manage dependencies.

## Frontend

* The frontend is a Bun/Expo project inside biteandbench-frontend/.
* Common styles live inside biteandbench-frontend/src/styles/*. Component-specific styles stay in the same file.
* Use and create generic components inside biteandbench-frontend/src/components/*.
* Run `bun fmt` and `bun lint` before committing.
