#!/usr/bin/bash
# Copies the app screenshots the website shows, light and dark, into src/assets/screens: the OS's
# apps from their renders in the Asima OS (KDE) repository (builder/apps-build.sh screenshots →
# apps/screenshots), Asima Hub's from the asimaos-hub repository's (./build.sh screenshots →
# screenshots). Astro turns them into small AVIF and WebP files at build time. Run it again after
# the apps are rendered again.
#   scripts/import-screenshots.sh [path/to/asimaos-kde [path/to/asimaos-hub]]
set -euo pipefail
SITE="$(dirname -- "$(readlink -f -- "${BASH_SOURCE[0]}")")/.."
if [[ -n ${1:-} ]]; then
    OS_REPO=$1
    if [[ ! -d ${OS_REPO}/apps/screenshots && -d ${OS_REPO}/asimaos-files/asimaos-kde ]]; then
        OS_REPO=${OS_REPO}/asimaos-files/asimaos-kde
    fi
elif [[ -n ${OS_REPO:-} ]]; then
    :
elif [[ -d ${SITE}/../asimaos-files/asimaos-kde ]]; then
    OS_REPO=${SITE}/../asimaos-files/asimaos-kde
else
    OS_REPO=${SITE}/../asimaos-kde
fi
HUB_REPO="${2:-${HUB_REPO:-${SITE}/../asimaos-hub}}"
TO="${SITE}/src/assets/screens"

SHOTS=(
    asimaos-updater-updates-ready
    asimaos-manager-overview asimaos-manager-security-pin asimaos-manager-snapshots asimaos-manager-versions
    asimaos-manager-health asimaos-manager-reset asimaos-manager-home asimaos-manager-biometrics
    asimaos-manager-power asimaos-manager-shield
    asimaos-setup-asima-start asimaos-setup-asima-gaming asimaos-setup-asima-development asimaos-setup-asima-design
    asimaos-setup-asima-maintenance
    asimaos-gaming-gaming asimaos-gaming-controllers asimaos-gaming-handheld
    asimaos-appcenter-store asimaos-appcenter-installed asimaos-appcenter-store-details
    asimaos-rescue-home asimaos-rescue-unlock
    asimaos-installer-welcome asimaos-installer-disk asimaos-installer-encryption-filled
    asimaos-hub-get asimaos-hub-usb-chosen asimaos-hub-updates asimaos-hub-news
    asimaos-polkit-agent-dialog-fingerprint
)

mkdir -p "${TO}"
rm -f "${TO}"/*.png
for shot in "${SHOTS[@]}"; do
    if [[ ${shot} == asimaos-hub-* ]]; then
        from="${HUB_REPO}/screenshots" how="asimaos-hub: ./build.sh screenshots"
    else
        from="${OS_REPO}/apps/screenshots" how="builder/apps-build.sh screenshots"
    fi
    for theme in light dark; do
        src="${from}/${shot}-${theme}.png"
        [[ -f ${src} ]] || { echo "missing: ${src} (render it: ${how})" >&2; exit 1; }
        cp "${src}" "${TO}/${shot#asimaos-}-${theme}.png"
    done
done
echo "${#SHOTS[@]} screenshots (light and dark) from ${OS_REPO} and ${HUB_REPO}"
