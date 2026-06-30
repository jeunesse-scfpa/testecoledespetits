#!/bin/zsh
cd "$(dirname "$0")"
./node_modules/.bin/next build && ./node_modules/.bin/next start --hostname 127.0.0.1 --port 3000
