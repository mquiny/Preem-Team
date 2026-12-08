---
title: Issue Archive
description: Live view of closed GitHub issues for the Preem Team collection.
---

# ISSUE ARCHIVE // RESOLVED NETWATCH LOGS

> `> CONNECTING TO github.com/mquiny/Preem-Team...`
> `> STREAM STATUS: CLOSED CASES`

A live feed of **closed** GitHub Issues for the Preem Team collection,
bugs that have already been fixed, answered, or otherwise resolved. Check
here if you want to see whether your issue was already dealt with.

!!! info "How this works"
    The same [`scripts/sync-issues.js`](https://github.com/mquiny/Preem-Team/blob/main/scripts/sync-issues.js)
    that powers the [**Issue Viewer**](issue_viewer.md) rewrites this table
    on every sync too. The moment an issue is closed on GitHub, it moves
    off the live Issue Viewer and appears here instead, reopen it on
    GitHub and it moves straight back.

    This is a live snapshot of GitHub's own issue state, not a permanent
    historical log, it holds the 50 most recently updated closed issues,
    so a very old closed issue that nobody's touched in a while will
    eventually roll off as newer ones close. The issue itself always still
    exists on [GitHub](https://github.com/mquiny/Preem-Team/issues?q=is%3Aissue+is%3Aclosed).

<div class="pt-issue-viewer" data-pt-issue-viewer markdown="1">

<div class="pt-issue-toolbar" data-pt-issue-toolbar>
<input type="search" class="pt-issue-search" data-pt-issue-search placeholder="Search issues…" aria-label="Search issues">
<div class="pt-issue-filters" data-pt-issue-filters hidden></div>
</div>

<!--
  scripts/sync-issues.js writes between the two markers below on every
  sync. Do not hand-edit content between BOT-INJECT:ISSUE-ARCHIVE-TABLE:START
  and BOT-INJECT:ISSUE-ARCHIVE-TABLE:END, it will be overwritten on the
  next sync.
-->

<!-- BOT-INJECT:ISSUE-ARCHIVE-TABLE:START -->

**Last synced:** `2026-12-08 21:48 UTC`

| Status | Issue | Labels | Opened | Closed | Comments |
|---|---|---|---|---|---|
| <span class="pt-chip pt-chip--resolved">Resolved</span> | [preem edition 2.5 flatline even after restart and been installed by instructions on fresh game](https://github.com/mquiny/Preem-Team/issues/9) | `Mod Author Issue` | `2026-11-20` | `2026-12-08` | 1 |
| <span class="pt-chip pt-chip--resolved">Resolved</span> | [Crash on headshot](https://github.com/mquiny/Preem-Team/issues/8) | `Mod Issue` | `2026-09-11` | `2026-09-20` | 1 |
| <span class="pt-chip pt-chip--resolved">Resolved</span> | [Test Log](https://github.com/mquiny/Preem-Team/issues/7) | `Mod Issue` | `2026-09-05` | `2026-09-06` | 0 |

<!-- BOT-INJECT:ISSUE-ARCHIVE-TABLE:END -->

</div>

Looking for something still open? Head back to the [**Issue Viewer**](issue_viewer.md).

<div class="pt-flavor">
"Closed doesn't mean forgotten. It means someone already won that fight." - Issue triage team
</div>
