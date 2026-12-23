date | change | expected result | check on (4-8 weeks later) | what happened
--- | --- | --- | --- | ---
2026-12-23 | Build Ghost articles and listing into HTML and sitemap; gate CI on raw HTML | Four article URLs eligible for indexing, more non-brand impressions | 2027-02-03 | Pending deployment

Ghost publish, published edit and unpublish webhooks trigger the master deploy hook. Verify the next real edit against the deployment log. Build failures leave the last deployment intact. Fork PRs lack Ghost secrets and fail closed; review before rerunning from a trusted internal branch.
