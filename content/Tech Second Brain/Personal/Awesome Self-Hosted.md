---
title: Awesome Self-Hosted
tags:
  - awesome
  - architecture
  - devops
  - collections
description: "Curated links and notes on self-hosting, covering container registries, Git hosting, identity providers, secrets management, storage, tunneling and virtualization."
---

![[thumbnail-awesome-self-hosted.png]]
# General

## Awesome Repositories

- [awesome-gitea](https://gitea.com/gitea/awesome-gitea): A curated list of awesome projects related to Gitea and its soft-fork instances
- [awesome-openid-connect](https://github.com/cerberauth/awesome-openid-connect): Find this curated list of providers, services, libraries, and resources to adopt OIDC
- [awesome-opensource-email](https://github.com/Mindbaz/awesome-opensource-email): Awesome Opensource Email Resources
- [awesome-selfhosted](https://github.com/awesome-selfhosted/awesome-selfhosted) : About A list of Free Software network services and web applications which can be hosted on your own servers 🌟 **(Recommended)**
- [awesome-sysadmin](https://github.com/awesome-foss/awesome-sysadmin): A curated list of amazingly awesome open-source sysadmin resources
- [awesome-virtualization](https://github.com/Wenzel/awesome-virtualization): Collection of resources about Virtualization
- [deploy-your-own-saas](https://github.com/Atarity/deploy-your-own-saas): List of "only yours" cloud services for everyday needs 🏴
- [self-hosting-guide](https://github.com/mikeroyal/Self-Hosting-Guide) : Learn all about locally hosting
- [awesome-vmware](https://github.com/alexgoesgit/awesome-vmware): A list of virtualization software with focus on VMware alternatives.
## Technological Articles

- [Inifisical - Top-10 Secrets Management Tools in 2025](https://infisical.com/blog/best-secret-management-tools)
# Self-hosted Tools by Categories

![[thumbnil-cncf-tools-landscape.png]]

## Container Registry

- [Docker Registry](https://hub.docker.com/_/registry): Distribution implementation for storing and distributing of container images and artifacts 🌟 **(Recommended)**
- [harbor](https://github.com/goharbor/harbor): An open source trusted cloud native registry project that stores, signs, and scans content 🌟 **(Recommended)**
- [quay](https://github.com/quay/quay): Build, Store, and Distribute your Applications and Containers. Maintained by RedHat
## Expense Management

- [ExpenseOwl](https://github.com/Tanq16/ExpenseOwl): Extremely simple, self-hosted expense tracker with a beautiful UI 🌟 **(Recommended)**
- [Firefly-iii](https://github.com/firefly-iii/firefly-iii): A personal finances manager
- [Wallos](https://github.com/ellite/Wallos): Open-Source Personal Subscription Tracker 🌟 **(Recommended)**
## Git Hosting

- [act](https://github.com/nektos/act): Run your GitHub Actions locally 🚀
- [gitea](https://github.com/go-gitea/gitea): Painless self-hosted all-in-one software development service, including Git hosting, code review, team collaboration, package registry and CI/CD. [Doc](https://docs.gitea.com/) 🌟 **(Recommended)**
- [gitlab](https://about.gitlab.com/install/) : Download, install and maintain your own GitLab instance 🌟 **(Recommended)**
## Identity Provider

- [authentik](https://docs.goauthentik.io/docs/) :  An IdP (Identity Provider) and SSO (single sign on) that is built with security at the forefront of every piece of code, every feature, with an emphasis on flexibility and versatility. 🌟 **(Recommended)**
- [Keycloak](https://github.com/keycloak/keycloak): an open-source identity and access management solution for modern applications and services, built on top of industry security standard protocols. 🌟 **(Recommended)**
- [spicedb](https://github.com/authzed/spicedb): Open Source, Google Zanzibar-inspired database for scalably storing and querying fine-grained authorization data. [Documentation](https://authzed.com/docs/spicedb/getting-started/discovering-spicedb)
## Local Cloud

- [CloudStack](https://cloudstack.apache.org/): An open-source software system designed to deploy and manage large networks of virtual machines, as a highly available, highly scalable Infrastructure as a Service (IaaS) cloud computing platform.
- [LocalStack - AWS local](https://github.com/localstack/localstack): A fully functional local AWS cloud stack. Develop and test your cloud & Serverless apps offline 🌟 **(Recommended)**
- [openstack](https://github.com/openstack/openstack): Repository tracking all OpenStack repositories as submodules. Mirror of code maintained at opendev.org -->  [documentation](https://docs.openstack.org/2024.1/), and minor version [devstack](https://github.com/openstack/devstack) - System for quickly installing an OpenStack cloud
- [OpenNebula](https://docs.opennebula.io/6.10/overview/opennebula_concepts/opennebula_overview.html): Open source **Cloud & Edge Computing Platform** bringing real freedom to your Enterprise Cloud 🚀
- [ubicloud](https://github.com/ubicloud/ubicloud): an open source cloud that can run anywhere
- [floci](https://github.com/floci-io/floci): Light, fluffy, and always free - The AWS Local Emulator alternative
## Secrets management

- [Hashicorp Vault](https://developer.hashicorp.com/vault/docs?product_intent=vault): An identity-based secret and encryption management system 🌟 **(Recommended)**
- [infisical](https://github.com/Infisical/infisical): the open-source secret management platform
- [OpenBao](https://openbao.org/): a software solution to manage, store, and distribute sensitive data including secrets, certificates, and keys. 🌟 **(Recommended)**
- [BitWarden](https://github.com/bitwarden/server): Bitwarden infrastructure/backend (API, database, Docker, etc). 🌟 **(Recommended)**
- [Passbolt](https://github.com/passbolt/passbolt_api): Passbolt Community Edition (CE) API. The JSON API for the open source password manager for teams! 🌟 **(Recommended)**
## Serverless

- [faas](https://github.com/openfaas/faas): OpenFaaS - Serverless Functions Made Simple
- [serverless framework](https://github.com/serverless/serverless): ⚡ Serverless Framework – Effortlessly build apps that auto-scale, incur zero costs when idle, and require minimal maintenance using AWS Lambda and other managed cloud services 🌟 **(Recommended)**
## SMTP

- [docker-mailserver](https://github.com/docker-mailserver/docker-mailserver): Production-ready fullstack but simple mail server (SMTP, IMAP, LDAP, Antispam, Antivirus, etc.) running inside a container
- [Mailu](https://github.com/Mailu/Mailu): Insular email distribution - mail server as Docker images
- [stalwart](https://github.com/stalwartlabs/stalwart): All-in-one Mail & Collaboration server. Secure, scalable and fluent in every protocol (IMAP, JMAP, SMTP, CalDAV, CardDAV, WebDAV) 🌟 **(Recommended)**
- [postal](https://github.com/postalserver/postal): 📮 A fully featured open source mail delivery platform for incoming & outgoing e-mail
- [postfix](https://www.postfix.org/): It is mail server that started life at [IBM research](https://www.research.ibm.com/) as an alternative to the widely-used [Sendmail](https://www.sendmail.org/) program
## Storage Platforms

- [Ceph](https://docs.ceph.com/en/reef/start/): Ceph can be used to provide [Ceph Object Storage](https://docs.ceph.com/en/reef/glossary/#term-Ceph-Object-Storage) to [Cloud Platforms](https://docs.ceph.com/en/reef/glossary/#term-Cloud-Platforms) and Ceph can be used to provide [Ceph Block Device](https://docs.ceph.com/en/reef/glossary/#term-Ceph-Block-Device) services to [Cloud Platforms](https://docs.ceph.com/en/reef/glossary/#term-Cloud-Platforms). Ceph can be used to deploy a [Ceph File System](https://docs.ceph.com/en/reef/glossary/#term-Ceph-File-System). All [Ceph Storage Cluster](https://docs.ceph.com/en/reef/glossary/#term-Ceph-Storage-Cluster) deployments begin with setting up each [Ceph Node](https://docs.ceph.com/en/reef/glossary/#term-Ceph-Node) and then setting up the network. 🌟 **(Recommended)**
- [CubeFS](https://cubefs.io/docs/master/overview/introduction.html) : A next-generation cloud-native storage product that is currently an incubating open-source project hosted by the [Cloud Native Computing Foundation](https://www.cncf.io/projects/cubefs/) (CNCF).
- [MinIO](https://min.io/docs/minio/linux/index.html): MinIO is an object storage solution that provides an Amazon Web Services S3-compatible API and supports all core S3 features. 🌟 **(Recommended)**
- [Zenko Cloudserver](https://github.com/scality/cloudserver): an open-source Node.js implementation of the Amazon S3 protocol.
## Tunneling Server

- [chisel](https://github.com/jpillora/chisel) : A fast TCP/UDP tunnel over HTTP
- [bore](https://github.com/ekzhang/bore): A simple CLI tool for making tunnels to localhost 🌟 **(Recommended)**
## Virtual Machine & Virtualization & Hypervisor

- [firecracker](https://github.com/firecracker-microvm/firecracker): Secure and fast microVMs for serverless computing.
- [KVM](https://linux-kvm.org/page/Main_Page): a full virtualization solution for Linux on x86 hardware containing virtualization extensions
	- [libvirt](https://github.com/libvirt/libvirt): Provides a portable, long term stable C API for managing the virtualization technologies provided by many operating systems 🌟 **(Recommended)**
	- [QEMU](https://www.qemu.org/): A generic and open source machine emulator and virtualizer
	- [virt-manager](https://virt-manager.org/):  A desktop user interface for managing virtual machines through libvirt.
- [LXC](https://linuxcontainers.org/): Container and virtualization tools
- [Proxmox](https://www.proxmox.com/en/): a complete, open-source server management platform for enterprise virtualization 🌟 **(Recommended)**
	- [ProxmoxVE](https://github.com/community-scripts/ProxmoxVE): Proxmox VE Helper-Scripts (Community Edition)
- [Roboxes](https://roboxes.org/): Base boxes built by benevolent robots.
- [webvm](https://github.com/leaningtech/webvm): Virtual Machine for the Web
- [XCP-ng](https://xcp-ng.org/): A high performance enterprise level virtualization platform with a rich ecosystem