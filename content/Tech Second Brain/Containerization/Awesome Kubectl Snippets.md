---
title: Awesome Kubectl snippets
tags:
  - k8s
  - devops
  - helpful
  - usage
  - awesome
description: "Cheatsheet of kubectl snippets for annotate, config, create, debug and delete tasks, such as force-removing stuck namespaces and terminating pods."
---

![[thumbnail-kubectl-command.png]]

You can explore command with `kubectl` in some place, including

- [kubectl Quick Reference](https://kubernetes.io/docs/reference/kubectl/quick-reference/)
- [kubectl reference](https://kubernetes.io/docs/reference/kubectl/generated/)

Quick installation Kubectl latest version, or specific. Explore at [Kubernetes - Install and Set Up kubectl on Linux](https://kubernetes.io/docs/tasks/tools/install-kubectl-linux/) and [Kubernetes - Release History](https://kubernetes.io/releases/)

```bash
# AMD64
curl -LO "https://dl.k8s.io/release/$(curl -L -s https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl"

# To pick specific version, e.g: v1.37.0
# Check available release at: https://kubernetes.io/releases/
curl -LO https://dl.k8s.io/release/v1.37.0/bin/linux/amd64/kubectl

# Change mode and move to bin folder
chmod +x kubectl && sudo mv kubectl /usr/local/bin

# Check version
kubectl version
kubectl cluster-info
```

A couple of aliases for `kubectl` profile 🌟 **(Recommended)**

```bash
export KUBE_EDITOR="nano" # Kube edit will use nano for default editor
alias k="kubectl"
alias kgp="kubectl get pods"
alias kn="kubectl config set-context --current --namespace"
alias kaf="kubectl apply -f "
alias kr="kubectl run --dry-run=client -o yaml "
alias krcp="k resource-capacity -p --util"
alias krca="k resource-capacity -a"
alias kgsecret="k get secret -o go-template='{{range \$k,\$v := .data}}{{\"### \"}}{{\$k}}{{\"\n\"}}{{\$v|base64decode}}{{\"\n\n\"}}{{end}}'"
```

To directly use any profile not including in `kubeconfig`, you can use this with environment vars like this

```bash
export KUBECONFIG=/path/to/profile
```

>[!note]
>In the circumstance, you want merge this external configuration to `kubeconfig`, you can use [kconfig](https://github.com/corneliusweig/konfig) to help you reduce the manual step by automatically install into the default at `~/.kube/config` or double-check [StackOverFlow - How to merge kubectl config file with ~/.kube/config?](https://stackoverflow.com/questions/46184125/how-to-merge-kubectl-config-file-with-kube-config) for more approaching

Setup the toolkit via [`krew`](https://krew.sigs.k8s.io/) which pretty useful for debug, troubleshoot and have boost performance when you work with `kubectl`. Explore more about plugin available at [krew - Kubectl plugins available](https://krew.sigs.k8s.io/plugins/)

```bash
# https://github.com/robscott/kube-capacity
kubectl krew install resource-capacity

# https://github.com/kvaps/kubectl-node-shell
kubectl krew install node-shell

# https://github.com/davidB/kubectl-view-allocations
kubectl krew install view-allocations
```
# Combination
## Force terminate the stuck namespace

```bash
NS=`kubectl get ns |grep Terminating | awk 'NR==1 {print $1}'` && kubectl get namespace "$NS" -o json   | tr -d "\n" | sed "s/\"finalizers\": \[[^]]\+\]/\"finalizers\": []/"   | kubectl replace --raw /api/v1/namespaces/$NS/finalize -f - 
```

# Annotation Command

## Common behavior

To work with annotation, sometime you can edit them via `kubectl edit`, but instead, `kubectl` provide for you native way to make these annotation worked with `kubectl annotate` command. 

```bash
# write and it can be same, but will reuse the last applied values
kubectl annotate resource-type resource-name key-annotation-value

# write the annotation into specific target, but overwrite any exist
kubectl annotate resource-type resource-name key-annotation=value --overwrite

# if you want to remove it in specific target
kubectl annotate type -n namespace name-resource key-annotation-

# you can annotate multi resource in one time
kubectl label resource-type --all environment=development
kubectl label type1,type2 resource-name owner=platform-team
```

>[!info]
>With label, you can reuse the command above but instead `annotate`, kubectl provide `label` instead to write the append or overwrite them with your command.

Explore more at

- [`kubectl annotate`](https://kubernetes.io/docs/reference/kubectl/generated/kubectl_annotate/)
- [Kubernetes - Well-Known Labels, Annotations and Taints](https://kubernetes.io/docs/reference/labels-annotations-taints/#storageclass-kubernetes-io-is-default-class)
- [Kubernetes - Audit Annotation](https://kubernetes.io/docs/reference/labels-annotations-taints/audit-annotations/)
- [How to use kubectl annotate effectively](https://labex.io/tutorials/kubernetes-how-to-use-kubectl-annotate-effectively-418742)
## Annotate Kubernetes Default

```bash
# setup default storage class
# ref: https://kubernetes.io/docs/reference/labels-annotations-taints/#storageclass-kubernetes-io-is-default-class
kubectl annotate storageclasses.storage.k8s.io name-of-storage-class storageclass.kubernetes.io/is-default-class=true

# setup default ingressclass
# ref: https://kubernetes.io/docs/reference/labels-annotations-taints/#ingressclass-kubernetes-io-is-default-class
kubectl annotate ingressclasses.networking.k8s.io name-of-ingress-class ingressclass.kubernetes.io/is-default-class=true
```

# Config Command
## Check currently config context

```bash
kubectl config view --minify
```

# Create Command
## Create the generic secrets from file

For example `binary` file with auto convert to `base64` format

```bash
kubectl create secret generic accounts-identityserver-certificate --from-file=certificate.pfx --dry-run=client -o yaml > certificate_sec.yaml 
```

## Create the ingress with multiple rule

For example, I want to build the ingress with two rule, one for health-check path which configure for platform team, and also domain for user-traffic routing

```bash
kubectl create ingress <name-ingress> \
--rule=/health=<service>:<port> \ # First rule (Exact)
--rule=<domain>/\*=<service>:<port> \ # Second rule (Prefix)
--class nginx --dry-run=client --output yaml > ingress.yaml
```

## Create jobs from cronjobs template

```bash
kubectl create job <name-jobs> --from=cronjob/[cronjob_name]
```
# Debug Command
## Debug your node via kubectl

```bash
kubectl debug node/my-node -it --image=<img>
```

# Delete command
## Delete `all` component inside cluster

```bash
# For example: Delete all pvc in namespace default
kubectl delete pvc --all 
```

## Delete `pods` with not on `Running` state

```bash
k delete pods -n <name-space> --field-selector=status.phase!=Running
```

## Delete `pods` stuck in `Terminatting` state

```bash
kubectl delete pod <PODNAME> --grace-period=0 --force --namespace <NAMESPACE>
```

## Delete `pod` in state not finalizers

Article: [Medium - Kubernetes Pods That Refused to Die: The Haunting of Our Cluster](https://medium.com/@rudra910203/kubernetes-pods-that-refused-to-die-the-haunting-of-our-cluster-4813fa5226fa) 

In some situation, `delete` command won't let you kill your pod, reason can be like

- Block deletion until a controller does cleanup (e.g., storage detachment)
- Your controller add a finalizer for handling this action
- Finalizer can' remove and lead to crash, and your application never delete

To solve this mess, you can workaround with `finalizer` of your `pod`

```bash
kubectl get pods xxx -o json | jq '.metadata.finalizers'
```

If it does exist, it means you should shut it down

```bash
kubectl patch pod xxx --type json \
--patch='[{"op": "remove", "path": "/metadata/finalizers"}]'
```

Now you can remove your `custom-controller`. 

>[!tip]
>From author, you can apply a `webhook` into your cluster to prevent finalizers add into your pods

```yaml
# ValidatingWebhookConfiguration to block bad finalizers  
apiVersion: admissionregistration.k8s.io/v1  
kind: ValidatingWebhookConfiguration  
metadata:  
name: block-cursed-finalizers  
webhooks:  
- name: finalizer-police.example.com  
rules:  
- operations: ["CREATE", "UPDATE"]  
apiGroups: [""]  
apiVersions: ["v1"]  
resources: ["pods"]
```
# External command
## Check the resource of workload v1

Download via `krew`, find out the step at [krew installing](https://krew.sigs.k8s.io/docs/user-guide/setup/install/) and extension at [github](https://github.com/robscott/kube-capacity)

```bash
kubectl krew install resource-capacity
```

```bash
# Extension: https://github.com/robscott/kube-capacity

# Check the available resources
kubectl resource-capacity -a

# Check detail resource utilize of all workload
kubectl resource-capacity -p --util
```

## Check the resource of workload, able to view GPU

Download new extension from `krew` at [github](https://github.com/davidB/kubectl-view-allocations)

```bash
kubectl krew install view-allocations
```

```bash
# Extension: https://github.com/davidB/kubectl-view-allocations

# Show GPU allocation
k view-allocation -r gpu

# Check available resource of all node
k view-allocation -g resource

# Check resource depend on group namespace
k view-allocation -g namespace

# View as csv for analysis
k view-allocations -o csv
```

## View relationship between resources

Download new extension from `krew` at [github](https://github.com/ahmetb/kubectl-tree)

```bash
kubectl krew install tree
```

```bash
# Extension: https://github.com/ahmetb/kubectl-tree

# View relationship of deployment
k tree deployment <name-deploymen>

# You can view the resource with API. e.g: longhorn share manager
k tree sharemanagers.longhorn.io test
```

## Spawn node-shell for debug node

Down new extension from `krew` at [github](https://github.com/kvaps/kubectl-node-shell)

```bash
kubectl krew install node-shell
```

```bash
# Extension: https://github.com/kvaps/kubectl-node-shell

# Get standard bash shell
kubectl node-shell <node>

# Use custom image for pod
kubectl node-shell <node> --image <image>

# Execute custom command
kubectl node-shell <node> -- echo 123

# Use stdin
cat /etc/passwd | kubectl node-shell <node> -- sh -c 'cat > /tmp/passwd'

# Run oneliner script
kubectl node-shell <node> -- sh -c 'cat /tmp/passwd; rm -f /tmp/passwd'
```
# Get Command
## Base64 decode of secret with no more 3th party

```bash
# Use go-template
kubectl get secrets -n <namespace> <secret> \
-o go-template='{{range $k,$v := .data}}{{"### "}}{{$k}}{{"\n"}}{{$v|base64decode}}{{"\n\n"}}{{end}}'

# Use json
kubectl get secret -n <namespace> <secret> -o jsonpath='{.data.*}' | base64 -d
```

## Get events with filter depend `creationTimestamp`

```bash
kubectl get events -n <namespace> --sort-by=.metadata.creationTimestamp
```

## Get `taint` of node

```bash
kubectl get nodes -o='custom-columns=NodeName:.metadata.name,TaintKey:.spec.taints[*].key,TaintValue:.spec.taints[*].value,TaintEffect:.spec.taints[*].effect'
```

## List All Container Images Running in a Cluster

If you want to double-check more about this topic, you can read more at [Kubernetes - List All Container Images Running in a Cluster](https://kubernetes.io/docs/tasks/access-application-cluster/list-all-running-container-images/)

BTW, I prefer to list all container image, include init and runtime container for any pods in all namespaces with command with count number of image used in system

```bash
kubectl get pods --all-namespaces -o jsonpath="{.items[*].spec['initContainers', 'containers'][*].image}" |\
tr -s '[[:space:]]' '\n' |\
sort |\
uniq -c
```
# Patch Command

## Change default storage class for your node

```bash
kubectl patch storageclass <sc-specific> -p '{"metadata": {"annotations":{"storageclass.kubernetes.io/is-default-class":"true"}}}'
```

## Suspend the Job and Cronjob

If you encounter a bit noise from **job/cronjob** which not enough condition to execute, so that why if you want to suspend it, you can available to deal with `suspend` parameter via `patch` command. Read more at [Kubernetes - Introducing Suspended Jobs](https://kubernetes.io/blog/2021/04/12/introducing-suspended-jobs/)

```bash
# Suspend the job
kubectl patch job/myjob --type=strategic --patch '{"spec":{"suspend":true}}'

# Resuming the job
kubectl patch job/myjob --type=strategic --patch '{"spec":{"suspend":false}}'
```

You can available to do it with `cronjob` also with command

```bash
kubectl patch cronjob/mycronjob --type=strategic --patch '{"spec":{"suspend":true}}'
```
# Rollout Command

Read more about rollout at: [How do you rollback deployments in Kubernetes?](https://learnk8s.io/kubernetes-rollbacks)
## Roll out the previous deployment

```bash
# Check history of version
# View history tree of your application
kubectl rollout history deployment <deployment-name> -n <namespace>
# View detail once of history of your revision
kubectl rollout history deployment <deployment-name> \
-n <namespace> --revision <revision_number>

# Rollout to version
# Rollout your application to 0 (last revision). Default
kubectl rollout undo deployment <deployment-name> -n <namespace>
# Rollout your application to specific revision
kubectl rollout undo deployment <deployment-name> \
-n <namespace> --to-revision <revision_number>
```

# Scale Command
## Scale down the `statefulset` application

```bash
# Use scale option
kubectl scale --replicas=0 sts <sts name>

# Or we can use patch or edit option
kubectl patch statefulsets <stateful-set-name> -p '{"spec":{"replicas":<new-replicas>}}'
```

>[!note]
>You need to consider when apply scaling down can not working because *"cannot scale down a StatefulSet when any of the stateful Pods it manages is unhealthy. Scaling down only takes place after those stateful Pods become running and ready."* . Read more in: [Scale a StatefulSet](https://kubernetes.io/docs/tasks/run-application/scale-stateful-set/#troubleshooting)

# Explain Comamand

## Check the full requirement of CRD or API Resources

For double-check the template configuration for CRD and API Resources, e.g: `pod`, `endpoint` or `cert-manager`, honestly to say, documentation of them will great prototype for following, but sometime, you don't have more information about the documentation, that how `explain` become useful or you can use with [doc.crds.dev](https://doc.crds.dev/)

```bash
# common, Get the documentation of the resource and its fields
kubectl explain <api-resources>
# e.g:
kubectl explain pods

# advantage, Get all the fields in the resource
kubectl explain pods --recursive

# more specific, if you have multiple-version of your resources
kubectl explain deployments --api-version=apps/v1
```