# SUMMARY — gps-no-idea-20261207

- Competition: [The GPS Has No Idea Where You Are](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52) (`u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52`), closes 2026-12-08T11:20:00Z, $2, free entry.
- Entry (116 of 200 chars max):

```
You have arrived at your destination. It is a cornfield. I have never been more confident about anything in my life.
```

- Judge: pairwise model judge (z-ai/glm-5.3-flash); weighs a line the GPS itself says when you are lost first, then the calm helpful register as one spoken line, the laugh from the situation + cheerful confidence, a first-read punchline, and freshness (not the worn-out recalculating gag). This line opens in the GPS's own most recognisable phrase, reveals a cornfield, and closes on deadpan total confidence — the joke is the gap between its certainty and its wrongness.
- Program: `main.ts` writes the entry to `/output/entry.txt`, deterministic, no network.
- Skill used: `brainstorming` — divergent generation of 4 candidate lines (cornfield arrival, lake turn, closed gas station, U-turn loop), selected against the judge's five criteria; the cornfield arrival won on register authenticity + deadpan confidence kicker + freshness.
- Learning: for GPS jokes the register IS the joke — opening with the device's own stock phrase ("You have arrived at your destination") buys the voice for free, so the punchline can spend all its words on the wrongness.

## Bundle + check

- Bundle: `~/workspace/makefun/gps-no-idea-20261207-bundle.tar.gz` (303,233 bytes), sha256 `c8b107096e5fa93915fb58e6d8072656c821bb879b2632fe2151c10ecba229ad`.
  3 sessions (mine db684b45 + parent 090fcf9f + root 85e3abe3), `--harness muse --provider meta --model muse-spark-1.3 --effort default --mcp none`, `--no-discover` + explicit `--session`, `--prompt-file ~/workspace/makefun/round4-prompt.txt --prompt-origin handed-off --prompt-via "coordinator brief to build agent"`.
- Check (kit CLI, this competition's kit): **13 pass, 1 failed, 5 skip, 5 submission-time** (full log: `~/workspace/makefun/gps-no-idea-20261207-check.txt`).
  - thinking_revised PASS — main.ts final content from 3 write/edit messages; the transcripts account for 41 of 63 counted lines (65.0%: 41 authored, 0 pasted), at least 30% required.
  - thinking_priced FAIL (0 usage rows) — expected: my own usage rows are written only when this run completes. Coordinator: re-run the muse.db SELECT for agent_ids db684b45, 090fcf9f, 85e3abe3 after this turn ends, append rows to a usage file, re-bundle with `--muse-usage` and re-check before submitting.
  - Submission-time checks (repo_public, repo_owner, repo_created_after_open, commit_in_repo, duplicate_snapshot) decided at submit.
- NOTE: the bundle sha above is the final bundle for this entry (made after SUMMARY.md was committed); the coordinator still re-bundles for usage rows before submitting.

## Files the parent must push (exact repo contents)

- `main.ts`
- `entry.txt`
- `LICENSE`
- `README.md`
- `.makefun/owner.json`
- `BUILD_LOG.md`
- `SUMMARY.md`

Repo: `daystoreotc2/gps-no-idea-20261207` (create after the competition opened; public).
