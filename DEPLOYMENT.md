# Portfolio Deployment and Recovery

## Overview

The Scott Diemer portfolio is a statically exported Next.js website
hosted on an Ubuntu VPS using Nginx.

Production URL: https://scottdiemer.com

The website is built locally and deployed using SSH and rsync.
Production does not require a running Node.js application, PM2,
PHP or a database.

## Technology Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Sharp responsive image optimization
- Ubuntu 24.04 LTS
- Nginx
- Let's Encrypt SSL certificates
- Umami Analytics
- Git and GitHub

## Site Configuration and Design Principles

Shared website identity and contact information are maintained in:

```text
src/lib/site-config.ts
```

This configuration defines:

- Name.
- Professional title.
- Canonical website URL.
- Email address.
- LinkedIn profile URL.

Reusable components, article authorship, structured data and social
media metadata reference this centralized configuration.

### Software Design Principles

The website follows these software design principles:

- Encapsulate What Varies: Separate changeable configuration from
  presentation and application logic.
- DRY (Don't Repeat Yourself): Avoid unnecessary duplication of
  information and application logic.
- Single Source of Truth (SSOT): Maintain one authoritative source
  for shared configuration values.

When developing new features or components, reference existing
configuration values rather than introducing additional hardcoded
copies.

When a single change requires modifying multiple unrelated files,
evaluate whether the affected information or logic should be
centralized.

Avoid unnecessary abstraction. Editorial content, biographies,
SEO descriptions and contextual image descriptions may contain
intentional references that are maintained independently.

### Configuration Changes

Changes to shared identity or contact information should be made
in site-config.ts rather than individual components.

Configuration changes require a new production build and deployment.

Changes to the canonical domain may also require updates to:

- DNS configuration.
- Nginx virtual hosts and redirects.
- SSL certificates.
- Deployment and rollback utilities.
- Search engine configuration.
- Other domain-dependent integrations.

Changing the canonical URL in site-config.ts alone does not
perform a domain migration.

Configuration values are public and must not contain passwords,
private keys, API secrets or other sensitive information.

## Git Repository

Repository: scottdiemer/my-it-portfolio

Branches:

- main: Current production source code.
- pet-industry-redesign: Preserved redesign development branch.
- it-portfolio-archive: Original IT portfolio before the redesign.

All production deployments must originate from a clean local main
branch synchronized with GitHub.

## Production Directory Structure

```text
portfolio-production/
├── current -> releases/ACTIVE_RELEASE
├── .deployment.lock
└── releases/
    ├── legacy/
    ├── previous-release/
    └── latest-release/
```

Each deployment creates a separate release directory.

Nginx serves the website through the current symbolic link.
Switching releases does not require restarting or reloading Nginx.

Older releases are retained for rollback purposes.

## Local Development

Start the development server:

```bash
npm run dev
```

Validate TypeScript:

```bash
npm run typecheck
```

Generate the production build:

```bash
npm run build
```

Preview the static production build locally:

```bash
npm run preview
```

The production build automatically generates responsive WebP images
before exporting the website.

## Routine Production Deployment

Review pending changes:

```bash
git status
git diff
```

Commit and push the intended changes:

```bash
git add <changed-files>
git commit -m "Describe website changes"
git push origin main
```

Run the deployment script from the project directory:

```bash
./nextjs-deploy.sh
```

Alternatively, use the locally installed deployment shortcut:

```bash
~/Projects/scripts/deploy-portfolio.sh
```

The shortcut delegates execution to the Git-tracked deployment script.

## Automated Deployment Process

The deployment script performs the following operations:

1. Acquires a local deployment lock.
2. Confirms the active Git branch is main.
3. Rejects uncommitted changes.
4. Verifies synchronization with GitHub.
5. Installs dependencies using npm ci.
6. Validates TypeScript.
7. Generates the static production build.
8. Verifies required output files.
9. Calculates the local homepage checksum.
10. Creates a unique remote release directory.
11. Uploads files using rsync.
12. Verifies uploaded files using checksum comparison.
13. Acquires the production deployment lock.
14. Preserves missing static assets from the previous release.
15. Atomically switches the current symbolic link.
16. Verifies the live homepage checksum.
17. Tests important production URLs.
18. Automatically restores the previous release if verification fails.

Release names contain a UTC timestamp and abbreviated Git commit hash.

Example:

```text
20261227-214925-159038e
```

Deployment requires no root privileges, SSH agent forwarding,
remote application build or Nginx restart.

## Automated Health Checks

The deployment script checks:

- Homepage SHA-256 checksum.
- About page.
- Experience page.
- Insights archive.
- Contact page.
- Technology page.
- Journal archive.
- XML sitemap.
- Robots file.
- Resume PDF.
- HTTP 404 response for a nonexistent page.

These checks verify deployment integrity and basic HTTP availability.

They do not replace browser testing of navigation, responsive layouts,
individual articles, accessibility or interactive functionality.

## Automatic Rollback

If verification fails after activation, the deployment script attempts
to restore the previous active release.

The deployment returns a nonzero exit status when verification fails.

Automatic rollback was tested using the actual deployment code in an
isolated temporary environment with an intentionally incorrect homepage
checksum.

The test successfully restored the previous dummy release without
changing the live production release.

## Manual Rollback

Run from the local project directory:

```bash
./rollback-portfolio.sh
```

The rollback utility:

1. Acquires the production deployment lock.
2. Identifies the currently active release.
3. Lists available alternative releases.
4. Prompts for release selection.
5. Requires confirmation.
6. Atomically activates the selected release.
7. Verifies the restored homepage checksum.

Enter 0 at the release selection prompt to cancel.

If homepage verification fails, the script attempts to restore the
original release.

Manual rollback, cancellation and restoration of the latest release
have been successfully tested against production.

The manual rollback utility does not rebuild or upload website files.

## Checking the Active Release

From the local computer:

```bash
ssh portfolio-server 'readlink ~/apps/portfolio-production/current'
```

List available releases:

```bash
ssh portfolio-server 'ls -lh ~/apps/portfolio-production/releases'
```

Check production HTTP availability:

```bash
curl -I https://scottdiemer.com/
```

## Nginx Configuration

The production Nginx virtual host is configured in:

```text
/etc/nginx/sites-enabled/default
```

The production document root points to the current release.

Nginx handles:

- Static website delivery.
- HTTPS connections.
- Canonical domain redirects.
- Gzip compression.
- Browser caching.
- Custom HTTP 404 responses.
- Security response headers.

The website security headers are maintained separately in:

```text
/etc/nginx/snippets/portfolio-security-headers.conf
```

Always validate Nginx configuration before reloading:

```bash
sudo nginx -t && sudo systemctl reload nginx
```

These commands must be executed on the VPS.

Routine website deployments do not require Nginx configuration changes.

## Canonical Domain

The canonical website address is:

```text
https://scottdiemer.com
```

The following addresses permanently redirect to the canonical domain:

- http://scottdiemer.com
- http://www.scottdiemer.com
- https://www.scottdiemer.com

Redirects preserve the requested path and query parameters.

Both HTTPS hostnames have valid SSL certificates.

## Browser Caching

HTML and other non-versioned content:

```text
Cache-Control: no-cache
```

Versioned Next.js static assets:

```text
Cache-Control: public, max-age=31536000, immutable
```

Website images:

```text
Cache-Control: public, max-age=604800
```

The deployment process carries forward missing versioned static assets
from the previous release to reduce compatibility issues for visitors
with older browser sessions.

Newly generated assets take precedence.

## Security Headers

The website implements:

- Strict-Transport-Security.
- X-Content-Type-Options.
- X-Frame-Options.
- Referrer-Policy.
- Permissions-Policy.
- Content-Security-Policy.

Content Security Policy was initially tested in report-only mode before
active enforcement was enabled.

The policy permits the required Umami Analytics endpoints.

Inline scripts and styles remain permitted for compatibility with the
static Next.js website. This limits the protection offered by CSP
against some forms of script injection.

HSTS does not include subdomains or preload directives.

## SSL Certificates

Let's Encrypt certificates are managed by Certbot.

Separate certificates are maintained for:

- scottdiemer.com
- www.scottdiemer.com
- mail.scottdiemer.com

Inspect certificate status on the VPS:

```bash
sudo certbot certificates
```

Test website certificate renewal:

```bash
sudo certbot renew --dry-run --cert-name scottdiemer.com
sudo certbot renew --dry-run --cert-name www.scottdiemer.com
```

Both website certificates passed simulated renewal tests following
the Nginx configuration changes.

Check the automatic renewal schedule:

```bash
systemctl list-timers --all | grep -i certbot
```

The Mailcow certificate and mail server configuration are maintained
separately from the portfolio.

## Analytics

The production website uses Umami Cloud Analytics.

Analytics functionality was verified after CSP enforcement was enabled.

Browser testing should confirm successful requests to:

- cloud.umami.is
- gateway.umami.is

Use the browser developer tools Network and Console panels to diagnose
analytics or Content Security Policy issues.

## Troubleshooting

### Deployment refuses to start

Check:

- The current Git branch is main.
- The working tree is clean.
- Local and remote main are synchronized.
- Another deployment is not already running.

### Production build fails

Review the TypeScript or Next.js build output.

Production activation does not occur if the local build fails.

### Upload verification fails

Review the reported file differences and available server storage.

The current production release remains unchanged.

### Production verification fails

Review the deployment output and verify the active release.

The deployment script attempts automatic rollback if the failure
occurs after production activation.

### Website displays incorrectly

Perform a hard browser refresh and inspect the browser Console
and Network panels.

If the problem persists, use the manual rollback utility to restore
a known working release.

### Shared website information is incorrect

Review:

```text
src/lib/site-config.ts
```

Confirm that affected components reference the appropriate
configuration property.

Check for outdated hardcoded values elsewhere in the source code.

If the incorrect information appears in editorial content,
update the appropriate article, biography or page description.

Validate the changes locally before rebuilding and deploying.

### Nginx problems

On the VPS:

```bash
sudo nginx -t
systemctl status nginx --no-pager
sudo journalctl -u nginx -n 50 --no-pager
```

Check the active release and document root before making changes.

## Disaster Recovery

GitHub preserves the website source code and deployment utilities.

Versioned production releases provide recovery from unsuccessful
website updates.

Separate system and Mailcow backups are maintained outside the
portfolio repository.

A complete server recovery may require restoring:

- Nginx configuration.
- SSL certificates.
- SSH configuration.
- Production release directories.
- DNS configuration.
- Mailcow services and data.

Production release rollback is not a substitute for server backups.

Do not store passwords, private keys, mail backups or other sensitive
recovery information in the Git repository.

## Known Limitations

- Previous releases and retained static assets accumulate over time.
- Automatic release deletion is intentionally disabled.
- A future retention policy should preserve sufficient rollback history.
- Retaining versioned assets reduces but does not eliminate problems
  affecting older browser sessions.
- Rolling back to an older release may make newer assets unavailable.
- Manual rollback verifies the homepage checksum rather than all routes.
- Manual rollback failure recovery has not been deliberately tested.
- Interrupted SSH sessions and abrupt server shutdown scenarios have
  not been tested during activation.
- HTTP health checks do not guarantee correct visual rendering.
- Content Security Policy permits inline scripts and styles.
- Full system backups have not undergone a complete restoration test.

## Maintenance

Periodically review:

- Available local and VPS disk space.
- Retained production releases.
- Dependency security updates.
- Ubuntu security updates.
- SSL certificate renewal status.
- Nginx logs.
- Website analytics.
- Search engine indexing.
- Backup integrity and recovery readiness.

Never remove the active production release.

Verify that directories and software are no longer required before
removing them.

Keep Mailcow maintenance separate from website deployment operations.

## Documentation History

### December 2026

Initial deployment and recovery infrastructure completed.

### December 31, 2026

- Centralized shared website configuration in src/lib/site-config.ts.
- Refactored branding, contact information, article authorship,
  structured data and social media metadata.
- Updated the LinkedIn profile URL throughout the website.
- Established Encapsulate What Varies, DRY and Single Source of Truth
  as guiding software design principles.
- Corrected a Tailwind CSS class typo in the Footer component.
- Successfully completed TypeScript validation and local browser testing.
- Successfully built and deployed all 44 static pages.
- Passed all automated production health checks.
- Verified the updated LinkedIn URL on the live homepage.

Configuration refactor commit:

```text
e45b4dd
```

This document should be updated whenever the production architecture,
deployment procedures or significant application architecture
changes occur.
