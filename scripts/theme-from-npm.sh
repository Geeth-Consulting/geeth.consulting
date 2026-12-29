#!/bin/sh
# Puts the private package @geeth.io/theme from npm into libs/theme, in the version that package-lock.json names.
# Needs NPM_TOKEN: an npm token that can read @geeth.io.
set -e
version=$(node -p "require('./package-lock.json').packages['libs/theme'].version")
rc=$(mktemp)
echo "//registry.npmjs.org/:_authToken=$NPM_TOKEN" > "$rc"
file=$(npm pack "@geeth.io/theme@$version" --silent --userconfig "$rc")
rm "$rc"
mkdir -p libs/theme
tar -xzf "$file" -C libs/theme --strip-components=1
rm "$file"
echo "Theme $version is in libs/theme"
