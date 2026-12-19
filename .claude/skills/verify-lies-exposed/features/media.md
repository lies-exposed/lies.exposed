# Media upload

Admin `/#/media/create`, `Type` = `fromFile`. Files go to Silo, bucket `public`, under `media/<id>/`. There are two paths, chosen in `packages/@liexp/ui/src/client/admin/MediaAPI.ts`.

```sh
v login
v goto admin /#/media/create
v click 'role=combobox[name="Type fromURL"]'
v click 'role=option[name="fromFile"]'
v upload 'main input[type="file"]' /tmp/verify.mp4   # or a .png
v fill 'input[name="label"]' 'verify media'
v fill 'textarea[name="description"]:not([aria-hidden])' 'verify media'
v click 'role=button[name="Save"]'
v network /v1/
v network :19000
v sql 'select id, type, location from image'
curl -o /tmp/readback http://127.0.0.1:19000/public/media/<id>/<file>   # compare sha256sum
```

Both fail to save the record at f7d7275 (seen 2026-12-19):

- **`media-upload-image` (and every non-MP4 type):** `POST /v1/uploads/getSignedURL` is 200, then the browser's `PUT` to S3 is 400. The admin sends an `x-amz-acl` header the presigned URL does not sign; Silo answers `headers present in the request which were not signed`. The same URL without that header returns 200.
- **`media-upload-video` (MP4):** `PUT /v1/uploads-multipart/<id>` is 201 and the object is in S3, byte-identical on read-back. `POST /v1/media` is then 400, because the admin sends the object key as `location` instead of a URL.
