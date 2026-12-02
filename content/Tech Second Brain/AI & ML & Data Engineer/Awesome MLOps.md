---
title: Awesome MLOps
tags:
  - awesome
  - ai
  - usage
  - helpful
  - automation
  - system-architecture
description: "Curated links and notes on MLOps landscape and principles, LLM inference benchmarks, model management and deployment, LLM gateways and vector databases."
---

# Generals

![[thumbnail-mlops.png]]
## Articles

- [Neptune.ai - MLOps Landscape in 2024: Top Tools and Platforms](https://neptune.ai/blog/mlops-tools-platforms-landscape) 🌟 **(Recommended)**
- [Neptune.ai - MLOps Principles and How to Implement Them](https://neptune.ai/blog/mlops-principles) 🌟 **(Recommended)**
- [Google Cloud - MLOps: Continuous delivery and automation pipelines in machine learning](https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)
- [Datacamp - 25 Top MLOps Tools You Need to Know in 2025](https://www.datacamp.com/blog/top-mlops-tools)
- [Youtube -  GPU Instance Selection: AI & LLM Inference Benchmarking](https://www.youtube.com/watch?v=V38mZ9Jehsk) 🌟 **(Recommended)**
- [Blog - LLM Inference Speed Benchmarks](https://sparecores.com/article/llm-inference-speed)
- [Google - The open AI-native stack on Kubernetes: From open models to distributed inference and agents](https://cloud.google.com/blog/topics/developers-practitioners/the-open-ai-native-stack-on-kubernetes-from-open-models-to-distributed-inference-and-agents)
## Awesome Repositories

- [awesome-mlops](https://github.com/visenger/awesome-mlops): A curated list of references for MLOps
- [AI-Infra](https://github.com/pacoxu/AI-Infra): init to record my learning path of AI Infra, especially on inference.
- [AI-Infra-from-Zero-to-Hero](https://github.com/HuaizhengZhang/AI-Infra-from-Zero-to-Hero): 🚀 Awesome System for Machine Learning ⚡️ AI System Papers and Industry Practice
- [Awesome-LLMOps](https://github.com/tensorchord/Awesome-LLMOps): An awesome & curated list of best LLMOps tools for developers
- [Awesome-LLM-Inference](https://github.com/xlite-dev/Awesome-LLM-Inference): 📚A curated list of Awesome LLM/VLM Inference Papers with Codes: Flash-Attention, Paged-Attention, WINT8/4, Parallelism, etc.🎉
## Blogs

- [Machine Learning Operations](https://ml-ops.org/): Provide an end-to-end machine learning development process to design, build and manage reproducible, testable, and evolvable ML-powered software
- [Neptune.ai - MLOps Learning Hub](https://neptune.ai/mlops-learn-hub): Strategies, tools, practical insights, and example projects on MLOps 🌟 **(Recommended)**
- [Medium - Marvelous MLOps](https://medium.com/marvelous-mlops)
## Code Example / Crash Course

- [MLflow Model Registry Webhooks REST API Example](https://docs.databricks.com/en/_extras/notebooks/source/mlflow/mlflow-model-registry-webhooks-rest-api-example.html): Define webhook `MLflow` and trigger `MLflow` engine used Restful API to handle request
- [MLOpsVN Courses](https://courses.mlops.vn/index.html): The Course about MLOps was written in Vietnamese
## Landscape

- [Awesome LLMOps](https://awesome-llmops.inftyai.com/)
- [LF AI & Data Foundation Interactive Landscape](https://landscape.lfai.foundation/) 🌟 **(Recommended)**
## Topics

- [AutoML](https://github.com/topics/automl)
- [LLMOps](https://github.com/topics/llmops)
- [MLOps](https://github.com/topics/mlops)
- [Model Serving](https://github.com/topics/model-serving)

# MLOps Tools (Curious Version 🔭)

![[thumbnail-mlops-landscape-2-source-gg.png]]
## MLOps Toolkits

- [KitOps](https://github.com/kitops-ml/kitops): An open source DevOps tool for packaging and versioning AI/ML models, datasets, code, and configuration into an OCI artifact.
- [polyaxon](https://github.com/polyaxon/polyaxon): MLOps Tools For Managing & Orchestrating The Machine Learning LifeCycle
## Model Management & Deployment

- [KServe](https://kserve.github.io/website/latest/): A standard **Model Inference Platform** on **Kubernetes**, built for **highly scalable** use cases.
- [MLServer](http://mlserver.readthedocs.io/en/latest/index.html): An open source inference server for your machine learning models.
- [gpustack](https://github.com/gpustack/gpustack): Simple, scalable AI model deployment on GPU clusters
- [openvino](https://github.com/openvinotoolkit/openvino): OpenVINO™ is an open-source toolkit for optimizing and deploying AI inference
## LLM Gateway

- [PortKey](https://github.com/Portkey-AI/gateway): A blazing fast AI Gateway with integrated guardrails
- [higress](https://github.com/alibaba/higress): 🤖 AI Gateway | AI Native API Gateway
# MLOps Tools

![[thumbnail-mlops-landscape-source-gg.png]]
## Compute Engine & Serving

- [Ray](https://github.com/ray-project/ray): an AI compute engine. Ray consists of a core distributed runtime and a set of AI Libraries for accelerating ML workloads. 🌟 **(Recommended)**
- [vllm](https://github.com/vllm-project/vllm): A high-throughput and memory-efficient inference and serving engine for LLMs
- [onnxruntime](https://github.com/microsoft/onnxruntime): cross-platform, high performance ML inferencing and training accelerator
- [dynamo](https://github.com/ai-dynamo/dynamo): A Datacenter Scale Distributed Inference Serving Framework, By Nvidia
- [OpenLLM](https://github.com/bentoml/OpenLLM): Run any open-source LLMs, such as DeepSeek and Llama, as OpenAI compatible API endpoint in the cloud.
- [BentoML](https://github.com/bentoml/BentoML): The easiest way to serve AI apps and models - Build Model Inference APIs, Job queues, LLM apps, Multi-model pipelines, and more!
- [kserve](https://github.com/kserve/kserve): Standardized Distributed Generative and Predictive AI Inference Platform for Scalable, Multi-Framework Deployment on Kubernetes
- [gpustack](https://github.com/gpustack/gpustack): A GPU cluster manager for high-performance AI model serving (vLLM, SGLang) and on-demand SSH-accessible GPU instances.
- [ollama](https://github.com/ollama/ollama): Get up and running with Kimi, GLM, MiniMax, DeepSeek, gpt-oss, Qwen, Gemma and other models.
- [llama.cpp](https://github.com/ggml-org/llama.cpp): LLM inference in C/C++
- [sglang](https://github.com/sgl-project/sglang): SGLang is a high-performance serving framework for large language models and multimodal models.
## Model Management & Deployment

- [MLFlow](https://github.com/mlflow/mlflow): Open source platform for the machine learning lifecycle 🌟 **(Recommended)**
- [Kubeflow Pipelines](https://github.com/kubeflow/pipelines): a platform for building and deploying portable and scalable machine learning (ML) workflows using containers on Kubernetes-based systems.
- [metaflow](https://github.com/Netflix/metaflow): Build, Manage and Deploy AI/ML Systems
## LLM Gateway

- [litellm](https://github.com/BerriAI/litellm): Proxy Server (LLM Gateway) to call 100+ LLM APIs in OpenAI format 🌟 **(Recommended)**
- [Kong AI Gateway](https://developer.konghq.com/ai-gateway/): Connectivity and governance layer for modern AI-native applications
- [WSO2 AI Gateway](https://github.com/wso2/api-platform): AI-ready, GitOps-driven API platform for full lifecycle management across cloud, hybrid, and on-prem.
## VectorDB

- [Chroma](https://docs.trychroma.com/):  The AI-native open-source vector database (Opensource) 🌟 **(Recommended)**
- [Milvus](https://milvus.io/docs): A high-performance, highly scalable vector database that runs efficiently across a wide range of environments, from a laptop to large-scale distributed systems 🌟 **(Recommended)**
