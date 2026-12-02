---
title: " Awesome Kubernetes Walkthroughs"
tags:
  - k8s
  - usage
  - helpful
  - awesome
description: "Curated links and notes on Kubernetes walkthroughs: manifest examples, kubectl hands-on tasks, metrics-server, health probes, node scheduling with affinity, and Q&A."
---

![[thumbnail-kubernetes-interfaces.png]]

![[thumbnail-kubernetes-architecture.png]]

To find more information and example, you can double-check a some manifest collection at

- [Kubernetes API Reference (1.34)](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.34/#): Retrieve the api for double-check the manifest definition 🌟 **(Recommended)**
- [Kubernetes Examples](https://k8s-examples.container-solutions.com/): About whole manifest of any types in Kubernetes 🌟 **(Recommended)**
- [Kubernetes Lab of Collabnix](https://collabnix.github.io/kubelabs/):  Ultimate Hands-on Labs and Tutorials 🌟 **(Recommended)**
- [Kubernetes Manifests](https://github.com/maximemoreillon/kubernetes-manifests): A collection of K8s manifests to deploy common applications
- [K8s Deployment Strategies](https://github.com/ContainerSolutions/k8s-deployment-strategies): About setup deployment strategies of Kubernetes 
- [Medium - 24 Kubernetes Masters’ Configurations](https://overcast.blog/24-kubernetes-mastersconfigurations-29235c65b337)
- [Medium - Zero-Downtime Deployments with Kubernetes](https://blog.devgenius.io/zero-downtime-deployments-with-kubernetes-a2d3200d207f)
- [CRDs-catalog](https://github.com/datreeio/CRDs-catalog): CRDs-catalog - used with [`kubeconform`](https://github.com/yannh/kubeconform) 🌟 **(Recommended)**
- [doc.crds.dev](https://doc.crds.dev/): Find and Parse API Scheme of specific URL CRDs repository 🌟 **(Recommended)**
- [Medium - Kubernetes All-in-One](https://medium.com/@Vellai-Chamy/kubernetes-all-in-one-c8b8231095a5) 🌟 **(Recommended)**
- [GitHub - Fast-Kubernetes](https://github.com/omerbsezer/Fast-Kubernetes): This repo covers Kubernetes objects' and components' details and possible example usage scenarios in a nutshell 🌟 **(Recommended)**
# Kubernetes Q/A Collection 
## Can use volume with cronjobs?

>[!purpose]
>This note will content the thing which finding on working progress with K8s. Just take note and link for resolving the problem. Find out detail if it has unique directory

`Cronjobs --> Create Jobs (Trigger by scheduled) --> Pod` : In this situation, Pod in K8s can used the volume and mount succeed when the script running. But if you applied it with pods, it will not, your `command` will run faster than mount progress. [Checked it in this link](https://stackoverflow.com/questions/46578331/kubernetes-is-it-possible-to-mount-volumes-to-a-container-running-as-a-cronjob) 

```yaml
apiVersion: batch/v1beta1
kind: CronJob
metadata:
  name: update-db
spec:
  schedule: "*/1 * * * *"
  jobTemplate:
    spec:
      template:
        spec:
          containers:
          - name: update-fingerprints
            image: python:3.6.2-slim
            command: ["/bin/bash"]
            args: ["-c", "python /client/test.py"]
            volumeMounts:
            - name: application-code
              mountPath: /where/ever
          restartPolicy: OnFailure
          volumes:
          - name: application-code
            persistentVolumeClaim:
              claimName: application-code-pv-claim
```

## Do Kubernetes Pods Really Get Evicted Due to CPU Pressure?

Reference article: [Do Kubernetes Pods Really Get Evicted Due to CPU Pressure?](https://medium.com/overcast-blog/do-pods-really-get-evicted-due-to-cpu-pressure-2b27274a670c)

Pods are **not directly evicted due to high CPU pressure or usage alone**. Instead, Kubernetes **relies on CPU throttling mechanisms** to manage and limit a pod’s CPU usage, ensuring fair resource sharing among pods on the same node.

While high CPU usage by a pod can indirectly contribute to resource pressure and potentially lead to eviction due to memory or other resource shortages, CPU throttling is the primary mechanism used to manage CPU-intensive workloads

## How can I distribute a deployment across nodes?

Reference Issue and Question at: [StackOverFlow - How can I distribute a deployment across nodes?](https://stackoverflow.com/questions/39092090/how-can-i-distribute-a-deployment-across-nodes)

The answer is yes, absolutely because we can approach `topologySpreadConstraints` for tackle this feature in Kubernetes, from version 1.19, it's pretty coolest. Explore more at [Kubernetes - Pod Topology Spread Constraints](https://kubernetes.io/docs/concepts/scheduling-eviction/topology-spread-constraints/)

>[!info]
>"You can use topology spread constraints to control how Pods are spread across your cluster among failure-domains such as regions, zones, nodes, and other user-defined topology domains. This can help to achieve high availability as well as efficient resource utilization."
>
>*From Kubernetes*

Example:

```yaml
---
apiVersion: v1
kind: Pod
metadata:
  name: example-pod
spec:
  # Configure a topology spread constraint
  topologySpreadConstraints:
    - maxSkew: <integer>
      minDomains: <integer> # optional
      topologyKey: <string>
      whenUnsatisfiable: <string>
      labelSelector: <object>
      matchLabelKeys: <list> # optional; beta since v1.27
      nodeAffinityPolicy: [Honor|Ignore] # optional; beta since v1.26
      nodeTaintsPolicy: [Honor|Ignore] # optional; beta since v1.26
  ### other Pod fields go here

```

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: my-service
  labels:
    app: my-service
spec:
  replicas: 2
  selector:
    matchLabels:
      app: my-service
  template:
    metadata:
      labels:
        app: my-service
    spec:
      topologySpreadConstraints:
      - maxSkew: 1
        topologyKey: kubernetes.io/hostname
        whenUnsatisfiable: DoNotSchedule
        labelSelector:
          matchLabels:
            app: my-service
      containers:
      - name: pause
        image: k8s.gcr.io/pause:3.1
```
# Hand-on `kubectl` with Kubernetes

## Configuration the Private Registry

This configuration is pretty simple but truly important for Kubernetes to pull image from private registry - One of best practice in enterprise Kubernetes Platform or container platform. Explore more at [Pull an Image from a Private Registry](https://kubernetes.io/docs/tasks/configure-pod-container/pull-image-private-registry/)

With `kubectl` you will have two opts to create the **registry-cred**, including

First of all, you can create from exist file

```bash
# You can create the docker-cred, usually at $HOME/.docker/config.json
# Use command: docker login, now you can cred secret by that file
kubectl create secret generic <secret-name> \
    --from-file=.dockerconfigjson=<path/to/.docker/config.json> \
    --type=kubernetes.io/dockerconfigjson

# Or use
kubectl create secret docker-registry <secret-name> \
	--from-file=.dockerconfigjson=path/to/.docker/config.json
```

Second, you can use the authorization by own `kubectl`

```bash
kubectl create secret docker-registry <secret-name> \
	--docker-server=DOCKER_REGISTRY_SERVER \
	--docker-username=DOCKER_USER \
	--docker-password=DOCKER_PASSWORD \
	--docker-email=DOCKER_EMAIL
```
## Delete resources

Use the `delete` command for executing

```bash
# Delete a pod using the type and name specified in pod.json
kubectl delete -f ./pod.json
# Delete a pod with no grace period
kubectl delete pod unwanted --now
kubectl delete pods <pod> --grace-period=0
# Delete pods and services with same names "baz" and "foo"
kubectl delete pod,service baz foo 
```

## Edit YAML manifest

`kubectl` can help you directly change manifest on your shell. If you `Linux` or `macos` user, you can use `nano` or `vim` to use feature

```bash
# Edit the service named docker-registry
kubectl edit svc/docker-registry                      
# Use an alternative editor
KUBE_EDITOR="nano" kubectl edit svc/docker-registry   
```

When you hit to complete button, your workload or resource will change immediately

## Health check and interact with cluster, node and workload

Use the `events` command for detect what happen occur on `cluster node`

```bash
# List Events sorted by timestamp
kubectl get events --sort-by=.metadata.creationTimestamp

# List all warning events
kubectl events --types=Warning
```

If the status of workload are not `available` or `running`, you can use `describe` for verbose check workload

```bash
# Describe commands with verbose output
kubectl describe nodes my-node
kubectl describe pods my-pod
```

When the problem does not come up from workload, you can check `log` for extract more information

```bash
# dump pod logs (stdout)
kubectl logs my-pod

# dump pod logs (stdout) for a previous instantiation of a container. Usually use for crashloopback
kubectl logs my-pod --previous

# dump pod container logs (stdout, multi-container case) for a previous instantiation of a container
kubectl logs my-pod -c my-container --previous

# stream pod logs (stdout) 
kubectl logs -f my-pod 
```

If you check any situation on workload, especially pods, container without results, you can return to check resources usage on cluster.

```bash
# Show metrics for all nodes
kubectl top node    
# Show metrics for a given node
kubectl top node my-node
# For total overview, you resource-capacity plugin
# print information includes quantity available instead of percentage used
kubectl resource-capacity -a
# print information includes resource utilization, pods in output
kubectl resource-capacity --until -p
```

`kubectl` can help you disable or manipulation node with command

```bash
# Mark my-node as unschedulable
kubectl cordon my-node
# Drain my-node in preparation for maintenance
kubectl drain my-node
# Mark my-node as schedulable
kubectl uncordon my-node                                              
```


>[!tips]
>For explore more, you can do lots of things with `kubectl`. To read and understand command, you should use **manual** with `--help` flag

## Install CRD

When you want to install extension API for `Kubernetes`, in usual `Kubernetes` provides us the standard called [CRD (Custom Resources Definitions)](https://kubernetes.io/docs/concepts/extend-kubernetes/api-extension/custom-resources/). But in some situations, you apply the `CRD` get over the most bytes able for created and cause the error

```bash
k apply -f rayjobs-crd.yaml 
The CustomResourceDefinition "rayjobs.ray.io" is invalid: metadata.annotations: Too long: must have at most 262144 bytes
```

You can bypass it via applying in **server-side**

```bash
k apply -f rayjobs-crd.yaml --server-side
```
## Maintain Node in Kubernetes

Following this article [Linkedin - Node Maintenance Commands In Kubernetes](https://www.linkedin.com/pulse/node-maintenance-commands-kubernetes-christopher-adamson-qkbsc/), we can catch up with how to maintain once of node inside your Kubernetes cluster

You will use two command to execute this workflow

- **kubectl drain**: Command safely evicts all the pods from a node before you perform any maintenance operation on it
- **kubectl cordon**: Command marks a node as unschedulable, which means that no new pods will be scheduled on that node

A workflow would be

1. Run **kubectl cordon node-name** to mark the node as unschedulable.
2. Run **kubectl drain node-name** to evict all the pods from the node.
3. Perform your maintenance tasks on the node.
4. Run **kubectl uncordon node-name** to mark the node as schedulable again.

The ultimate drain command should use like this

```bash
kubectl drain nodes <node-name> --ignore-daemonset --delete-emptydir-data --force --grace-period=-1
```

In advantage, you can do some sort of configuration for best practice

- Configure a disruption budget. Explore at [PodDisruptionBudget](https://kubernetes.io/docs/concepts/workloads/pods/disruptions/) and how to  [configure a PodDisruptionBudgets](https://kubernetes.io/docs/tasks/run-application/configure-pdb/)
- You also use API provider to eviction your workload. Explore at [API-initiated eviction](https://kubernetes.io/docs/concepts/scheduling-eviction/api-eviction/).
- Learn and do practice in case you want to update your node. Explore at [Upgrading kubeadm clusters](https://kubernetes.io/docs/tasks/administer-cluster/kubeadm/kubeadm-upgrade/)
- In fun way, you can use operator inside Kubernetes cluster via API System used CRD. Explore at [node-maintenance-operator](https://github.com/medik8s/node-maintenance-operator)

## Restart `Statefulset` workload

For documentations

- [Delete a StatefulSet](https://kubernetes.io/docs/tasks/run-application/delete-stateful-set/)
- [Force Delete StatefulSet Pods](https://kubernetes.io/docs/tasks/run-application/force-delete-stateful-set-pod/)

**Notice**

1. Do not removing `statefulset` workload, it will scale down to 0 and not bring up anymore. Instead of just removing pods, It will help the pods restart base on `statefulset` strategy
2. Rollout `statefulset` is not work when status of `statefulset` is `completed`
3. Deleting pods in `statefulset` will not remove **associated volume**

>[!note]
> Deleting the PVC after the pods have terminated might trigger deletion of the backing Persistent Volumes depending on the storage class and reclaim policy. You should never assume ability to access a volume after claim deletion.
> 
> Note: Use caution when deleting a PVC, as it may lead to data loss.

 4. Complete deletion of a `StatefulSet`
 
To delete everything in a `StatefulSet`, including the associated pods, you can run a series of commands similar to the following*
 
```bash
grace=$(kubectl get pods <stateful-set-pod> --template '{{.spec.terminationGracePeriodSeconds}}')
kubectl delete statefulset -l app.kubernetes.io/name=MyApp
sleep $grace
kubectl delete pvc -l app.kubernetes.io/name=MyApp
```

## Stop or run the Cronjob with `patch`

You can see, `cronjob` is scheduled workload of `Kubernetes` which trigger on set-time for executing specify job. But sometimes, on during work time, your test job shouldn't work, therefore you will concert about **suspend** state of jobs. You can update state with command

```bash
k patch -n <namespace> cronjobs.batch <cronjobs-name> -p '{"spec": {"suspend": true}}'
```

Enable again by change `true` --> `false`

```bash
k patch -n <namespace> cronjobs.batch <cronjobs-name> -p '{"spec": {"suspend": false}}'
```

Furthermore, you can use `patch` for multiple purpose

- Update a container's image
- Partially update a node
- Disable a deployment `livenessProbe` using json patch
- Update a deployment's replica count

## Updating resources

You can handle graceful restart, rollback version with `roolout` command

```bash
# Graceful restart deployments, statefulset and deamonset
k rollout restart -n <namespace> <type-workload>/<name>

# Rollback version
kubectl rollout undo <type-workload>/<name>
kubectl rollout undo <type-workload>/<name> --to-revision=2

# Check the rollout status
kubectl rollout status -w <type-workload>/<name>
```

Kubernetes has some values with help to distinguish service with each others, specify identifying attributes of objects, attach arbitrary non-identifying metadata to objects, ...

- Label
- Annotations

And you can update that with `kubectl` via `label` and `anotation` command

```bash
# Add a Label
kubectl label pods my-pod new-label=awesome
# Remove a label
kubectl label pods my-pod new-label-  
# Overwrite an existing value
kubectl label pods my-pod new-label=new-value --overwrite  
# Add an annotation
kubectl annotate pods my-pod icon-url=http://goo.gl/XXBTWq     
# Remove annotation
kubectl annotate pods my-pod icon-url-                          
```

Next, you can update autoscale for deployment by command `autoscale`

```bash
kubectl autoscale deployment foo --min=2 --max=10
```

# Setup `metrics-server`

Metrics server will part if you self-hosted your `kubernetes`, It means you need learn how setup `metrics-server` , and this quite very easily. Read more about `metrics-server` at 

- [GitHub - metrics-server](https://github.com/kubernetes-sigs/metrics-server)
- [Kubernetes' Native Metrics and States](https://dev.to/otomato_io/kubernetes-native-metrics-and-states-2p68)

## Installation

Via `kubectl` you can applied manifest

```bash
kubectl apply -f https://github.com/kubernetes-sigs/metrics-server/releases/latest/download/components.yaml
```

Or you can use `helm` to release `metrics-server` chart at [helm](https://artifacthub.io/packages/helm/metrics-server/metrics-server)

```bash
# Add repo to your cluster
helm repo add metrics-server https://kubernetes-sigs.github.io/metrics-server/

# Create the metrics with find the helm-template inside repo
helm upgrade --install metrics-server metrics-server/metrics-server
```

## Troubleshoot

>[!warning]
>Your `metrics-server` will stuck, because it meet problem to not authentication `tls` inside them with `kube-apiserver`

But don't worry about it,  you can bypass this via some trick. Read more about solution at

- [metrics-service in kubernetes not working](https://stackoverflow.com/questions/68648198/metrics-service-in-kubernetes-not-working)
- [metrics-server unable to authenticate to apiserver](https://github.com/kubernetes-sigs/metrics-server/issues/278)

Therefore, the solution will use `edit` command of `kubectl` to edit manifest of deployments `kube-server`, you can do like this

```bash
# First of all, you can configure your editor to nano (Optional), you can't do this step if you prefer vim
export KUBE_EDITOR="nano"

# Use edit to change manifest of deployment
kubectl edit deployments -n kube-system metrics-server
```

Next, you need scroll to `args` of container `metrics-server`, you can change them into

```bash
      - args:
        - --cert-dir=/tmp
        - --secure-port=10250
        - --kubelet-preferred-address-types=InternalIP,ExternalIP,Hostname
        - --kubelet-use-node-status-port
        - --metric-resolution=15s
        - --kubelet-insecure-tls=true # This will help you bypass authentication
```

At the end, your `metrics-server` will restart and running after 30s

![[Pasted image 20240718112540.png]]

However, if you use `helm` to deploy your `metric-server`, you can easier patch it with add more `--set` option.

>[!note]
>Because `args` is a list, so you need add the `--set` with **Curly Braces `{}`**, this syntax tells Helm that the value is a list (array)

```bash {2}
helm install metrics-server metrics-server/metrics-server \
	--set "args={--kubelet-insecure-tls=true}" \
	--wait
```

# Configure Liveness, Readiness and Startup Probes

Kubernetes implement multiple probles type for health check your applications. See more at [Liveness, Readiness and Startup Probes](https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes)

If you want to learn about configuration, use [this documentation](https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/)

>[!tip]
>[Probes](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.30/#probe-v1-core) have a number of fields that you can use to more precisely control the behavior of startup, liveness and readiness checks

- `initialDelaySeconds`: Number of seconds after the container has started before startup, liveness or readiness probes are initiated. **Defaults to 0 seconds. Minimum value is 0.**
- `periodSeconds`: How often (in seconds) to perform the probe. **Default to 10 seconds. The minimum value is 1**
- `timeoutSeconds`: Number of seconds after which the probe times out. **Defaults to 1 second. Minimum value is 1**
- `successThreshold`: Minimum consecutive successes for the probe to be considered successful after having failed. **Defaults to 1. Minimum value is 1.**
- `failureThreshold`: After a probe fails `failureThreshold` times in a row, Kubernetes considers that the overall check has failed: the container is _not_ ready/healthy/live. **Defaults to 3. Minimum value is 1.**
- `terminationGracePeriodSeconds`: configure a grace period for the kubelet to wait between triggering a shut down of the failed container, and then forcing the container runtime to stop that container. **Default is to inherit the Pod-level value for `terminationGracePeriodSeconds` (30 seconds if not specified), and the minimum value is 1.**
## Liveness

>[!info]
>Liveness probes determine when to restart a container. For example, liveness probes could catch a deadlock, when an application is running, but unable to make progress.

If a container fails its liveness probe repeatedly, the kubelet restarts the container.

You can set up `liveness` probe with command configuration

```yaml {15-21}
apiVersion: v1
kind: Pod
metadata:
  labels:
    test: liveness
  name: liveness-exec
spec:
  containers:
  - name: liveness
    image: registry.k8s.io/busybox
    args:
    - /bin/sh
    - -c
    - touch /tmp/healthy; sleep 30; rm -f /tmp/healthy; sleep 600
    livenessProbe:
      exec:
        command:
        - cat
        - /tmp/healthy
      initialDelaySeconds: 5
      periodSeconds: 5
```

Or use can use `liveness` probe with HTTP request configuration

```yaml {3-11}
spec:
containers:
    livenessProbe:
      httpGet:
        path: /healthz
        port: 8080
        httpHeaders:
        - name: Custom-Header
          value: Awesome
      initialDelaySeconds: 3
      periodSeconds: 3
```

You can use another protocol with `liveness`, such as

- [TCP](https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/#define-a-tcp-liveness-probe)
- [gRPC](https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/#define-a-grpc-liveness-probe)

## Readiness

>[!info]
>Readiness probes determine when a container is ready to start accepting traffic. This is useful when waiting for an application to perform time-consuming initial tasks, such as establishing network connections, loading files, and warming caches.

If the readiness probe returns a failed state, Kubernetes removes the pod from all matching service endpoints.

You can try configure `readiness` proble with

```yaml
readinessProbe:
  exec:
    command:
    - cat
    - /tmp/healthy
  initialDelaySeconds: 5
  periodSeconds: 5
```

Configuration for HTTP and TCP readiness probes also remains identical to liveness probes.

>[!info]
>Readiness and liveness probes can be used in parallel for the same container. Using both can ensure that traffic does not reach a container that is not ready for it, and that containers are restarted when they fail.

>[!note]
>Readiness probes runs on the container during its whole lifecycle.

## Startup

>[!info]
>A startup probe verifies whether the application within a container is started. This can be used to adopt liveness checks on slow starting containers, avoiding them getting killed by the kubelet before they are up and running.

If such a probe is configured, it disables liveness and readiness checks until it succeeds.

You can configure for you pod with configuration

```yaml
livenessProbe:
  httpGet:
    path: /healthz
    port: liveness-port
  failureThreshold: 1
  periodSeconds: 10

startupProbe:
  httpGet:
    path: /healthz
    port: liveness-port
  failureThreshold: 30
  periodSeconds: 10
```

And mostly startup for helping Kubernetes to [protect slow starting containers](https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/#define-startup-probes)

>[!note]
>This type of probe is only executed at startup, unlike readiness probes, which are run periodically

# Setup SnapShotter for Elasticsearch

Following this documentation about snapshot with `elasticsearch` for Azure Cloud, explore at [Elastic Cloud on Kubernetes (ECK) Quickstart with Azure Kubernetes Service,Istio and Azure Repository plugin](https://www.linkedin.com/pulse/elastic-cloud-kubernetes-eck-quickstart-azure-repository-ajay-singh/)

You can use `terraform` with `manifest` to apply this configuration

```bash title="elastic_snapshotter.tf"
# https://www.linkedin.com/pulse/elastic-cloud-kubernetes-eck-quickstart-azure-repository-ajay-singh/

resource "kubernetes_secret" "azure_snapshot_secret" {
  metadata {
    name      = "azure-snapshot-secret"
    namespace = var.namespace
  }
  binary_data = {
    "azure.client.default.account" = base64encode(var.remote_state.backup_storage_account_name)
    "azure.client.default.key"     = base64encode(var.remote_state.backup_storage_account_key)
  }
  depends_on = [
    helm_release.elastic_operator
  ]
}

# Register the Azure snapshot with the Elasticsearch cluster
resource "kubectl_manifest" "elasticsearch_register_snapshot" {
  yaml_body  = <<YAML
apiVersion: batch/v1
kind: Job
metadata:
  name: ${var.name}-register-snapshot
  namespace: ${var.namespace}
spec:
  template:
    spec:
      containers:
      - name: register-snapshot
        image: curlimages/curl:latest
        volumeMounts:
          - name: es-basic-auth
            mountPath: /mnt/elastic/es-basic-auth
        command:
        - /bin/sh
        args:
#        - -x # Can be used to debug the command, but don't use it in production as it will leak secrets.
        - -c
        - |
          curl  -s -i -k -u "elastic:$(cat /mnt/elastic/es-basic-auth/elastic)" -X PUT \
          'https://${var.name}-es-http:9200/_snapshot/azure' \
          --header 'Content-Type: application/json' \
          --data-raw '{
            "type": "azure",
            "settings": {
              "client": "default"
            }
          }' | tee /dev/stderr | grep "200 OK"
      restartPolicy: Never
      volumes:
      - name: es-basic-auth
        secret:
          secretName: ${var.name}-es-elastic-user
YAML
  depends_on = [kubectl_manifest.elasticsearch]
}

# Create the snapshotter cronjob.
resource "kubectl_manifest" "elasticsearch_snapshotter" {
  yaml_body  = <<YAML
apiVersion: batch/v1
kind: CronJob
metadata:
  name: ${var.name}-snapshotter
  namespace: ${var.namespace}
spec:
  schedule: "0 16 * * 0"
  concurrencyPolicy: Forbid
  jobTemplate:
    spec:
      template:
        spec:
          nodeSelector:
            pool: infrapool
          containers:
          - name: snapshotter
            image: curlimages/curl:latest
            volumeMounts:
              - name: es-basic-auth
                mountPath: /mnt/elastic/es-basic-auth
            command:
            - /bin/sh
            args:
            - -c
            - 'curl -s -i -k -u "elastic:$(cat /mnt/elastic/es-basic-auth/elastic)" -XPUT "https://${var.name}-es-http:9200/_snapshot/azure/%3Csnapshot-%7Bnow%7Byyyy-MM-dd%7D%7D%3E" | tee /dev/stderr | grep "200 OK"'
          restartPolicy: OnFailure
          volumes:
          - name: es-basic-auth
            secret:
              secretName: ${var.name}-es-elastic-user
YAML
  depends_on = [kubectl_manifest.elasticsearch_register_snapshot]
}

resource "kubectl_manifest" "elastic_cleanup_snapshots" {
  yaml_body = <<YAML
apiVersion: batch/v1
kind: CronJob
metadata:
  name: ${var.name}-cleanup-snapshotter
  namespace: ${var.namespace}
spec:
  schedule: "@daily"
  ttlSecondsAfterFinished: 86400 
  backoffLimit: 3
  concurrencyPolicy: Forbid
  jobTemplate:
    spec:
      template:
        spec:
          nodeSelector:
            pool: infrapool
          containers:
          - name: clean-snapshotter
            image: debian:11.7
            imagePullPolicy: IfNotPresent            
            volumeMounts:
              - name: es-basic-auth
                mountPath: /mnt/elastic/es-basic-auth
            command:
            - /bin/sh
            args:
            - -c
            - |
              # Update and install curl package
              apt update && apt install -y curl

              # Get the date base on decision which mark to deleting
              deletionDate=$(date -d "$date -${var.retention_date} days" +%Y-%m-%d)

              # Get list elasticsearch snapshot with including in deletion date
              listElasticSnapshots=$(curl --insecure -X GET "https://elastic:$(cat /mnt/elastic/es-basic-auth/elastic)@${var.name}-es-http:9200/_cat/snapshots/azure" | awk '{print $1}' | grep -e "$deletionDate")

              # Check if list snapshots are null or not
              if [ "$listElasticSnapshots" = "" ]; then
                  # Ignore deleted snapshots if no snapshots available
                  echo "Not existing your deletion date"
                  exit 0
              else
                  # For remove only or multiple snapshot in deletion date 
                  for snapshot in $listElasticSnapshots;
                  do 
                      res=$(curl -X DELETE --insecure "https://elastic:$(cat /mnt/elastic/es-basic-auth/elastic)@${var.name}-es-http:9200/_snapshot/azure/$snapshot" 2> /dev/null || echo "false") 
                      if [ "$res" != "false" ]; then
                          echo "Deleted $snapshot"
                      else
                          echo "Failed to delete $snapshot"
                      fi
                  done
              fi            
          restartPolicy: OnFailure
          volumes:
          - name: es-basic-auth
            secret:
              secretName: ${var.name}-es-elastic-user
YAML
  depends_on = [kubectl_manifest.elasticsearch_register_snapshot]
}
```

# Assign Pods to Nodes

You have multiple ways to configuration to assign pods to specific nodes depend on a couple of conditions and it's make you easier for control cluster, such as

## Use Node Label and pick it up with `nodeSelector`

Explore at: [nodeSelector](https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#nodeselector) field matching against [node labels](https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#built-in-node-labels)

If you setup couple of tags for your node, you can try to retrieve that with `nodeSelector` for selecting where `pods` be able to spawn into

In the situation, you wanna add more label and supplied it for your deployment, sure you can use `kubectl label` to handle that

```bash
# Add a Label
kubectl label pods my-pod new-label=awesome

# Remove a label
kubectl label pods my-pod new-label-

# Overwrite an existing value
kubectl label pods my-pod new-label=new-value --overwrite
```

View that with `get` command

```bash
kubectl get pods --show-labels
```

You can modify or set `nodeSelector` for picking node or resource matching with label

```yaml {12-13}
# Assumes the existence of the label: node-role.kubernetes.io/master, and tries to assign the pod to the labelled node.
---
apiVersion: v1
kind: Pod
metadata:
  name: pod-node-selector-simple
spec:
  containers:
    - command: ["sleep", "3600"]
      image: busybox
      name: pod-node-selector-simple-container
  nodeSelector:
    node-role.kubernetes.io/master: "" 
```

## Use `affinity` and `anti-affinity`

Documentation: [Affinity and anti-affinity](https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#affinity-and-anti-affinity)

>[!info]
>`nodeSelector` is the simplest way to constrain Pods to nodes with specific labels. Affinity and anti-affinity expands the types of constraints you can define.

<h3>With Node affinity</h3>

 You will have two types

- `requiredDuringSchedulingIgnoredDuringExecution`: The scheduler can't schedule the Pod unless the rule is met. This functions like `nodeSelector`, but with a more expressive syntax.
- `preferredDuringSchedulingIgnoredDuringExecution`: The scheduler tries to find a node that meets the rule. If a matching node is not available, the scheduler still schedules the Pod.

You can specify node affinities using the `.spec.affinity.nodeAffinity`

```yaml
apiVersion: v1
kind: Pod
metadata:
  name: with-node-affinity
spec:
  affinity:
    nodeAffinity:
      requiredDuringSchedulingIgnoredDuringExecution:
        nodeSelectorTerms:
        - matchExpressions:
          - key: topology.kubernetes.io/zone
            operator: In
            values:
            - antarctica-east1
            - antarctica-west1
      preferredDuringSchedulingIgnoredDuringExecution:
      - weight: 1
        preference:
          matchExpressions:
          - key: another-node-label-key
            operator: In
            values:
            - another-node-label-value
  containers:
  - name: with-node-affinity
    image: registry.k8s.io/pause:3.8
```

>[!info]
>You can use the `operator` field to specify a logical operator for Kubernetes to use when interpreting the rules. You can use `In`, `NotIn`, `Exists`, `DoesNotExist`, `Gt` and `Lt`. Explore more about it at [Operators](https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#operators)

You can explore more about extend things with affinity

- [Node affinity weight](https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#node-affinity-weight)
- [Node affinity per scheduling profile](https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#node-affinity-per-scheduling-profile)
- [Inter-pod affinity and anti-affinity](https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#inter-pod-affinity-and-anti-affinity)
- [matchLabelKeys](https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#matchlabelkeys) and [mismatchLabelKeys](https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#mismatchlabelkeys)
- [More practical use-cases](https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#more-practical-use-cases)

Learn more with some article

- [Quan Huynh - DevOpsVN - Kubernetes Series - Bài 18 - Advanced scheduling: node affinity and pod affinity](https://viblo.asia/p/kubernetes-series-bai-18-advanced-scheduling-node-affinity-and-pod-affinity-gAm5y7jqZdb)
- [StackState - Mastering Node Affinity in Kubernetes](https://www.stackstate.com/blog/mastering-node-affinity-in-kubernetes/)

## Use `taint` and `tolerration`

Documentation: [Taints and Tolerations](https://kubernetes.io/docs/concepts/scheduling-eviction/taint-and-toleration/)

One more way to configuration schedule is use `taint` and `tolerration`, opposite with `affnity` because `taint` used for repel a set of pods out of node

But you can use `tolerration` for bypass to schedule workload into pod match with that `taint`

For example, you try to `taint` node like

```bash
# Add taint
kubectl taint nodes node1 key1=value1:NoSchedule

# Remove taint
kubectl taint nodes node1 key1=value1:NoSchedule- 
```

For deploy your workload into node with `taint`, you can use `tolerration` and set it for matching with `taint` configuration for example

```yaml
apiVersion: v1
kind: Pod
metadata:
  name: nginx
  labels:
    env: test
spec:
  containers:
  - name: nginx
    image: nginx
    imagePullPolicy: IfNotPresent
# Configuration
  tolerations:
  - key: "key1"
    operator: "Equal"
    value: "value1"
    effect: "NoSchedule"

# Another way
#  tolerations:
#  - key: "key1"
#    operator: "Exists"
#    effect: "NoSchedule"
```

>[!note]
>The default value for `operator` is `Equal`.

A toleration "matches" a taint if the keys are the same and the effects are the same, and:

- the `operator` is `Exists` (in which case no `value` should be specified), or
- the `operator` is `Equal` and the values should be equal.

The allowed values for the `effect` field are:

`NoExecute`

This affects pods that are already running on the node as follows:

`NoSchedule`

No new Pods will be scheduled on the tainted node unless they have a matching toleration. Pods currently running on the node are **not** evicted.

`PreferNoSchedule`

A "preference" or "soft" version of `NoSchedule`. The control plane will _try_ to avoid placing a Pod that does not tolerate the taint on the node, but it is not guaranteed.

>[!warning]
>You can put multiple taints on the same node and multiple tolerations on the same pod. The way Kubernetes processes multiple taints and tolerations is like a filter: start with all of a node's taints, then ignore the ones for which the pod has a matching toleration; the remaining un-ignored taints have the indicated effects on the pod. In particular,
>- if there is at least one un-ignored taint with effect `NoSchedule` then Kubernetes will not schedule the pod onto that node
>- if there is no un-ignored taint with effect `NoSchedule` but there is at least one un-ignored taint with effect `PreferNoSchedule` then Kubernetes will _try_ to not schedule the pod onto the node
>- if there is at least one un-ignored taint with effect `NoExecute` then the pod will be evicted from the node (if it is already running on the node), and will not be scheduled onto the node (if it is not yet running on the node).

If you want to explore use-case and example, find out with

- [Example Use Cases](https://kubernetes.io/docs/concepts/scheduling-eviction/taint-and-toleration/#example-use-cases)
- [Taint based Evictions](https://kubernetes.io/docs/concepts/scheduling-eviction/taint-and-toleration/#taint-based-evictions)
- [Taint Nodes by Condition](https://kubernetes.io/docs/concepts/scheduling-eviction/taint-and-toleration/#taint-nodes-by-condition)

# Map external service inside Kubernetes

In some situations, if you wanna use external resource, such as `minio`, you can consider to setup couple method of Kubernetes for permitting us do stuff like [NAT Network](https://www.vmware.com/topics/network-address-translation)

When you inspect `kubectl` command and `kubernetes` concept, you will know about network structure inside Kubernetes, including

![[thumbnail-kubernetes-network.png]]

- [Service](https://kubernetes.io/docs/concepts/services-networking/service/)
- [Ingress](https://kubernetes.io/docs/concepts/services-networking/ingress/)
- [Endpoint](https://kubernetes.io/docs/concepts/services-networking/service/)
- [EndpointSlieces](https://kubernetes.io/docs/concepts/services-networking/service/#endpointslices)

## Use service without selector

When you work with Kubernetes, you usually meet `Service` and `Ingress` for mapping service but stand behind, It use `Endpoint` for define how the service make conversation with `pod`, so we can use this `endpoint` to define external service. Explore more about at [Service without selectors](https://kubernetes.io/docs/concepts/services-networking/service/#services-without-selectors)

>[!info]
>Services most commonly abstract access to Kubernetes Pods thanks to the selector, but when used with a corresponding set of [EndpointSlices](https://kubernetes.io/docs/concepts/services-networking/endpoint-slices/) objects and without a selector, the Service can abstract other kinds of backends, including ones that run outside the cluster.

Luckily, I found the solution to create external service and use that inside Kubernetes, [StackOverFlow - How to explicitely define an Endpoint of an Kubernetes Service](https://stackoverflow.com/questions/59412883/how-to-explicitely-define-an-endpoint-of-an-kubernetes-service) and I reuse that for setup my MinIO for example via local connection

```yaml title="service.yaml"
apiVersion: v1
kind: Service
metadata:
  name: external-minio
spec:
  ports:
    - protocol: TCP
      port: 9090
      targetPort: 9090
```

```yaml title="endpoint.yaml"
apiVersion: v1
kind: Endpoints
metadata:
  name: external-minio
subsets:
  - addresses:
      - ip: 192.168.96.69
    ports:
      - port: 9090
```

Now you can use `service` to connect directly into your external service via Kubernetes components, you can do with strategies for setup `ingress` and map DNS for your external service via `ingress` controller, such as `nginx`, `haproxy`, ...

```yaml title="ingress.yaml"
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: nginx-minio
spec:
  ingressClassName: nginx
  rules:
  - host: minio.example.xyz
    http:
      paths:
      - backend:
          service:
            name: external_minio
            port:
              number: 9090
        path: /
        pathType: Prefix
status:
  loadBalancer: {}
```

## Use ExternalName Service

If you gracefully update the documentation, you will see Kubernetes that have four service methodology, and one of them is rarely know about it, that's [ExternalName](https://kubernetes.io/docs/concepts/services-networking/service/#externalname)

`ExternalName` permits to map service to DNS name, you can imagine if you have database with FQDN, you can try to map your service as DNS for resolve this location, similarly `CNAME`

You can follow this article to create once for your own [How to use a Kubernetes External Service](https://www.kubecost.com/kubernetes-best-practices/kubernetes-external-service/)

```yaml title="service.yaml" {7-8}
apiVersion: v1
kind: Service
metadata:
  name: httpbin-service
  namespace: default
spec:
  type: ExternalName
  externalName: httpbin.org
```

>[!info]
> An External Service pointing to [httpbin.org](https://httpbin.org/), a simple HTTP request/response service. It's a valuable tool for testing and debugging as it can simulate various HTTP responses.

# Longhorn maintaining

If you go for double-check `longhorn`, you should consider to double-check couple of contents

- [Harvester - Evicting Replicas From a Disk (the CLI way)](https://harvesterhci.io/kb/evicting-replicas-from-a-disk-the-cli-way/)
- [Longhorn - Node Maintenance and Kubernetes Upgrade Guide](https://longhorn.io/docs/1.8.1/maintenance/maintenance/)
- [Longhorn Manual Testcase - Test Node Delete](https://longhorn.github.io/longhorn-tests/manual/release-specific/v1.1.1/delete-node/)

When you encounter the issue your Node mask `down` state in your `kubernetes` like this

![[Pasted image 20250321170118.png]]

It can come from a couple of issue, such as

- [(BUG) Wrong nodeOrDiskEvicted collected in node monitor](https://github.com/longhorn/longhorn/issues/4143#issue-1276280630)
- [(BUG) Unable to delete node: "spec and status of disks on node are being syncing and please retry later"](https://github.com/longhorn/longhorn/issues/4370)
- [(BUG) Delete kubernetes node did not remove node.longhorn.io](https://github.com/longhorn/longhorn/issues/7475)

## Completely Solutions

In my experience, I just combine multiple steps from 3 source above and gather this workaround like

>[!warning]
>This workaround will only spend for state node with no-disk inside, if the node exist disk and replica, you should follow [Harvester - Evicting Replicas From a Disk (the CLI way)](https://harvesterhci.io/kb/evicting-replicas-from-a-disk-the-cli-way/) to evict all replica for preventing mismatch

1. Drain node for maintaining

```bash
kubectl drain <node-name> --ignore-daemonset --delete-emptydir-data --force --grace-period=-1
```

Double-check the state of whole pods turn back and terminate on this node

2. Taint node for remove longhorn stuff out of this node

```bash
kubectl taint nodes <node-name> nodetype=storage:NoExecute
```

Double-check the state of pod related in daemonset of longhorn kick out of node.

>[!warning]
>It's will turn down your pod run in this node, so remember `cordon` `drain` and `taint`. It will keep your application to prevent downtime

3. Now we can delete `nodes.longhorn.io` via UI or CLI

Use CLI

```bash
kubectl delete -n <longhorn-ns> nodes.longhorn.io node-name
```

Use UI

![[Pasted image 20250321170118.png]]

Click Remove Node and Click Ok. Now your longhorn node will be removed

4. Next we `untaint` node for return longhorn stuff to this node one more time, but should be `uncordon` for preventing stuck

```bash
kubectl uncordon <node-name>
```

```bash
kubectl taint nodes <node-name> nodetype=storage:NoExecute-
```

Follow the `kubectl` and `daemonset` application of longhorn will install again, and your node will be return. If you wanna know about `taint`, you should read at [Kubernetes - Taints and Tolerations](https://kubernetes.io/docs/concepts/scheduling-eviction/taint-and-toleration/)

## Trick Solution

>[!quote]
>Sometimes, the above stuff will not make you feel comfortable, for example, if your node become huge than ever like (200GB Memory Reserve), 100% for sure you don't wanna touch any in this node for not cause downtime

So that's why I have experience and give a try to retrieve this trick, but first of all, if you stuck on the step delete longhorn nodes because in couple of situations, your node will stuck with the validation of `longhorn-webhook-validator`. So you can follow this solution to ignore that stuck at [(BUG) Wrong nodeOrDiskEvicted collected in node monitor](https://github.com/longhorn/longhorn/issues/4143#issue-1276280630)

![[Pasted image 20250326080709.png]]

- Disable the validator through `longhorn-webhook-validator`, just need to run `edit` command with `kubectl`

```bash
kubectl edit validatingwebhookconfigurations.admissionregistration.k8s.io longhorn-webhook-validator
```

- Delete the rule for node validation and save it (usually it is first rule)

```bash
  - apiGroups:
    - longhorn.io
    apiVersions:
    - v1beta2
    operations:
    - UPDATE
    resources:
    - nodes
    scope: Namespaced
```

- Now, if you lucky, your node will be erase following the rule updated, but not you can use `kubectl` or longhorn-ui to delete disk or not what you want. In my situations, I delete longhorn node stuck with command

```bash
kubectl delete nodes.longhorn.io <name-node>
```

- If you wanna turn this node back again, It has trick by deleting pods `longhorn-manager` in that node

```bash
# Find it via -o wide to see what manager running in that node
kubectl get pods -o wide | grep -e "longhorn-manager"

# Next if you detected it, you can delete this pod for restarting this
kubectl delete pods <name-longhorn-managers>
```

Now your node will one more time addition again, it's will install `instance-manager` for your longhorn node

- Lastly, you should regenerate rule again by deleting pods managed it, via command

```bash
 kubectl delete pod -l app=longhorn-admission-webhook
```

Turn back again and you will see your node will be added successfully, if need you should be restart deployment `longhorn-driver-deployer` for reinstalling driver on this node, but carefully

```bash
kubectl rollout restart deployment/longhorn-driver-deployer
```

# Debug Kubernetes with Pods

## Playground with troubleshoot pods

You can create `stateless` pods with no deployments for purpose

- Check and validate the networking in node, cluster like DNS resolve, health check
- Restore and Backup DB
- Debug or access service internal

For doing that, you need to use `kubectl`

1. Use `kubectl` for create manifest of pod

```bash
k run <name-pod> --image=debian:11.7 --dry-run=client -o yaml > pods.yaml

apiVersion: v1
kind: Pod
metadata:
  creationTimestamp: null
  labels:
    run: <name-pod>
  name: <name-pod>
spec:
  containers:
  - image: debian:11.7
    name: <name-pod>
    resources: {}
  dnsPolicy: ClusterFirst
  restartPolicy: Always
status: {}
```

2. Customize your pods, for keep alive, you should set command of pod to `tail -f /dev/null`

```yaml {13-16}
apiVersion: v1
kind: Pod
metadata:
  creationTimestamp: null
  labels:
    run: <name-pod>
  name: <name-pod>
spec:
  containers:
  - image: debian:11.7
    name: <name-pod>
    resources: {}
    # Another command: sleep 3600
	command:
	  - tail
	  - -f
	  - /dev/null
  dnsPolicy: ClusterFirst
  restartPolicy: Always
status: {}
```

3. Run `apply` command with manifest

```bash
k apply -f pods.yaml
```

4. Wait few second, exec to the pods with command

```bash
k exec --tty --stdin pods/xxxx -- /bin/bash
```

5. Once you’ve finished testing, you can press Ctrl+D to escape the terminal session in the Pod. Pod will continue running afterwards. You can keep try with command step 4 or delete.

```bash
kubectl delete pod xxxx
```

>[!note]
>Usually, `curlimages/curl` is regular used. Try to create new pod with fast as possible
>```bash
># Normal command
>kubectl run mycurlpod --image=curlimages/curl -i --tty -- sh
># Delete pod when finish or exit with `--rm` option
>kubectl run mycurlpod --image=curlimages/curl -i --tty --rm -- sh
>```

## Debug networking with pod

Honestly to say, Network is one of things hard to learn and control with any system, so to let anything become more easier, we need to prepare a couple of solution to hand on. Following the [Blog - Cách mình troubleshoot network trong Kubernetes bằng một Pod đa năng (Vietnamese)](https://devops.vn/posts/cach-minh-troubleshoot-network-trong-kubernetes-bang-mot-pod-da-nang/), the author lists for us some image to take a hand for this debug

- [`praqma/network-multitool`](https://hub.docker.com/r/praqma/network-multitool) - Include `curl`, `telnet`, `iperf3`, `web server` (Simple Level)
- [`wbitt/network-multitool`](https://hub.docker.com/r/wbitt/network-multitool) - Include multiple tools, also `tcpdump` or `tcptraceroute` (Immediately Level)
- [`nicolaka/netshoot`](https://hub.docker.com/r/nicolaka/netshoot) - Wide range tools with superb like `iptable`, `tshark`, ... (Complex Level)

For playground with those one, you just need only spin off one of this pod into Kubernetes Cluster with `kubectl` command

```bash
# If you want to spin up a throw away container for debugging
kubectl run tmp-shell --rm -i --tty --image your_req_image -- /bin/bash

# If you want to spin up a container on the host's network namespace.
kubectl run tmp-shell --rm -i --tty --overrides='{"spec": {"hostNetwork": true}}' --image your_req_image -- /bin/bash
```

# OOM Killed

>[!info]
>OOM (Out of Memory) is one of popular type of error in Kubernetes Cluster, but you know about how many does this error represent ? Let's take a look below for find more techniques for investigate and resolve your problems
## In Kernel Layer

After read this article [Medium - Tracking Down “Invisible” OOM Kills in Kubernetes](https://medium.com/@reefland/tracking-down-invisible-oom-kills-in-kubernetes-192a3de33a60), I actually figure out I have something great experience to encounter the problem with OOM in Kernel, It's hard to see if I only work in Cloud

![[Pasted image 20250530105710.png|center]]

When you double-check, you OOM is not executing at Kubernetes Layer, it means your pod will not restart if meet limit **(NOTE: this really's strange, in my case our application run with multiple child process in parent, and it's only killed child instead parent)**

You can use `journalctl` to double-check this OOM killed

```bash
journalctl --utc -ke
```

This command allow you use `journalctl` to read information from kernel, and expose it into `utc` time. First of all, it's really easier for debugging than using another tool like `dmesg` (same result)

![[Pasted image 20250530112040.png]]

Now you can see the error about OOM and figure out what happen with your application, if you use `RKE2`, you can double-check your killed process corresponds to what container

```bash
ctr -a /run/k3s/containerd/containerd.sock -n k8s.io containers ls | grep -e "<id-container>"
```

# RKE2 Network DNS Debugging

>[!question]
>If you've already faced or are currently facing - **Kubernetes DNS issues**, you know they can create incredibly frustrating debugging moments that are far from easy. Consequently, I dedicated two days to learning and resolving the specific problem detailed below. This tutorial outlines precisely how I fixed it. Be sure to take note of this one!

![[Pasted image 20250711145442.png]]

In my experience, when attempting to self-host Kubernetes clusters, specifically on-premise solutions like K3s, RKE2, or other local Kubernetes setups, you're likely to encounter a specific problem. Your pods might spin up, and components like `CoreDNS`, `CNI`, `KubeProxy`, and `Kubelet` appear to be functioning perfectly, yet your pods cannot communicate with services to resolve domains.

This issue then cascades, causing significant problems for `health-checks`, `InitContainers`, `Jobs`, `Prehooking`, and more, leaving you unsure where to even begin troubleshooting. Let's list a couple of potential reasons, and I will separate into three levels, **Rare, Unique and Special** 

- **(Rare)** Your CoreDNS is in wrong configuration and CoreDNS can't resolve your service domain with current configuration. These issues linked to

	- [GitHub RKE2 - Containers can't resolve hostnames](https://github.com/rancher/rke2/discussions/6168)
	- [Blog - Pod DNS Problems](https://blog.differentpla.net/blog/2022/02/25/pod-dns-problems/)

- **(Special)** The [Checksum TX](https://www.kernel.org/doc/html/next/networking/checksum-offloads.html) is wrong configuration or not able fit with your kernel version in your network Interface, honestly to say if you encounter this problem, that ain't gonna easy for understanding

	- [Medium - Resolving Flannel-Related DNS and Metrics Server Issues in RKE2 Kubernetes on Ubuntu 22.04](https://medium.com/@ozkanpoyrazoglu/resolving-flannel-related-dns-and-metrics-server-issues-in-rke2-kubernetes-on-ubuntu-22-04-7feb5fb21a14)
	- [GitHub RKE2 - RKE2 Cluster running Calico seemingly losing UDP traffic when transiting through service IP to remotely located pod](https://github.com/rancher/rke2/issues/1541)
	- [GitHub Calico - bad udp cksum when using vxlan](http://github.com/projectcalico/calico/issues/4865)

- **(Unique)** Firewall is turning on and there are some rules you settle up but make conflict with RKE2 or K3S, including `firewalld`, `ufw` or `iptables`. This one is not simple if you doesn't understand what's going on when turn on, turn off any rules in bunch of this 😄

	- [RKE2 - Firewalld conflicts with default networking](https://docs.rke2.io/known_issues#firewalld-conflicts-with-default-networking)
	- [K3s - Iptables Legacy Problems](https://docs.k3s.io/known-issues#iptables)
	- [K3s - UFW should be disabled](https://docs.k3s.io/installation/requirements?os=debian#operating-systems)

- **(Special)** Other situation relate with your kernel version, CNI, Network Policy, IP Exhaustion, Open Port, ...

	- [K3s - Inbound Rules for K3s Nodes](https://docs.k3s.io/installation/requirements#inbound-rules-for-k3s-nodes)
	- [Rancher Issue - Configure K3s on EC2](https://slack-archive.rancher.com/t/13267212/i-need-urgent-help-please-i-m-trying-to-configure-k3s-on-ec2)
	- [RKE2 - Known Issues and Limitations](https://docs.rke2.io/known_issues)

That's why you should make the checklist about DNS for your RKE2 or any selfhosted Kubernetes to prevent it

- Always check out firewall because It's really non sense with your RKE2 and K3s, let them do it for yourself

	```bash
	# Disable Uncomplicated Firewall
	ufw disable
	```

- Check your `iptables` rules and, if possible, decline anything related to **UDP/53** traffic. Specifically, if you find an `iptables` rule referencing IP **10.43.0.10 on Port 53**, this could potentially be a risky configuration

	```bash
	# Check IP table rules
	sudo iptables -L -n -v --line-numbers
	
	# If you seen DROP with 53 and 10.43.0.10, e.g
	# Chain OUTPUT (policy ACCEPT 0 packets, 0 bytes)
	# num pkts bytes target prot opt in out source destination 
	# 1 0 0 DROP udp -- * * 0.0.0.0/0 10.43.0.10 udp dpt:53 
	# 2 ...
	# You should delete this rule with 
	## Delete by Specification
	sudo iptables -D OUTPUT -p udp --dport 53 -d 10.43.0.10 -j DROP
	## Delete by line number
	sudo iptables -D <CHAIN_NAME> <LINE_NUMBER>
	```

>[!warning]
>If you use or apply rule with higher firewall, like `firewalld` or `ufw`, you should handle the firewall deletion at there firewall instead `iptables` to prevent conflict

- **(Option - 1 )**, If the firewall doesn't a target, you should care about the configuration of CoreDNS which actually handle the resolve domain, both external and internal

	```bash {7,19}
	# Edit the configmap of your CoreDNS
	kubectl edit cm -n kube-system rke2-coredns-rke2-coredns
	
	# Enhance the log and change default forward from
	# /etc/resolv.conf --> 8.8.8.8
	.:53 {
		log # Enable log
	    errors 
	    health  {
	        lameduck 5s
	    }
	    ready 
	    kubernetes   cluster.local  cluster.local in-addr.arpa ip6.arpa {
	        pods insecure
	        fallthrough in-addr.arpa ip6.arpa
	        ttl 30
	    }
	    prometheus   0.0.0.0:9153
	    forward   . 8.8.8.8 # Instead for /etc/resolv.conf
	    cache   30
	    loop 
	    reload 
	    loadbalance 
	}
	
	# Restart your CoreDNS
	kubectl rollout restart deployment -n kube-system rke2-coredns-rke2-coredns
	```

- **(Option - 2)**, Re apply your RKE2 with new version `kernel` via APT. Read more at [[Awesome Linux Troubleshoot#Update Ubuntu new version|Update Ubuntu new version]]
- **(Option - 3)** The Checksum TX is acutally problem, because I really ware this problem related to Ubuntu Server 20.04 with Calico or Flannel CNI, so it's up to you for try and test but the temporary solution because when your machine reboot, it will restore to default configuration. In the best way, you can write the script and apply it as `systemd` in your system like [Medium - Resolving Flannel-Related DNS and Metrics Server Issues in RKE2 Kubernetes on Ubuntu 22.04](https://medium.com/@ozkanpoyrazoglu/resolving-flannel-related-dns-and-metrics-server-issues-in-rke2-kubernetes-on-ubuntu-22-04-7feb5fb21a14)

# Kubernetes Multi-Cluster Approach and Strategy Matrix

![[design-multi-cluster-with-glb.png]]

**References for more information**

- [Apptio - Kubernetes Multi-Cloud](https://www.apptio.com/topics/kubernetes/multi-cloud/)
- [Plural - Kubernetes Multi-Cluster: A Practical Guide](https://www.plural.sh/blog/kubernetes-multi-cluster-guide/) 🌟 **(Recommended)**
- [Tigera - What Is Multi-Cluster Kubernetes?](https://www.tigera.io/learn/guides/kubernetes-networking/kubernetes-multi-cluster/) 🌟 **(Recommended)**
- [GroundCover - Multi-cluster Kubernetes: Benefits, Challenges and Tools](https://www.groundcover.com/blog/kubernetes-multi-cluster)
- [CNCF - Simplifying multi-clusters in Kubernetes](https://www.cncf.io/blog/2021/04/12/simplifying-multi-clusters-in-kubernetes/)
- [Medium - GitOps at Scale: Mastering Multi-Cluster Management and Advanced Patterns](https://blog.devops.dev/gitops-at-scale-mastering-multi-cluster-management-and-advanced-patterns-ac335f11be46)
- [Medium - Multi-Cluster & Disaster Recovery: Building a Global Kubernetes Architecture That Never Sleeps](https://blog.devops.dev/multi-cluster-disaster-recovery-building-a-global-kubernetes-architecture-that-never-sleeps-fcaf5b0e352a)
- [Medium - Kubernetes multi-cluster implementation in under 10 minutes](https://medium.com/itnext/kubernetes-multi-cluster-implementation-in-under-10-minutes-2927952fb84c)
- [DevOps VN - Thiết kế Multi-Cluster / Multi-Environment Strategy: dev~staging~prod như thế nào để vừa an toàn vừa nhanh?](https://devops.vn/posts/thiet-ke-multi-cluster-multi-environment-strategy-devstagingprod-nhu-the-nao-de-vua-an-toan-vua-nhanh/) 🌟 **(Recommended)**
- [Plural - Simplifying Kubernetes Multi-Region Management: Challenges & Solutions](https://www.plural.sh/blog/managing-multi-region-kubernetes-deployments-with-plural/) 🌟 **(Recommended)**
- [Youtube - Pods Everywhere! InterLink: A Virtual Kubelet Abstraction Streamlining HPC… - Diego Ciangottini](https://www.youtube.com/watch?v=M3uLQiekqo8)
- [AWS - Hybrid and Multi-Region Kubernetes Orchestration Using Kublr](https://aws.amazon.com/blogs/apn/hybrid-and-multi-region-kubernetes-orchestration-using-kublr/)
- [AWS - Running AWS Fargate with virtual-kubelet](https://aws.amazon.com/blogs/opensource/aws-fargate-virtual-kubelet/)
- [Blog - Scheduling simulations and ghosts in the cluster 🪄](https://vibhavstechdiary.substack.com/p/scheduling-simulations-and-ghosts)
- [Medium - Multi-Cluster & Disaster Recovery: Building a Global Kubernetes Architecture That Never Sleeps](https://blog.devops.dev/multi-cluster-disaster-recovery-building-a-global-kubernetes-architecture-that-never-sleeps-fcaf5b0e352a)
- [Tigera - Secure and Scalable Kubernetes for Multi-Cluster Management](https://www.tigera.io/blog/secure-and-scalable-kubernetes-for-multi-cluster-management/)
- [Cilium - Multi-Cluster Kubernetes Explained](https://cilium.io/blog/2026/06/13/multi-cluster-kubernetes-explained/) 🌟 **(Recommended)**
## Multi-Cluster "Centric" Decision Matrix

| **Architectural Centric**                       | **Core Philosophy**                                                                                                                                                                                                                               | **When to Choose This Strategy (Triggers)**                                                                                                                                                                            | **Key Open-Source & Enterprise Tools**                                                                                                                                         | **The Reality Check (Trade-offs)**                                                                                                                                                                         |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1. Cluster-Centric** _(Infrastructure-First)_ | **The infrastructure dictates the workload.**<br><br>Clusters are rigid, highly governed boundaries (e.g., "The US-East Compliance Cluster"). Workloads must adapt to the cluster's predefined configurations.                                    | • Strict regulatory environments (HIPAA, GDPR).<br><br>• Large operations teams prioritizing absolute predictability.<br><br>• Fixed perimeter security requirements.                                                  | • **Open Cluster Management (OCM)**<br><br>• SUSE Rancher Prime<br><br>• Cluster API (CAPI)<br><br>• Red Hat Advanced Cluster Management                                       | • **Pro:** High compliance and easy security audits.<br><br>• **Con:** Reduces developer flexibility; configurations tend to drift if not tightly controlled.                                              |
| **2. Application-Centric** _(Workload-First)_   | **The workload dictates the infrastructure.**<br><br>Clusters are viewed as interchangeable pools of compute. The developer defines application requirements, and a placement engine dynamically schedules it.                                    | • High-velocity SaaS deployments across global environments.<br><br>• Teams running ephemeral or short-lived environments.<br><br>• Prioritizing abstracting K8s away from developers.                                 | • **Argo CD ApplicationSets** (Cluster Generators)<br><br>• **Karmada** (Cloud-Native Federation)<br><br>• KubeVela / Plural<br><br>• OCM Placement API                        | • **Pro:** Complete developer autonomy and highly flexible scaling.<br><br>• **Con:** Requires complex traffic-routing policies and robust deployment automation.                                          |
| **3. Network-Centric** _(Connectivity-First)_   | **The mesh unifies the fleet.**<br><br>Individual cluster control planes are secondary. The focus is on building a flat, secure cross-cluster network overlay where services communicate seamlessly.                                              | • Massive microservice architectures spread across clouds/regions.<br><br>• Low-latency cross-cluster service discovery is a hard requirement.<br><br>• High Availability with active-active traffic routing.          | • **Cilium ClusterMesh** (eBPF-powered)<br><br>• Istio Multi-Cluster (Primary-Remote)<br><br>• Linkerd Multi-Cluster<br><br>• Traefik Hub / Geo-routing                        | • **Pro:** Elegant service-to-service discovery across boundaries without public entry points.<br><br>• **Con:** High networking cognitive load; failure troubleshooting requires deep eBPF/BGP expertise. |
| **4. Data-Centric** _(State & Gravity-First)_   | **Compute follows the storage layer.**<br><br>Architecture is designed around _data gravity_ (the concept that data is heavy and expensive to move). Clusters are deployed strictly where data residency or low-latency stateful access dictates. | • Edge computing / IoT deployments processing local data.<br><br>• Massive data analytics or AI/ML training jobs targeting localized datastores.<br><br>• High-volume transaction engines.                             | • **CockroachDB** (Multi-Region / Distributed K8s native)<br><br>• Rook / Ceph<br><br>• KubeStellar<br><br>• Portainer / Ondat                                                 | • **Pro:** Bulletproof data compliance, high local read/write performance.<br><br>• **Con:** State synchronization across clusters introduces massive latency or synchronization conflicts.                |
| **5. Split-by-Service** _(Functional-First)_    | **Heterogeneous clusters for specialized roles.**<br><br>Clusters are deliberately separated by their functional requirements or underlying hardware dependencies instead of environments.                                                        | • Teams blending standard web applications with heavy GPU workloads (AI/ML).<br><br>• Separating untrusted third-party code from internal operations.<br><br>• Optimizing cloud spend via targeted compute node pools. | • **Karpenter** (Just-in-time node provisioning)<br><br>• **HAMi** (GPU sharing/scheduling operators)<br><br>• Ray on Kubernetes (KubeRay)<br><br>• Volcano (Batch scheduling) | • **Pro:** High cost efficiency and optimal resource utilization.<br><br>• **Con:** Cross-service communication becomes complex, requiring strict API gateways or inter-cluster meshes.                    |

## Multi-Cluster "Aproach" Strategies

Here is the evolutionary matrix of multi-cluster strategies, moving from the earliest approaches to modern production-grade standards.

| **Generation / Strategy**                                          | **The Core Concept & Visual Metaphor**                                                                                                                                                                                                                                                       | **Evolution Period**                            | **Key Open-Source Tools**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | **Pros**                                                                                                                                                                                                                                                  | **Cons**                                                                                                                                                                                                       |
| ------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1. The Island Model** _(Siloed / Independent)_                   | **"Every Cluster is an Isolated Kingdom"**<br><br>Each cluster is built, upgraded, and managed completely independently. Engineers manually switch contexts to deploy apps.                                                                                                                  | 2015 – 2018 _(Early K8s Days)_                  | • `kubectl` (context switching)<br><br>• Bash / Python automation scripts<br><br>• Ansible / Terraform                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | • Total isolation; a failure in one cluster cannot affect another.<br><br>• Simplest conceptual model to understand.                                                                                                                                      | • Severe configuration drift across environments.<br><br>• Massive operational fatigue as the number of clusters grows.<br><br>• No native cross-cluster communication.                                        |
| **2. Kubernetes Federation** _(KubeFed v1 / v2)_                   | **"The Single Emperor Control Plane"**<br><br>An umbrella "Federation Control Plane" sits above all clusters. You submit a single configuration to the master API, and it attempts to duplicate or split resources across downstream clusters.                                               | 2017 – 2021 _(The Experimental Era)_            | • **[KubeFed](https://github.com/kubernetes-retired/kubefed)** _(v1 & v2 - now archived/deprecated)_, e.g: **[mck8s](https://github.com/moule3053/mck8s)**<br><br>• Early prototype frameworks                                                                                                                                                                                                                                                                                                                                                                                                         | • Single API endpoint to manage workloads globally.<br><br>  <br><br>• Native cross-cluster replica scheduling.                                                                                                                                           | • **Extremely high architectural complexity.**<br><br>• Custom Resource Definitions (CRDs) broke easily across federated boundaries.<br><br>• If the federation master crashed, downstream cluster sync froze. |
| **3. GitOps Hub-and-Spoke** _(Modern Standard)_                    | **"Git is the Source of Truth; The Hub is the Operator"**<br><br>Instead of unifying the Kubernetes APIs, this approach unifies the **State** via Git. A central management cluster (Hub) reads Git manifests and uses push/pull mechanics to deploy to target downstream clusters (Spokes). | 2020 – Present _(The Production Baseline)_      | • **[Argo CD](https://argo-cd.readthedocs.io/en/stable/)** _(utilizing ApplicationSets & Cluster Generators)_<br><br>• **[Flux CD](https://fluxcd.io/)**<br><br>• **[Crossplane](https://www.crossplane.io/)** _(for provisioning the clusters via GitOps)_                                                                                                                                                                                                                                                                                                                                            | • Highly scalable; easily manages dozens of clusters.<br><br>• Zero configuration drift (Git matches live state).<br><br>• Loose coupling: if the Hub fails, downstream apps keep running normally.                                                       | • Spoke clusters still lack network connectivity with each other out-of-the-box.<br><br>• The central GitOps controller needs administrative access credentials to all spoke clusters.                         |
| **4. Advanced Fleet Orchestration & Mesh** _(Cutting-Edge Modern)_ | **"The Connected Living Ecosystem"**<br><br>  <br>  <br><br>Combines declarative cluster lifecycle management (treating clusters as programmatic objects) with high-performance eBPF networking to create a flat cross-cluster network overlay.                                              | 2022 – Present _(The Platform Engineering Era)_ | • **[Cluster API (CAPI)](https://cluster-api.sigs.k8s.io/)** _(Lifecycle)_<br><br>  <br><br>• **[Cilium ClusterMesh](https://cilium.io/use-cases/cluster-mesh/)** _(Networking)_<br><br>  <br><br>• **[Rancher Fleet](https://fleet.rancher.io/) / [Open Cluster Management (OCM)](https://open-cluster-management.io/) / [KubeFleet](https://github.com/kubefleet-dev/kubefleet) / [Sveltos](https://github.com/projectsveltos/sveltos) / [AKS Fleet](https://github.com/Azure/fleet)** _(Fleet Management)_<br><br>  <br><br>• **[Karmada](https://karmada.io/)** _(Modern Cloud-Native Federation)_ | • **True multi-cluster service discovery** (Pods in Cluster A can talk directly to Pods in Cluster B securely via eBPF).<br><br>  <br><br>• Dynamic, programmatic scale-out of infrastructure.<br><br>  <br><br>• High Availability & localized failover. | • Requires deep networking expertise (eBPF, BGP, routing).<br><br>  <br><br>• High initial design and setup overhead.<br><br>  <br><br>• Significant cognitive load to maintain day-2 operations.              |

**The Island Model (Manual)**

Imagine you have three servers in three different regions. To deploy an update, your script must sequentially connect to Server 1, execute a command, switch tokens, connect to Server 2, execute a command, and so on. If Server 2 fails halfway through, your environment is left in a broken, half-updated state.

**The Federation Model (Centralized API)**

Imagine a giant proxy. You tell the proxy: _"I want 10 replicas of my application spread across the world."_ The proxy handles the math, talking to the individual clusters for you. However, if one cluster runs a slightly different Kubernetes version or lacks a specific storage class, the proxy configuration breaks, blocking the entire system.

Explore more about Federation with Kubernetes at

- [Tigera - Kubernetes Federation (KubeFed): Mastering Multi-Cluster Management](https://www.tigera.io/learn/guides/kubernetes-security/kubernetes-federation/)
- [Trilio - KubeFed Explained: Kubernetes Federation Guide](https://trilio.io/resources/kubefed/)

**GitOps Hub-and-Spoke (State Synchronization)**

Think of this like a television broadcast network. You don't configure individual TVs. Instead, you update the video file at the central studio (your Git repository).

- The **[Argo CD ](https://argo-cd.readthedocs.io/en/stable/)Hub** reads the repository and uses an `ApplicationSet`.
- It looks at a list of cluster targets and broadcasts the specific configuration overlay to Cluster-Dev, Cluster-Staging, and Cluster-Prod simultaneously.
- If a cluster loses connection to the hub, it safely continues broadcasting its last known state until connection is restored.

![[thumbnail-argocd-hub-and-spoke-arch.png]]

**Advanced Fleet Orchestration & Mesh (Unified Ecosystem)**

In this model, the boundaries between clusters become transparent to the software layer.

- You use **[Cluster API (CAPI)](https://cluster-api.sigs.k8s.io/)** to define your clusters in code. If you need a new environment, you commit a manifest, and a new downstream cluster automatically spins up (e.g., an RKE2 or K3s cluster on bare-metal or cloud infrastructure).
- Simultaneously, **[Cilium ClusterMesh](https://cilium.io/use-cases/cluster-mesh/)** connects their control planes at the network layer. If a service running in your Staging cluster needs to query a global shared database service in a management cluster, it can call `database.shared.svc.cluster.local` natively. Cilium routes that traffic safely across cluster borders using encrypted eBPF tunnels without needing public ingresses or complex reverse proxies.

![[thumbnail-fleet-orchestration-k8s.png]]
## Multi-Cluster "Team Size" Matrix

>[!note]
>Designing a Kubernetes architecture that seamlessly combines **multi-cluster**, **multi-tenant**, and **multi-environment (Dev/Staging/Prod)** strategies is the ultimate goal of modern Platform Engineering. The primary challenge is balancing two opposing forces: **Isolation (Security & Blast Radius)** vs. **Velocity (Operational Overhead & Cost)**.

| **Strategy Dimension**            | **Small Teams (1-3 Platform Ops)**                                                                                              | **Medium Teams (3-8 Platform Ops)**                                                                                         | **Large / Enterprise Teams (>8 Platform Ops)**                                                                              |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| **Cluster & Env Blueprint**       | **2 Clusters:** Shared Non-Prod (Dev/Staging) + Dedicated Prod.                                                                 | **3 Clusters:** Shared Dev + Dedicated Staging + Dedicated Prod.                                                            | **Fleet of Clusters:** Automated Dev clusters + Staging + Multi-Region/Tenant Prod.                                         |
| **Multi-Tenancy Layer**           | Namespace-level separation with basic `ResourceQuotas`.                                                                         | Virtual Clusters (`vcluster`) or Namespace Multi-tenant Operators.                                                          | Hybrid: Dedicated physical clusters for critical tenants; `vcluster` for standard dev teams.                                |
| **Argo CD / GitOps Architecture** | **Single Instance:** One control plane managing both clusters.                                                                  | **Per-Cluster / Hybrid:** Separated instances for Non-Prod vs. Prod.                                                        | **Hub-and-Spoke:** Central management cluster pushing to programmatic spokes.                                               |
| **Core Open-Source Stack**        | Argo CD, Traefik Ingress, Sealed Secrets.                                                                                       | Argo CD, `vcluster`, Traefik, External Secrets Operator (ESO), Vault.                                                       | Argo CD (w/ ApplicationSets), Cilium (ClusterMesh), Cluster API (CAPI), ESO, Vault.                                         |
| **Pros**                          | • Low infrastructure cost.<br>• Low operational overhead.<br>• Simple to maintain.                                              | • Excellent environment parity (Staging matches Prod).<br>• Reduced blast radius.<br>• Developers get high autonomy in Dev. | • Minimum blast radius.<br>• High Availability (HA) & Disaster Recovery (DR) ready.<br>• Scalable to hundreds of engineers. |
| **Cons**                          | • Risk of Noisy Neighbors in Dev/Staging.<br><br>• High blast radius if Non-Prod fails.<br><br>• Shared credentials in Argo CD. | • Increased cloud bill.<br><br>• Requires strict configuration management to prevent environment drift.                     | • Extremely high operational complexity.<br><br>• Requires a dedicated, mature Platform Engineering team.                   |

## Multi-Cluster "IDP Research and Implementation" Matrix

| **Architectural Centric**                              | **IDP Control Plane & Orchestration Role**                                                                                                | **Research & Implementation Range (Your R&D Focus)**                                                                                                                                          | **Core Open-Source Stack (The Glue)**                                                                                                                    | **Developer Experience (DX) Outcome (What Devs See in the Portal)**                                                                                                                                           |
| ------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1. Cluster-Centric** _(Infrastructure-First)_        | Acts as a **Cluster-as-a-Service (CaaS)** engine. The IDP treats Kubernetes clusters as dynamic, disposable resources.                    | • Declarative cluster provisioning blueprints.<br><br>  <br><br>• Fleet-wide policy compliance.<br><br>  <br><br>• Automated multi-cluster upgrades and configuration syncing.                | • **Cluster API (CAPI)**<br><br>  <br><br>• Open Cluster Management (OCM)<br><br>  <br><br>• Crossplane (K8s provider)<br><br>  <br><br>• SUSE Rancher   | A button in the Developer Portal that says: _"Provision new isolated Staging cluster for Team X."_ All networking and baseline configurations are fully automated.                                            |
| **2. Application-Centric** _(Workload-First)_          | Acts as an **Application Delivery Fabric**. The IDP completely hides the concept of clusters from the developer.                          | • Custom Software Templates (Golden Paths).<br><br>  <br><br>• Advanced GitOps abstraction (`ApplicationSets`).<br><br>  <br><br>• Multi-cluster workload placement algorithms.               | • **Backstage** (Software Templates)<br><br>  <br><br>• **Argo CD** (ApplicationSet generators)<br><br>  <br><br>• KubeVela / Plural                     | A single catalog item: _"Create new Go Microservice."_ The platform automatically provisions the Git repo, binds it to Argo CD, and decides which cluster it should run on.                                   |
| **3. Network-Centric** _(Connectivity-First)_          | Acts as a **Global Service Router**. The IDP manages cross-cluster connectivity, global load balancing, and secure ingress automatically. | • Cross-cluster service discovery.<br><br>  <br><br>• eBPF-based multi-cluster network meshes.<br><br>  <br><br>• Dynamic, automated Ingress/Egress generation.                               | • **Cilium** (ClusterMesh)<br><br>  <br><br>• **Traefik** / Traefik Hub<br><br>  <br><br>• Istio (Multi-Primary)                                         | The developer exposes a service via a simple manifest or form, and the IDP automatically registers it to a global DNS name like `api.internal.company.com` across multiple regions.                           |
| **4. Data-Centric** _(State & Gravity-First)_          | Acts as a **Data Lifecycle Fabric**. The IDP handles localized data storage, database synchronization, and caching topologies.            | • Cloud-native distributed databases.<br><br>  <br><br>• Cross-cluster persistent storage synchronization.<br><br>  <br><br>• Cloud infrastructure abstraction via composition.               | • **Crossplane** (SQL/NoSQL cloud database compositions)<br><br>  <br><br>• CockroachDB / Rook / Ceph<br><br>  <br><br>• External Secrets Operator (ESO) | Developers request a database inside their application configuration, and the platform safely provisions local cloud instances or highly available distributed databases without exposing any sensitive keys. |
| **5. Split-by-Service** _(Functional / MLOps Centric)_ | Acts as an **Intelligent Workload Router**. The IDP identifies application requirements and places them on specialized compute clusters.  | • Advanced batch scheduling algorithms.<br><br>  <br><br>• Virtualization of scarce physical resources (vGPUs).<br><br>  <br><br>• Just-in-time reactive autoscaling based on compute demand. | • **Karpenter** (Node scaling)<br><br>  <br><br>• **HAMi** (Heterogeneous Advanced vGPU Manager)<br><br>  <br><br>• KubeRay / Volcano                    | A machine learning engineer chooses an AI template, and the platform automatically places their Jupyter Notebook onto a dedicated GPU cluster utilizing optimized vGPU slicing.                               |

## Multi-Cluster "Global Traffic Routing" Matrix

![[thumbnail-multi-cluster-with-aws-route53-ga.png]]

When controlling global traffic ingress across regions, the architectural decision usually splits down two pathways: relying heavily on **Cloud Providers' Global Networks** or choosing a **Kubernetes-Native Open Source (OSS) Fabric**.

| **Architectural Dimension**        | **Cloud-Managed Global Routing Layer**                                                                                                                                                                                                         | **Open-Source / Kubernetes-Native Fabric**                                                                                                                                                                                                  |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Core Mechanism**                 | **Anycast IP Layer & Managed Edge Routing**<br><br>Traffic hits the nearest cloud Point of Presence (PoP) via a unified Global Anycast IP and is routed through the cloud’s private fiber backbone directly to your regional cluster backends. | **Smart DNS Synthesis & Control-Plane Mesh**<br><br>Traffic routing relies on a decentralized, native K8s DNS setup or flat network interconnects where clusters act as equal peers to resolve and pass traffic.                            |
| **Primary Tooling Stack**          | • **GCP Multi-Cluster Ingress** (via Global Application LBs & NEGs)<br><br>• **AWS Route 53** (Latency/Geo-routing) + ALBs<br><br>• Azure Traffic Manager / Front Door                                                                         | • **k8gb** (Kubernetes Global Balancer via CoreDNS operator)<br><br>• **Cilium ClusterMesh** (with Global Services annotations)<br><br>• **Traefik Hub** (Geo-routing engine)                                                               |
| **How Health Probing Works**       | Cloud-native edge proxies frequently ping regional load balancer endpoints or target groups from multiple global regions.                                                                                                                      | The K8s operator inside the cluster converts standard application `Liveness` and `Readiness` probes directly into live DNS routing records.                                                                                                 |
| **Single Point of Failure (SPOF)** | **Low Infrastructure Risk, High Vendor Lock-in.**<br><br>If the cloud provider's global IAM or control plane experiences a massive outage, global routing changes can freeze.                                                                  | **Zero Global SPOF.**<br><br>Each region runs its own DNS/Mesh control plane. If Region A goes dark, Region B's local instances continue running perfectly.                                                                                 |
| **Cross-Region Inter-Pod Traffic** | Traffic must exit Cluster A via Ingress, traverse the cloud load balancer, and re-enter Cluster B through its public entry points.                                                                                                             | **Direct Overlays.** Pods in Region A speak natively to Pods in Region B over encrypted wireguard/VXLAN tunnels using eBPF (_Cilium ClusterMesh_).                                                                                          |
| **Pros**                           | • Blazing fast edge execution with minimal client-side latency.<br><br>• Native, high-scale DDoS protection at the cloud boundary.<br><br>• Extremely low maintenance for the Platform Team.                                                   | • Total multi-cloud portability (runs identically on AWS, bare-metal, or hybrid clusters).<br><br>• Highly cost-effective; skips expensive cloud GLB data processing fees.<br><br>• Managed declaratively entirely inside GitOps pipelines. |
| **Cons**                           | • High cloud data processing and cross-zone egress costs.<br><br>• Hard constraint: Requires you to stay within that specific cloud provider's ecosystem.                                                                                      | • Higher initial setup complexity for the Platform Team.<br><br>• DNS TTL propagation delays can sometimes lead to transient traffic drops during sudden failures.                                                                          |

To successfully link this into your platform's core code, your team needs to focus its research on two core choices:

**Anycast Layer-7 Routing vs. Geo-DNS**

- **If you choose Cloud GLB (Layer-7 Anycast):** External users query a single IP address worldwide. The cloud network automatically steers packets to the optimal region at the fiber layer. This is excellent for high-performance internet applications, but it requires deep integration with specific cloud objects (like Google's Network Endpoint Groups).
- **If you choose Open-Source (`k8gb`):** Each cluster runs a lightweight CoreDNS instance acting as a top-level authority for your application's domain. When a client requests `app.company.com`, the clusters dynamically negotiate who is healthiest and return the exact regional IP. It mimics expensive hardware GSLBs using pure cloud-native open source.

**The Ingress Boundary vs. The Flat Network Mesh**

The true power move for an internal developer platform comes from combining **Edge Ingress** with an **Internal Mesh**:

 **The Connected Multi-Region Pattern:**
 
1. Use Cloud DNS / CDN at the absolute edge to guide the initial user traffic to the closest healthy regional cluster gateway (e.g., your regional Traefik Ingress instances).
2. Inside the clusters, implement Cilium ClusterMesh. If an application backend in Europe needs to fetch a payload from a shared master service in the US, you annotate the service file:

	```yaml {6}
	apiVersion: v1
	kind: Service
	metadata:
	  name: rebel-base
	  annotations:
	    service.cilium.io/global: "true"
	spec:
	  type: ClusterIP
	  ports:
	  - port: 80
	  selector:
	    name: rebel-base
	```
	
	Cilium bypasses the public internet entirely, automatically handling the cross-region load balancing at the kernel level using eBPF

Explore more for ClusterMesh at

- [Cilium - Load-balancing & Service Discovery](https://docs.cilium.io/en/stable/network/clustermesh/services/)
- [Cilium Blog - Multi Cluster Networking with Cilium and Friends](https://cilium.io/blog/2022/04/12/cilium-multi-cluster-networking/)
- [Isovalent Blog - Topology Aware Routing and Service Mesh across Clusters with Cluster Mesh](https://isovalent.com/blog/post/topology-aware-routing-and-service-mesh-across-clusters-with-cluster-mesh/)
- [Blog - Cluster Mesh with Cilium Overview](https://mitchmurphy.io/cilium-cluster-mesh-overview/)
## Multi-Cluster "Network-Centric" Topologies

From my perspective with **Flannel CNI** setup, this one usually stick with K3s or RKE2, you can get adopt with replacing the CNI with eBPF-driven Cilium to using Cluster-Mesh. But to expand more ability you can get another alternative solution down from Application Layer (L7) control down to Infrastructure Layer (L3) with Open Source for routing traffic.

**Part 1: Application-Layer & K8s-Native Connectivity (L7 / Control Plane)**

![[thumbnail-k8s-multi-cluster-network-l7.png]]

>[!info]
>These solutions bypass low-level infrastructure network changes by managing connectivity inside Kubernetes or at the application layer.

- **Multi-Cluster Service Mesh (L7 Sidecar/Ambient Routing)**
    - **How it works:** Connects clusters via secure Application Gateways using proxies (mTLS). Pods do not need to know each other's actual IP addresses; they resolve remote locations via internal DNS.
    - **Open-Source Tools:** **[Istio](https://github.com/istio/istio)** (Multi-Primary or Primary-Remote architecture), **[Linkerd](https://github.com/linkerd/linkerd2)** (utilizes a lightweight `mirrored services` mechanism to replicate Service endpoints across clusters).

| **Solution**                                                                                                | **Federation Architecture**                                                                                                                         | **Strengths**                                                                                      | **Use Case**                                                     |
| ----------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| **[Istio Multi-Cluster](https://istio.io/)** _(Primary-Remote / Multi-Primary)_                             | Uses dedicated **East-West Ingress Gateways** (Envoy) on public ports or internal LBs. Traffic routes via SNI (Server Name Indication) passthrough. | Deep observability, fine-grained canary rollouts across clouds, zero flat L3 requirement.          | Enterprise microservices across public and private clouds.       |
| **[Kuma](https://github.com/kumahq/kuma) / [Kong Mesh](https://developer.konghq.com/mesh/)** _(Multi-Zone)_ | A central **Global Control Plane** manages lightweight **Zone Control Planes** on each cluster. Uses Zone Ingress & Egress proxies.                 | Extremely lightweight compared to Istio. Native support for both K8s and non-K8s (VMs/bare metal). | Hybrid cloud deployments with mixed K8s and legacy VM workloads. |
| **[Consul WAN Federation](https://developer.hashicorp.com/consul/docs/east-west/wan-federation)**           | Connects clusters via **Mesh Gateways**. Services in Cluster A discover services in Cluster B through Consul datacenter federation.                 | Native integration with HashiCorp Vault for mTLS CA authority.                                     | Environments heavily standardized on HashiCorp tooling.          |

- **Kubernetes Multi-Cluster Services API (MCS-API)**
    - **How it works:** A unified Kubernetes standard. You export a service using `ServiceExport` in Cluster A, and a controller auto-generates a `ServiceImport` in Cluster B.
    - **Open-Source Tools:** **[KubeSlice](https://github.com/kubeslice/kubeslice)**, **[MCS-API](https://github.com/kubernetes-sigs/mcs-api)**

- **eBPF Mesh-Only Hybrid Layer**
    - **How it works:** You keep your simple Flannel CNI intact for local, intra-cluster Pod communications but install an eBPF controller solely dedicated to cross-cluster identity syncing and routing.
    - **Open-Source Tools:** **[Cilium](https://github.com/cilium/cilium)** (deployed in a specific _Mesh-Only_ mode over an existing CNI baseline).

- **Virtual Application Networks**
	- **How is works**: - Uses an AMQP message-broker topology at Layer 7 instead of a VPN. One cluster exposes a public port; other clusters establish outbound links. Traffic shifts to layer 7 application sockets.
	- **Open-Source Tools**: **[Skupper](https://github.com/skupperproject/skupper)**

**Part 2: Pure Infrastructure-Layer & Open-Source Network Routing (L3 Underlay)**

![[thumbnail-k8s-multi-cluster-network-l3.png]]

>[!info]
>These solutions offload cross-cluster communication to bare-metal routing topologies, open networking, or modern overlay fabrics, avoiding traditional point-to-point VPN configurations.

| Solution Strategy                                           | Operating Mechanism                                                                                                                                                                                       | Key Advantages                                                                                                                                           | Trade-offs & Prerequisites                                                                                                                      | Recommended Open-Source Tooling                                                                                                                                                                                                                                                                      |
| ----------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1. Direct Node-Level BGP Peering** _(Flat L3 Topology)_   | Runs a lightweight routing daemon directly on the K8s Nodes. Nodes advertise local Pod CIDR blocks natively to the network's Core Switch or upstream Router via **eBGP/iBGP**.                            | • Native hardware speeds (Line-rate).  <br>• No encapsulation overhead.  <br>• Pod IPs are fully visible and traceable natively on the physical network. | • Requires administrative access to the network's physical infrastructure.  <br>• Massive clusters can bloat upstream hardware routing tables.  | • **[FRRouting (FRR)](https://github.com/frrouting/frr):** Industry-standard routing engine.  <br>• **[BIRD](https://github.com/CZ-NIC/bird):** High-performance Internet routing daemon.  <br>• **[MetalLB](https://github.com/metallb/metallb) (BGP Mode):** Native K8s load balancer serving BGP. |
| **2. Upstream EVPN / VXLAN Gateway** _(Hardware-Offloaded)_ | Shifts cross-cluster packet manipulation entirely onto the network switches (Spine-Leaf). Upstream switches exchange Pod IP locations via **BGP EVPN** and encapsulate/decapsulate packets automatically. | • Zero resource overhead on K8s Nodes.  <br>• The local Flannel setup remains completely untouched and isolated.                                         | • Strictly bound to custom, open-source or proprietary bare-metal hardware topologies.  <br>• Switches must support advanced BGP EVPN profiles. | • **[SONiC](https://github.com/sonic-net/SONiC) (Software for Open Networking in the Cloud):** Open-source Linux-based network OS backed by Microsoft/Open Compute Project.                                                                                                                          |
| **3. Native BGP CNI Migration** _(Flannel Replacement)_     | Replaces the Flannel VXLAN layer entirely with a CNI that treats K8s Nodes as architectural L3 Edge Routers, allowing automated orchestration out to the network core.                                    | • Unified network lifecycle management natively inside K8s using Custom Resource Definitions (CRDs).                                                     | • Requires migrating away from Flannel, which induces temporary cluster network downtime during rollout.                                        | • **[Calico CNI](https://github.com/projectcalico/calico):** (Configured with VXLAN/IP-in-IP disabled and BGP Native Peering enabled).  <br>• **[Kube-router](https://github.com/cloudnativelabs/kube-router):** Lean GoBGP-centric option.                                                          |
| **4. P2P Mesh SD-WAN Overlay** _(Cross-Location Fabric)_    | Creates an automated, encrypted, peer-to-peer Full-Mesh overlay between all cluster nodes utilizing WireGuard. Automatically calculates paths and pierces firewalls.                                      | • Seamlessly bridges Hybrid-Cloud environments (On-Premises to AWS/GCP).  <br>• Easy NAT/Firewall traversal via STUN/DERP.                               | • Minor performance impact caused by kernel/CPU crypto operations over WireGuard tunnels.                                                       | • **[Headscale](https://github.com/juanfont/headscale):** Self-hosted, open-source coordination server for Tailscale.  <br>• **[Netmaker](https://github.com/gravitl/netmaker):** Tailor-made, high-speed virtual networking engine optimized for K8s.                                               |

>[!info]
>Others solutions with keyword to explore **Open-Source Peer-to-Peer Software-Defined Networks (SDNs)**

- **[Nebula](https://github.com/slackhq/nebula) (Slack Open Source):** A mutually-authenticated peer-to-peer mesh network. Uses "Lighthouse" nodes (similar to Headscale) for discovery, but nodes form direct encrypted P2P tunnels using Noise protocol primitives. _Advantage:_ High performance, built-in security groups (ACLs) enforced at the individual node level, and zero dependency on Kubernetes CRDs.

**Part 3: Mesh-VPN & Automated Overlay Fabrics (Layer 3/4)**

![[thumbnail-k8s-multi-cluster-network-vpn-mesh.png]]

>[!info]
>These solutions are the best for Direct Pod-to-Pod L3 routing over untrusted networks (e.g., Internet, Hybrid-Cloud) without changing the local Flannel setup.

- **Kernel-Space WireGuard Mesh ([Kilo](https://github.com/squat/kilo)):** An open-source mesh-VPN that runs as a lightweight add-on over Flannel. It utilizes Linux kernel-space WireGuard for ultra-fast, encrypted P2P connections. It automatically manages encryption key-pairs and endpoints via K8s CRDs.
- **CNF-Compliant Multi-Cluster Fabric ([Submariner](https://github.com/submariner-io/submariner)):** A CNCF project that deploys dedicated "Gateway Nodes" to establish secure IPsec or WireGuard tunnels between clusters. It includes a cross-cluster DNS engine called **[Lighthouse](https://submariner.io/getting-started/architecture/service-discovery/)** to resolve cross-cluster workloads.
- **Virtual K8s Mesh-VPN ([Liqo](https://github.com/liqotech/liqo))**: an open-source decentralized multi-cluster fabric that merges automated Layer 3/4 WireGuard/VXLAN tunnels with resource-sharing virtualization. Instead of managing complex individual routes, it transforms remote clusters into local **Virtual Nodes**.

At the end, I think their are tons of options to choose, it depends on your decision, your techstack, and situation. Here what I got from research

| Solution & Paradigm                             | Primary Tooling                    | Core Mechanics                                                                              | Pros (Strengths)                                                                                                                 | Cons (Trade-offs)                                                                                                             | Ideal Use Case                                                                                   |
| ----------------------------------------------- | ---------------------------------- | ------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| **Paradigm 1: Layer 7 Service Overlays**        | **Skupper**, Linkerd Multi-cluster | Connects applications via L7 proxy tunnels (AMQP/HTTPS/gRPC) instead of routing IP packets. | • **100% immune** to overlapping Pod CIDRs.  <br>• Extremely firewall/NAT friendly.  <br>• No changes to cluster infrastructure. | • High performance overhead for non-HTTP traffic.  <br>• Pods cannot directly ping each other via IP.                         | Multi-cloud or multi-region applications with duplicate/overlapping IP ranges.                   |
| **Paradigm 2a: Mesh-VPN (Point-to-Point)**      | **Kilo**                           | Creates an automated, kernel-space **WireGuard** full-mesh VPN over Flannel.                | • Fast kernel-space encryption.  <br>• Direct Pod-to-Pod L3 visibility.  <br>• Lightweight footprint.                            | • Double encapsulation (VXLAN + WireGuard) drops MTU.  <br>• Breaks if Pod CIDRs overlap.                                     | Geographically dispersed clusters over the public internet with unique IP pools.                 |
| **Paradigm 2b: CNCF Multi-Cluster Fabric**      | **Submariner**                     | Deploys specialized Gateway Nodes using IPsec/WireGuard tunnels and cross-cluster DNS.      | • Standardized CNCF project.  <br>• **GlobalNAT** feature resolves overlapping IPs.  <br>• Multi-cluster DNS (Lighthouse).       | • Requires dedicated Gateway Nodes.  <br>• Complex configuration compared to Kilo.                                            | Large-scale enterprise production multi-clusters requiring native Pod-to-Pod L3 paths.           |
| **Paradigm 2c: Virtualized Decentralized Mesh** | **Liqo**                           | Virtualizes the remote cluster into a local **Virtual Node** using automated WireGuard.     | • **Dynamic NAT** resolves IP overlaps automatically.  <br>• Automatic firewall/NAT traversal.  <br>• Seamless Pod offloading.   | • Cross-cluster latency risks if stateful Pods split.  <br>• Requires Flannel MTU manual tuning.                              | Hybrid-cloud bursting where Cluster A needs to borrow CPU/RAM from Cluster B seamlessly.         |
| **Paradigm 3: Underlay BGP Peering**            | **FRRouting (FRR)**, BIRD          | Node hosts run BGP daemons to peer directly with physical core switches.                    | • **Zero encapsulation overhead** (Native line-rate speed).  <br>• Pod IPs are visible on physical network devices.              | • Requires complete administrative access to physical routers/switches.  <br>• Switches can bloat if clusters scale too fast. | On-premises Bare-Metal datacenters where raw network throughput and lowest latency are critical. |


| **Solution**           | **Native CNI Requirement**            | **Pod-to-Pod L3 Speed**             | **Overlapping IP Handling**   | **Inbound Firewall Rules Required on Private Cloud?** |
| ---------------------- | ------------------------------------- | ----------------------------------- | ----------------------------- | ----------------------------------------------------- |
| **Cilium ClusterMesh** | **Cilium Only**                       | **Maximum** (eBPF Kernel Bypass)    | ❌ Requires unique Pod CIDRs   | Yes (ClusterMesh API / WireGuard ports)               |
| **Submariner**         | **Any CNI** (Flannel, Calico, Cilium) | **High** (Kernel WireGuard / IPsec) | ✅ Supported via Globalnet NAT | Yes (Gateway Node IPsec/WireGuard port)               |
| **Kilo**               | **Flannel / K3s Native**              | **High** (Kernel WireGuard)         | ❌ Requires unique Pod CIDRs   | Yes (WireGuard UDP port)                              |
| **Skupper**            | **Any CNI** (Flannel, Cilium, etc.)   | **Moderate** (L7 AMQP Proxy)        | ✅ 100% Immune to IP overlaps  | **NO** (Outbound-only mTLS link to public cloud)      |

**Part 4. Edge-Native Control Plane Decoupling**

>[!info]
>If your spoke clusters include resource-constrained edge devices (e.g., Raspberry Pi, NVIDIA Jetson, industrial PCs) connected over high-latency or intermittent cellular connections

- **[KubeEdge](https://github.com/kubeedge/kubeedge) (CNCF Incubating):** Replaces `kubelet` on edge nodes with `edged` and uses **MQTT / WebSockets** over a single outbound TCP connection (`CloudCore` on Hub $\leftrightarrow$ `EdgeCore` on Edge). Edge nodes continue running local workloads natively even during WAN outages lasting days.
- **[OpenYurt](https://github.com/openyurtio/openyurt) (CNCF Incubating):** Converts standard Kubernetes clusters into edge-aware clusters by introducing an edge proxy (`YurtHub`) that caches APIServer responses locally.
- **[clusternet](https://github.com/clusternet/clusternet) (CNCF SandBox)**: an open source _**add-on**_ that helps you manage thousands of millions of Kubernetes clusters as easily as visiting the Internet. No matter the clusters are running on public cloud, private cloud, hybrid cloud, or at the edge, Clusternet helps setup network tunnels in a configurable way and lets you manage/visit them all as if they were running locally. This also helps eliminate the need to juggle different management tools for each cluster.

---
Explore more couple of great articles and solution about this topics

- [Cisco - Cloud-Native SD-WAN (CN-WAN) Project](https://developer.cisco.com/docs/cloud-native-sdwan/cloud-native-sd-wan-cn-wan-project/)
- [RedHat - Multicluster Service Discovery in OpenShift (Part 1)](https://www.redhat.com/en/blog/multicluster-service-discovery-in-openshift)
- [RedHat - Multicluster Service Discovery in OpenShift (Part 2)](https://www.redhat.com/en/blog/multicluster-service-discovery-in-openshift-part-2)
- [Youtube - Building a Multi-Cloud Service Mesh from the Ground Up with Kilo](https://www.youtube.com/watch?v=IDJhQ7vHisE)
- [Blog - WireGuard article series (eight): An introduction to the K8S CNI Kilo based on WireGuard](https://e-whisper.com/posts/3375/)
- [Dev.to - Hybrid k8s cluster | Talos & Kubespan | Kilo wireguard](https://dev.to/bnovickovs/hybrid-k8s-cluster-talos-kubespan-kilo-wireguard-1f45)
- [CNCF - Connecting distributed Kubernetes with Cilium and SD-WAN: Building an intelligent network fabric ](https://www.cncf.io/blog/2025/10/25/connecting-distributed-kubernetes-with-cilium-and-sd-wan-building-an-intelligent-network-fabric/)
- [Youtube - CoreDNS for Hybrid and Multi-cloud](https://www.youtube.com/watch?v=7ZQgIECUEwg) - [Slide](https://static.sched.com/hosted_files/kccnceu20/6b/KubeCon%20-%20Amsterdam%20-%20CoreDNS.pdf)
- [Medium - Kubernetes Multi-Clustering the Easy Way!](https://itnext.io/kubernetes-multi-clustering-the-easy-way-f0d9ce78160d)
- [Networkers Home - Multi-Cluster Kubernetes Networking — Federation, Submariner & Skupper](https://www.networkershome.com/fundamentals/kubernetes-networking/kubernetes-multi-cluster/)
- [GroundCover - eBPF and Service Mesh: Performance and Observability](https://www.groundcover.com/blog/ebpf-and-service-mesh)
- [Dev.to - Polyglot Microservices Communication in Kubernetes with DNS, CoreDNS, and Istio (Java & Python)](https://dev.to/gokul_gk/polyglot-microservices-communication-in-kubernetes-with-dns-coredns-and-istio-java-python-4gb9)

## Multi-Cluster worth with "Multi-Cloud"

Bridging a **Managed Cloud Cluster** (e.g., AWS EKS, GCP GKE, Azure AKS) with a **Private / On-Premises Cluster** (e.g., Bare-Metal, VMware, K3s/K0s) is one of the hardest networking challenges in Kubernetes platform engineering.

The friction stems from three fundamental architectural mismatches:

1. **CNI IPAM Clash:** Cloud providers use VPC-native CNIs (AWS VPC CNI, Azure CNI) that assign real cloud subnets to pods. Private clusters typically use overlay CNIs (Flannel, Calico) with private `10.244.0.0/16` CIDRs.
2. **Asymmetric Network Boundaries:** Managed cloud instances have public subnets or Transit Gateways. Private data centers and edge nodes usually sit behind strict corporate firewalls, NATs, or cellular CGNATs with zero inbound public access.
3. **CIDR Collisions:** On-prem networks and cloud VPCs frequently share overlapping private IP pools (e.g., both use `10.0.0.0/16`), causing standard IP routing to fail without Network Address Translation (NAT).

Below are the 5 definitive architectural patterns to solve this bridge, categorized by network depth and operational trade-offs.

|**Evaluation Metric**|**Pattern 1: L7 Mesh (Skupper)**|**Pattern 2: L3 Fabric (Submariner)**|**Pattern 3: eBPF (Cilium ClusterMesh)**|**Pattern 4: Virtual Node (Liqo)**|**Pattern 5: Control Plane Only (argocd-agent)**|
|---|---|---|---|---|---|
|**Inbound Ports Needed On-Prem?**|**NO** (Outbound only)|**YES** (1 UDP WireGuard port)|**YES** (Direct Node reachability)|**NO** (Outbound WireGuard)|**NO** (Outbound gRPC)|
|**IP Overlap Tolerance**|**100% Immune**|Supported via Globalnet NAT|**Requires Unique CIDRs**|Supported via 1:1 NAT|**100% Immune**|
|**Managed Cloud CNI Compatibility**|Compatible with ALL (AWS/GCP/Azure)|Compatible with ALL|Requires Cilium Chaining or replacement|Compatible with ALL|Compatible with ALL|
|**Performance / Throughput**|Moderate (L7 Proxy)|High (Kernel WireGuard)|**Maximum** (eBPF Kernel Bypass)|High (Dynamic P2P)|N/A (Control Plane Only)|
|**Best Brainstorming Use Case**|Strict corporate firewalls, overlapping subnets, rapid app-level interconnect.|Full Pod-to-Pod L3 routing across EKS and on-prem Flannel/K3s.|High-performance, low-latency, unified security policies across hybrid cloud.|Dynamic cloud bursting & capacity offloading.|Pure GitOps IDP fleet delivery with zero shared data plane.|

Otherwise, here is the pure Network-Layer Solution (OS / Host Level)

| **Evaluation Dimension**    | **Pure Network-Layer (NetBird, Nebula, ZeroTier, WireGuard)**                                                            | **Kubernetes-Native Layer (Submariner, Cilium ClusterMesh, Kilo)**                                  |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| **Lifecycle & Coupling**    | **100% Decoupled.** Network operates independently at the OS layer; survives K8s control plane outages or upgrades.      | **Tightly Coupled.** Network is managed via K8s CRDs/Operators; depends on API server availability. |
| **Non-K8s Workload Access** | **Native & Seamless.** Bare-metal databases, legacy VMs, developer laptops, and IoT devices join the same mesh natively. | **Restricted.** Designed strictly for Kubernetes Pods, Services, and Nodes.                         |
| **Service Discovery**       | Requires standard CoreDNS static forwarding or external OS-level DNS entries.                                            | **Native K8s MCS-API.** Automatically syncs services via `ServiceExport` / `.clusterset.local`.     |
| **NAT & CGNAT Traversal**   | **Superior.** Built-in STUN, WebRTC, or relay fallback mechanisms punch through strict cellular/corporate NATs.          | **Moderate.** Generally requires at least one gateway node per cluster with a static public IP.     |
| **Policy Enforcement**      | Enforced via OS IP rules, eBPF host firewalls, or Nebula PKI groups.                                                     | Enforced via Kubernetes NetworkPolicies using K8s labels (`app=frontend`).                          |
| **GitOps Management Tool**  | Managed via OS provisioning tools (Ansible, Terraform, Packer, Cloud-Init).                                              | Managed via K8s GitOps engines (Argo CD, Crossplane, Kustomize).                                    |

>[!question] Multi-Cluster Network Selection Model
>**Choose Pure Network-Layer (OS)**
>- K8s nodes must talk directly to non-K8s bare-mdetal DBs/VMs
>- Edge Nodes operate behind strict 4G/CGNAT cellular NATs
>- Network must remain active even if K8s APIServer crashes
>  
>**Choose K8s-Native Layer (CRDs)**
>- 100% of workloads are in K8s
>- You want ArgoCD to reconcile all network rules & tunnels
>- You need dynamic K8s Service discovery (`.clusterset.local`)
>- You enforece label-based K8s NetworkPolicies across clouds.

# Mutating and Validation Webhook with Admission Controller

Reference for exploring more

- [Kubenetes - Admission Control in Kubernetes](https://kubernetes.io/docs/reference/access-authn-authz/admission-controllers/)
- [Kubernetes - Dynamic Admission Control](https://kubernetes.io/docs/reference/access-authn-authz/extensible-admission-controllers/)

>[!infomation]
>An admission controller is a piece of code that intercepts requests to the Kubernetes API server prior to persistence of the resource, but after the request is authenticated and authorized.
>
>Several important features of Kubernetes require an admission controller to be enabled in order to properly support the feature. As a result, a Kubernetes API server that is not properly configured with the right set of admission controllers is an incomplete server that will not support all the features you expect.

# Finalizers - Pre-hook deletion

Reference for more information

- [Kubernetes - Finalizers](https://kubernetes.io/docs/concepts/overview/working-with-objects/finalizers/)
- [Kubernetes - Using Finalizers to Control Deletion](https://kubernetes.io/blog/2021/05/14/using-finalizers-to-control-deletion/)

>[!info]
>Finalizers are keys on resources that signal pre-delete operations. They control the garbage collection on resources, and are designed to alert controllers what cleanup operations to perform prior to removing a resource. However, they don’t necessarily name code that should be executed; finalizers on resources are basically just lists of keys much like annotations. Like annotations, they can be manipulated.