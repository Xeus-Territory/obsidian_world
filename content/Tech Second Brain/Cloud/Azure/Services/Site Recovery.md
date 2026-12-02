---
title: Site Recovery
tags:
  - devops
  - admin
  - azure
  - cloud-services
description: "Short note on Azure Site Recovery, which replicates workloads to a secondary site for business continuity, from Azure VMs, VMware, Hyper-V, physical servers and AWS instances."
---
>[!info]
>Azure Site Recovery is a service that helps ensure business continuity by replicating workloads from a primary site to a secondary location.

Reference resource

- [Implement Azure Site Recovery](https://learn.microsoft.com/en-us/training/modules/configure-virtual-machine-backups/10-implement-azure-site-recovery)

![[Pasted image 20240513153934.png]]

Azure Site Recovery supports many configurations and complements various Azure services. Some scenarios which you can apply Site Recovery, like

- Replicate Azure virtual machines from one Azure region to another
- Replicate on-premises VMware virtual machines, Hyper-V virtual machines, physical servers (Windows and Linux), and Azure Stack virtual machines to Azure
- Replicate AWS Windows instances to Azure
- Replicate on-premises VMware virtual machines, Hyper-V virtual machines managed by System Center VMM, and physical servers to a secondary site

