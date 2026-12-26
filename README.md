# Revoltz monitoring draft

**Off.** The [configuration](.upptimerc.yml.example) has an inactive filename. No workflows, issue automation, notification integrations, secrets or Pages build are included. Adapted from [Upptime](https://github.com/upptime/upptime/tree/42c3fd56a00b302108ca8e66cb3f905f83b640a8) under the [original MIT notice](LICENSE.upptime). See the [configuration guide](https://upptime.js.org/docs/configuration).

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

## Before activation

- [ ] Confirm the private destination revoltz-agency/upptime and check the owner's GitHub billing dashboard. Usage access returned 403, so the actual plan and remaining minutes are unknown. [GitHub Actions](https://docs.github.com/en/billing/concepts/product-billing/github-actions) includes 2,000 private minutes/month on Free or 3,000 on Pro, shared across the account. Standard public runners are free. Keep the repo private.
- [ ] Price the schedule first. Every five minutes means 8,640 runs in 30 days. At one billed Linux minute each and a full Free allowance, 6,640 excess minutes would cost about $39.84 at $0.006/minute if paid usage is enabled. Other jobs and retries may add cost. Hourly means 720 runs. Verify a hard spending limit and leave billing off.
- [ ] Check [Render usage](https://render.com/docs/free). Five-minute checks can prevent sleep after 15 idle minutes. Three separate free services kept awake for 30 days could consume 2,160 hours against 750 shared hours per workspace. Exhaustion can suspend services. Check bandwidth too.
- [ ] Recheck failures and unknowns from the intended network. Confirm all seven addresses with the owner. Keep failures visible.
- [ ] Get owner approval for costs, cadence and any merge to main. With Actions still off, review the [setup guide](https://upptime.js.org/docs/get-started), rename the example to .upptimerc.yml and review pinned workflow files and permissions separately. Preserve history and license notices.
- [ ] Stock uptime checks can open and close issues automatically. Keep them off until that behavior is approved. Test manually first, then enable only approved schedules. Keep notifications, Pages and template updates off unless separately approved. Disable workflows again if usage or behavior is unexpected.
