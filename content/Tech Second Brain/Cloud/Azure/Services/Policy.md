---
title: Policy
tags:
  - admin
  - azure
  - cloud-services
  - devops
description: "Study notes on Azure Policy: creating policy and initiative definitions, scoping them, checking compliance, and organizing subscriptions with management groups."
---
# Policy

Documentations:

- [Implement Azure policies](https://learn.microsoft.com/vi-vn/training/modules/configure-azure-policy/3-implement-azure-policies)
- [Create Azure Policies](https://learn.microsoft.com/vi-vn/training/modules/configure-azure-policy/4-create-azure-policies)


![[icon-azure-policy.png]]

>[!info]
>[Azure Policy](https://azure.microsoft.com/services/azure-policy/) is a service in Azure that enables you to create, assign, and manage policies to control or audit your resources. These policies enforce different rules over your resource configurations so the configurations stay compliant with corporate standards.

The main advantages of Azure Policy are in the areas of enforcement and compliance, scaling, and remediation. Azure Policy is also important for teams that run an environment that requires different forms of governance.

There are four basic steps to create and work with policy definitions in Azure Policy.

Step 1: [Create policy definitions](https://learn.microsoft.com/vi-vn/training/modules/configure-azure-policy/5-create-policy-definitions)

Step 2: [Create an initiative definition](https://learn.microsoft.com/vi-vn/training/modules/configure-azure-policy/6-create-initiative-definitions)

Step 3: [Scope the initiative definition](https://learn.microsoft.com/vi-vn/training/modules/configure-azure-policy/7-scope-initiative-definition)

Step 4: [Determine compliance](https://learn.microsoft.com/vi-vn/training/modules/configure-azure-policy/8-determine-compliance)


#  Management groups

Documentation: [Create management groups](https://learn.microsoft.com/vi-vn/training/modules/configure-azure-policy/2-create-management-groups)

![[azure-group-sub-level-management.png]]

>[!info]
>Organizations that use multiple subscriptions need a way to efficiently manage access, policies, and compliance. Azure management groups provide a level of scope and control above your subscriptions. You can use management groups as containers to manage access, policy, and compliance across your subscriptions.

