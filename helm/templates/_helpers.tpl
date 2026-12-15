{{/*
Env helpers. Every env variable ends up either in a ConfigMap or in a Secret.
The source stays the env file (or chart values); templates only call
"env.resources" to render and "env.from" to consume.

The classification is fail safe: a key goes into a Secret unless it is listed in
"env.publicKeys" below or starts with VITE_ (compiled into the browser bundle,
public by design). Add a key to the list only if its value can be shown to
anyone with read access to ConfigMaps.
*/}}

{{- define "env.publicKeys" -}}
AGENT_API_URL
AGENT_REQUEST_TIMEOUT_MS
API_BASE_URL
DB_DATABASE
DB_HOST
DB_PORT
DB_SSL_CERT_PATH
DB_SSL_MODE
DEBUG
DEFAULT_PAGE_SIZE
DOWNLOAD_VACCINE_DATA_CRON
GEO_CODE_BASE_URL
GITHUB_REPO_STATS_CRON
LOCALAI_MODEL
LOCALAI_TIMEOUT_MS
MCPHUB_URL
MCP_URL
NODE_ENV
OPENAI_BASE_URL
PAPERCLIP_COMPANY_ID
PAPERCLIP_DEFAULT_PROJECT_ID
POSTGRES_DB
PROCESS_DONE_JOB_CRON
RATE_LIMIT_MAX_REQUESTS
RATE_LIMIT_WINDOW_MS
REDIS_CONNECT
REDIS_HOST
REDIS_PORT
REGENERATE_MEDIA_THUMBNAILS_CRON
SENTRY_DSN
SERVER_HOST
SERVER_PORT
SERVICE_CLIENT_ID
SERVICE_CLIENT_PERMISSIONS
SERVICE_CLIENT_USER_ID
SOCIAL_POSTING_CRON
SPACE_BUCKET
SPACE_ENDPOINT
SPACE_REGION
SPACE_USE_TLS
TELEGRAM_HTTP_IP_ADDRESS
TELEGRAM_LOCAL
TELEGRAM_VERBOSITY
TEMP_FOLDER_CLEAN_UP_CRON
TG_BOT_BASE_API_URL
TG_BOT_CHAT
TG_BOT_POLLING
TG_BOT_USERNAME
VIRTUAL_HOST
VIRTUAL_PORT
WEB_URL
{{- end -}}

{{/*
Parse a .env file into a JSON object. Blank lines and comments are skipped.

Usage: {{ include "env.fromFile" (tuple . "config/env/api.env") | fromJson }}
*/}}
{{- define "env.fromFile" -}}
{{- $scope := index . 0 -}}
{{- $filePath := index . 1 -}}
{{- $env := dict -}}
{{- range $scope.Files.Lines $filePath -}}
{{- $a := splitn "=" 2 . -}}
{{- $key := trim $a._0 -}}
{{- if and $key (not (hasPrefix "#" $key)) -}}
{{- $_ := set $env $key ($a._1 | default "") -}}
{{- end -}}
{{- end -}}
{{- toJson $env -}}
{{- end -}}

{{/*
Render a ConfigMap and a Secret with the same name, splitting "data" between
them. Both are always rendered, so consumers can always reference both.

Usage: {{ include "env.resources" (dict "name" "api-env" "namespace" .Release.Namespace "labels" $labels "data" $env) }}
*/}}
{{- define "env.resources" -}}
{{- $publicKeys := include "env.publicKeys" . | splitList "\n" -}}
{{- $public := dict -}}
{{- $secret := dict -}}
{{- range $key, $value := .data -}}
{{- if or (has $key $publicKeys) (hasPrefix "VITE_" $key) -}}
{{- $_ := set $public $key (toString $value) -}}
{{- else -}}
{{- $_ := set $secret $key (toString $value | b64enc) -}}
{{- end -}}
{{- end -}}
apiVersion: v1
kind: ConfigMap
metadata:
  name: {{ .name }}
  namespace: {{ .namespace }}
  {{- .labels | nindent 2 }}
data:
  {{- toYaml $public | nindent 2 }}
---
apiVersion: v1
kind: Secret
metadata:
  name: {{ .name }}
  namespace: {{ .namespace }}
  {{- .labels | nindent 2 }}
type: Opaque
data:
  {{- toYaml $secret | nindent 2 }}
{{- end -}}

{{/*
envFrom entries for the ConfigMap and Secret rendered by "env.resources".

Usage:
  envFrom:
    {{- include "env.from" "api-env" | nindent 12 }}
*/}}
{{- define "env.from" -}}
- configMapRef:
    name: {{ . }}
- secretRef:
    name: {{ . }}
{{- end -}}

{{- define "common.labels" -}}
{{- $scope := index . 0 -}}
{{- $lies_exposed_name := index . 1 -}}
{{- $component := index . 2 -}}
labels:
  lies.exposed/name: {{ $lies_exposed_name | quote }}
  app.kubernetes.io/instance: {{ $scope.Release.Name | quote }}
  app.kubernetes.io/namespace: {{ $scope.Release.Namespace | quote }}
  app.kubernetes.io/component: {{ $component | quote }}
  app.kubernetes.io/part-of: lies-exposed
  app.kubernetes.io/managed-by: Helm
{{- end -}}