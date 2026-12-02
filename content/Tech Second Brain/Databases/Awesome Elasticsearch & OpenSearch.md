---
title: Awesome Elasticsearch & OpenSearch
tags:
  - cheatsheet
  - api
  - usage
  - database
  - elasticsearch
description: "Curated links and notes on Elasticsearch and OpenSearch: HA cluster setup, heap sizing, snapshots with MinIO and curl commands to list and delete snapshots."
---


![[thumbnail-elasticsearch.png]]
# Documentations and Articles

## Articles

- [MinIO - Fast and Efficient Search with OpenSearch and MinIO](https://blog.min.io/search-with-opensearch-and-minio/)
- [Dev.to - OpenSearch Snapshots with Min.io](https://dev.to/mikeyglitz/opensearch-snapshots-with-minio-323f)
## Setup

- [Elastic - Set up a cluster for high availability](https://www.elastic.co/guide/en/elasticsearch/reference/current/high-availability.html)
## Repositories

- [awesome-elasticsearch](https://github.com/dzharii/awesome-elasticsearch): A curated list of the most important and useful resources about elasticsearch

## Tips & configuration

- [Opster - Elasticsearch Heap Size Usage and JVM Garbage Collection](https://opster.com/guides/elasticsearch/capacity-planning/elasticsearch-heap-size-usage/)
- [Elastic - Orchestrating Elastic Stack applications](https://www.elastic.co/guide/en/cloud-on-k8s/current/k8s-orchestrating-elastic-stack-applications.html)
- [Elastic - Backup, high availability, and resilience tools](https://www.elastic.co/docs/deploy-manage/tools)
- [OpenSearch - Take and restore snapshots](https://docs.opensearch.org/latest/tuning-your-cluster/availability-and-recovery/snapshots/snapshot-restore/)

# Interaction with Elasticsearch via CURL

>[!summary]
>This note content the basic, popular command of `elasticsearch` and case it can use

>[!note]
>All commands will work if you need bypass HTTPS. But if it not accepted, you need to provide the `crt` and `key` with compulsory

## Get the list snapshot

```bash
# Get list snapshot
curl --insecure -X GET "https://<es-username>:<es-password>@<es-domain>:<es-port>/_cat/snapshots/<repository>"

# List first 50 snapshot, add `comma` to easily create the removing strings

curl --insecure -X GET "https://<es-username>:<es-password>@<es-domain>:<es-port>/_cat/snapshots/azure" | awk '{print $1}' | head -n 50 | xargs -I{} echo -n "{}," | rev | cut -c2- | rev | xargs
```

## Delete specify snapshot 

```shell
curl -X DELETE --insecure "https://<es-username>:<es-password>@<es-domain>:<es-port>/_snapshot/<repository>/<name-snapshot>
```

