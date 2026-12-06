# Site check

A small Node script that checks a list of pages and reports status code and
response time. I run it after deploying a site to catch broken pages and slow
routes before handing the site over.
Portfolio work — a demo project, not client work.

## Use
```
node check.js https://example.com https://example.com/about
```

Output:
```
200    412 ms  https://example.com
404    198 ms  https://example.com/about
```

## Notes
- No dependencies; Node 18+ (built-in `fetch`).
- Follows redirects.
- Exit code is 1 if any page fails, so it can run in a deploy pipeline.
