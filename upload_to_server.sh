#!/bin/bash

# Script to upload xoffen project to server
# This script will use rsync with password authentication

echo "Starting upload to server..."

# Use rsync to upload the project
rsync -avz --delete \
  --exclude 'node_modules' \
  --exclude '.next' \
  --exclude '__pycache__' \
  --exclude '*.pyc' \
  --exclude '.git' \
  /Volumes/Xdata/workstation/xoffen/ \
  root@49.233.10.199:/data/xoffen/

echo "Upload completed!"
echo "Please rebuild and restart the frontend service on the server."