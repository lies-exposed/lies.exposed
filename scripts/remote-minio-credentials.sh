#!/usr/bin/env bash

# Prints the S3 (PGSTY Silo) root credentials from the home server and
# configures an `mc` alias for https://space.lies.exposed.
ssh home.server "bash" << "EOF"
    set -x -e

    microk8s kubectl -n silo get svc silo

    microk8s kubectl get -n silo secret silo-credentials -o jsonpath='{.data.rootUser}' | base64 -d; echo
    microk8s kubectl get -n silo secret silo-credentials -o jsonpath='{.data.rootPassword}' | base64 -d; echo
EOF

read -p 'S3 ACCESS KEY (rootUser): ' MINIO_ACCESS_KEY
read -p 'S3 SECRET KEY (rootPassword): ' MINIO_SECRET_KEY

mc alias set space-lies-exposed https://space.lies.exposed $MINIO_ACCESS_KEY $MINIO_SECRET_KEY
