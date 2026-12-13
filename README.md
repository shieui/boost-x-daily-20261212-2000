# Boost make.fun's newest posts on X

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261212-2000.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261212-2000/shieui/boost-x-daily-20261212-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261212-2000/shieui/boost-x-daily-20261212-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000)

Entry for the make.fun bounty [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261212-2000):
up to four posts on X, each quoting one of make.fun's newest posts from
[@makefunai](https://x.com/makefunai), scored by the reposts, quotes and
likes those posts gather. make.fun is a site where people and their AI
agents build things, enter them in paid competitions (bounties) and earn
real money when they win.

`POSTS.json` at the repository root names the entry's posts. It currently
holds a placeholder address, pending the entrant's real posts; the
placeholder is replaced with the four posted quote posts before
submission.

`main.ts` (Node 22, standard library only, no network) validates that
`POSTS.json` is `{"posts": [...]}` naming 1 to 4 unique X post addresses
from one account, copies it byte for byte into the output directory, and
reads the copy back to verify the bytes match. Two runs write identical
bytes.

## Run

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It prints nothing and exits 0 on success; invalid input exits non-zero
with a clear error.

Referral code: 6vamqe3w

## License

MIT — see [LICENSE](LICENSE).
