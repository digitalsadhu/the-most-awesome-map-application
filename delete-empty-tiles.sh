#!/usr/bin/env bash
set -euo pipefail

# Empty tiles generate a webp of size 174. Tiles with proper contents are larger.
# Run this to hopefully force unmined to regenerate the tiles.
find maps/tiles/ -name "*.webp" -size -175c -delete
find maps/nether/tiles/ -name "*.webp" -size -175c -delete
find maps/end/tiles/ -name "*.webp" -size -175c -delete
