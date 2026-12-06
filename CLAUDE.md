# CLAUDE.md

we-desktop: the desktop store (Electron). `README.md` is the user and
build guide; `STRUCTURE.md` is this repo's map — layers, the tree, every pattern
in use, naming and type rules — read it before adding anything:

@STRUCTURE.md

The rules shared with the other WarpEngine TypeScript tools are the
`typescript/layered` styleguide of the ttg plugin (tools/ttg-marketplace),
switched on in `.styleguide.json`. `make check` (typecheck, lint, tests) is the gate.

## Public repository: no personal information

Treat this repository as public: it may be published at any time. Take extra care that nothing personal or
private goes into it: every file, notes included, code comments, test data, asset metadata, branch and tag
names and commit messages.

- No real names of people (the author is credited only as in the project's metadata and licence; refer to others
  by role), no personal email addresses, no other contact details.
- Nothing about accounts, logins, passwords, tokens or keys, not even their state, and nothing about private
  infrastructure (servers, addresses, ports, other private projects).
- No paths from anyone's machine (home directories, temporary or scratch directories), host or container names.
- Nothing about environments outside this repository and its code: what is installed or set up on someone's
  machine, what a server or service allows, who has to activate or configure what, how publishing or access is
  arranged, working sessions and their files. Write only what a stranger with a clone can use: the code, the
  tools in the repo, public toolchain versions, and measurements with a method they can repeat.
- Nothing about what has to be done, fixed or cleaned up on someone's computer or accounts (installs,
  restarts, container rebuilds, killing processes, deleting files, local workarounds). Tell the person
  directly; it does not go into the repository.
- No recordings of a person's voice, photos or other personal files without the owner's explicit OK.
- Commit with a git identity you're happy to publish.
- Read the diff and the commit message with this in mind before every commit. If unsure whether something is
  private, leave it out and ask. Pushing is publishing: history keeps what a later commit removes.
- Personal information that did get in is removed; ask before rewriting git history or force-pushing.
