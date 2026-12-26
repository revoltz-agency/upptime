# Revoltz HTTP monitoring

Two read-only workflows share the same seven targets.

| Workflow | Schedule (UTC) | Hosts |
| --- | --- | --- |
| [Render checks](https://github.com/revoltz-agency/upptime/actions/workflows/render.yml) | Hourly at minute 17 | dinetap.revoltz.cc, dinetap-by-revoltz.onrender.com, clinictap.revoltz.cc, clinictap.onrender.com, revoltz-outreach-hub.onrender.com |
| [GitHub Pages checks](https://github.com/revoltz-agency/upptime/actions/workflows/uptime.yml) | Every five minutes | revoltz.cc, revoltz-agency.github.io |

DineTap and ClinicTap each have a DNS alias pointing to the corresponding Render host. Both addresses run together to share a wake period. Only the two verified GitHub Pages hosts qualify for frequent checks. Recheck DNS and update the host list in check.js if hosting changes.

GitHub can delay or drop scheduled runs. Each run summary covers its own group. A green job means the checks finished, even if a site is down. No response bodies are published.

Each workflow reads [.upptimerc.yml](.upptimerc.yml) with strict HTTP 200 and no redirects. It uses the compiled [Upptime HTTP helper and dependencies](https://github.com/upptime/uptime-monitor/tree/17c74eaa2fc19ae2eb08c8d609a70d759a487f45/dist/helpers) in vendor/upptime under the [original MIT license](LICENSE.upptime). The local wrapper runs checks concurrently and omits the stock updater, which can create issues. The token has read-only contents access. No history pushes, incident issues, notifications or Pages deployment. GitHub account preferences govern GitHub's own workflow emails.

To pause, select Actions → the relevant workflow → Disable workflow. To test manually, select Run workflow on the default branch. Locally use Node 22, npm ci and either `node check.js render` or `node check.js pages`.

## Public GET snapshot

26 December 2026, around 16:04 UTC (workspace clock). These are individual observations without credentials or redirect following. Only HTTP 200 passes.

| Target | Result |
| --- | --- |
| dinetap.revoltz.cc | 200 |
| dinetap-by-revoltz.onrender.com | 200 |
| clinictap.onrender.com | 200 |
| clinictap.revoltz.cc | Unknown. Proxy rejected CONNECT with 403 before an origin response. Recheck from another network. |
| revoltz.cc | 200 |
| revoltz-outreach-hub.onrender.com | 502 twice. Render reported no-deploy on recheck. Verify deployment and routing. |
| revoltz-ai.github.io/revoltz-cinematic-preview/ | 404. Historical address. The current preview is on revoltz-agency.github.io. |

A working Outreach Hub PIN screen is healthy. Never enter a PIN or sign in. A 200 alone cannot confirm the screen renders, establish that menu items loaded, or detect transient error flashes. Check those separately in a browser with public or synthetic content only.

## Render cold starts

The reference workflow uses uptime-monitor v1.46.5. Its [status check](https://github.com/upptime/uptime-monitor/blob/v1.46.5/src/update.ts) retries a failed HTTP check after 2 seconds and again after another 10 seconds. The separate [curl helper](https://github.com/upptime/uptime-monitor/blob/v1.46.5/src/helpers/request.ts) uses per-site maxRetries (default 3 total attempts) for transient failures with no HTTP response, with 1 and 2 second waits. Increasing that value will not extend retries for a 502.

Leave defaults initially. If measured starts exceed the 60 second total timeout, consider per-site requestTimeout of 90 seconds. connectTimeout defaults to 30 seconds for connection setup. Slow responses can still be degraded above maxResponseTime (default 60000 milliseconds). Global delay spaces sites, not retries. Longer checks can cost more runner time. Retest after warm-up and keep the initial failure on record.

## Usage

Standard GitHub-hosted Linux runners are [free for public repositories](https://docs.github.com/en/billing/concepts/product-billing/github-actions). Review usage before changing visibility. The two schedules together request 9,360 runs per 30 days.

[Render Free](https://render.com/docs/free) web services sleep after 15 idle minutes. At one 15-minute wake period per hour, monitoring alone would use about 180 hours per service in 30 days. Two services sharing a workspace would use about 360 of 750 hours. Cold starts, retries, other traffic and other services can increase usage. Exhaustion can suspend services.
