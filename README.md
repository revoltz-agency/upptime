# Revoltz HTTP monitoring

[Upptime checks](https://github.com/revoltz-agency/upptime/actions/workflows/uptime.yml) runs on a five-minute schedule and on manual dispatch. GitHub can delay or drop scheduled runs. Open a run summary for all seven results. A green job means the checks finished, even if a site is down. No response bodies are published.

The workflow reads [.upptimerc.yml](.upptimerc.yml) with strict HTTP 200 and no redirects. It uses the compiled [Upptime HTTP helper and dependencies](https://github.com/upptime/uptime-monitor/tree/17c74eaa2fc19ae2eb08c8d609a70d759a487f45/dist/helpers) in vendor/upptime under the [original MIT license](LICENSE.upptime). The local wrapper runs checks concurrently and omits the stock updater, which can create issues. The token has read-only contents access. No history pushes, incident issues, notifications or Pages deployment. GitHub account preferences govern GitHub's own workflow emails.

To pause, select Actions → Upptime checks → Disable workflow. To test manually, select Run workflow on the default branch. Locally use Node 22, npm ci and node check.js.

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
| revoltz-ai.github.io/revoltz-cinematic-preview/ | 404. Verify the published path and owner. |

A working Outreach Hub PIN screen is healthy. Never enter a PIN or sign in. A 200 alone cannot confirm the screen renders, establish that menu items loaded, or detect transient error flashes. Check those separately in a browser with public or synthetic content only.

## Render cold starts

The reference workflow uses uptime-monitor v1.46.5. Its [status check](https://github.com/upptime/uptime-monitor/blob/v1.46.5/src/update.ts) retries a failed HTTP check after 2 seconds and again after another 10 seconds. The separate [curl helper](https://github.com/upptime/uptime-monitor/blob/v1.46.5/src/helpers/request.ts) uses per-site maxRetries (default 3 total attempts) for transient failures with no HTTP response, with 1 and 2 second waits. Increasing that value will not extend retries for a 502.

Leave defaults initially. If measured starts exceed the 60 second total timeout, consider per-site requestTimeout of 90 seconds. connectTimeout defaults to 30 seconds for connection setup. Slow responses can still be degraded above maxResponseTime (default 60000 milliseconds). Global delay spaces sites, not retries. Longer checks can cost more runner time. Retest after warm-up and keep the initial failure on record.

## Usage

Standard GitHub-hosted Linux runners are [free for public repositories](https://docs.github.com/en/billing/concepts/product-billing/github-actions). Review usage before changing visibility. Five-minute checks mean up to 8,640 scheduled runs per 30 days.

[Render Free](https://render.com/docs/free) services sleep after 15 idle minutes. Checks can prevent sleep. ClinicTap and Outreach Hub alone could use 1,440 hours in 30 days against 750 shared monthly hours. Exhaustion can suspend services. Review workspace usage and bandwidth regularly. No billing changes are required for this workflow.
