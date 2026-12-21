# syntax=docker/dockerfile:1
# SmartOps panel image (phase 11 M4): Next.js standalone server (deploy option D — Caddy routes
# /api to the API on the same origin, so the image needs no API URL).
# Build from the repository root:  docker build -f apps/admin/Dockerfile -t smartops-admin .
# NEXT_PUBLIC_API_BASE is inlined into the browser bundle at BUILD time (default /api/v1).

ARG NODE_IMAGE=node:24.22.3-bookworm-slim@sha256:dc26ae92c9fb15cf6b1d63e20f0944b2efe0f115b20e00be48fb23fceb061c54

FROM ${NODE_IMAGE} AS build
ARG NEXT_PUBLIC_API_BASE=/api/v1
ENV COREPACK_ENABLE_DOWNLOAD_PROMPT=0 CI=true NEXT_TELEMETRY_DISABLED=1 \
  NEXT_OUTPUT=standalone NEXT_PUBLIC_API_BASE=${NEXT_PUBLIC_API_BASE}
RUN corepack enable
WORKDIR /repo
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml tsconfig.base.json ./
COPY apps/api/package.json apps/api/
COPY apps/admin/package.json apps/admin/
RUN pnpm fetch
COPY apps/admin apps/admin
# public/ is optional: git does not version empty folders, so never assume it exists.
RUN pnpm install --offline --frozen-lockfile --filter @smartops/admin \
  && pnpm --filter @smartops/admin build \
  && cp -r apps/admin/.next/static apps/admin/.next/standalone/apps/admin/.next/static \
  && if [ -d apps/admin/public ]; then \
       cp -r apps/admin/public apps/admin/.next/standalone/apps/admin/public; \
     fi

FROM ${NODE_IMAGE} AS runtime
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0
WORKDIR /app
# Nothing at runtime needs npm, npx or corepack (CMD is `node ...`): drop them, and with them
# their bundled dependencies, from the attack surface and the vulnerability scans.
RUN rm -rf /usr/local/lib/node_modules/npm /usr/local/lib/node_modules/corepack \
  /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/corepack
# Debian security fixes that the pinned node base image does not bring yet (2026-11: CVE-2025-6020 libpam,
# CVE-2026-124851 libzstd1; CVE-2026-85091 zlib1g, 2026-11-30; 2026-12: CVE-2026-136270 glibc, CVE-2026-53613 util-linux, CVE-2026-150246 shadow): every release build upgrades the Debian packages already in the image, so a
# red nightly scan of an OS package only needs a new release, never a code change (ADR-037). Upgrade only:
# no new packages; apt lists removed; as root, before USER node. The Trivy gate in release.yml still checks
# the result before anything is published.
RUN apt-get update \
  && DEBIAN_FRONTEND=noninteractive apt-get upgrade -y --no-install-recommends \
  && rm -rf /var/lib/apt/lists/*
COPY --from=build --chown=node:node /repo/apps/admin/.next/standalone ./
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD ["node", "-e", "fetch('http://127.0.0.1:'+(process.env.PORT||3000)+'/login').then(r=>process.exit(r.ok?0:1),()=>process.exit(1))"]
CMD ["node", "apps/admin/server.js"]
