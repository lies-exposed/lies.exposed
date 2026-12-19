#!/bin/sh
# Creates the dev S3 bucket and allows anonymous downloads from it. Safe to run again.
set -eu

: "${SPACE_BUCKET:?SPACE_BUCKET is not set}"

mc alias set dev http://space.liexp.dev:9000 "$MINIO_ROOT_USER" "$MINIO_ROOT_PASSWORD"
mc mb --ignore-existing "dev/$SPACE_BUCKET"

# Object ACLs are ignored by Silo, so public read needs a bucket policy.
# A policy someone already set by hand is left alone.
# The image has no grep, so match with `case`. A failing `mc` stops the script.
access=$(mc anonymous get "dev/$SPACE_BUCKET")
case "$access" in
*'`private`'*)
  cat >/tmp/policy.json <<POLICY
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": { "AWS": ["*"] },
      "Action": ["s3:GetObject"],
      "Resource": ["arn:aws:s3:::$SPACE_BUCKET/*"]
    }
  ]
}
POLICY
  mc anonymous set-json /tmp/policy.json "dev/$SPACE_BUCKET"
  ;;
esac
