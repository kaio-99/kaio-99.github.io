---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

# 🧑‍🎓 About Me
<span class='anchor' id='about-me'></span>

I'm currently pursuing my doctorate at [School of Electrical and Information Engineering](https://seea.tju.edu.cn/), [Tianjin University](https://www.tju.edu.cn/), under the supervision of [Prof. Jingyu Yang](https://seea.tju.edu.cn/info/1015/1608.htm). Previously, I received Master's degree from the [College of ​Artificial Intelligence](http://ai.nuaa.edu.cn/), [Nanjing University of Aeronautics and Astronautics](https://www.nuaa.edu.cn/), supervised by [Prof. Qi Zhu](https://faculty.nuaa.edu.cn/zhuqi/zh_CN/index.htm).

My research areas mainly focus on:
- Ligh-field Microscopy
- Multi-modal Affective Computing
- Brain Decoding

📢📢 <span style="color:red;">For collaborations in the field of **Ligh-field Microscopy 3D Reconstruction** or **Brain Decoding**, I’m open to all kinds of collaboration — please feel free to reach out via email.

<!--# <span class='anchor' id='-xl'></span> -->

<!--# 🎓 Educations
- *2025.09 - 2029.xx*, <a href="https://tju.edu.cn/"><img class="svg" src="/images/tju.png" width="23pt"></a> Tianjin University (Fuzhou), Fuzhou, Fujian Province, Doctorate. 
- *2022.09 - 2025.04*, <a href="https://nuaa.edu.cn/"><img class="svg" src="/images/nuaa.jpg" width="20pt"></a> Nanjing University of Aeronautics and Astronautics, Nanjing, Jiangsu Province, Master. (Exam-free Recommendation)
- *2018.09 - 2022.07*, <a href="https://www.jmu.edu.cn/"><img class="svg" src="/images/jmu.png" width="20pt"></a> Jimei University, Xiamen, Fujian Province, Bachelor. (ranking: 2/114) -->

<span class='anchor' id='-news'></span>

# 🔥 News
- *2026.10* Selected for **"2026 CAST Young Science and Technology Talent Cultivation Program (Doctoral Track)"**.
- *2026.10* One paper on cross-device EEG-based emotion recognition was accepted by Pattern Recognition ('CCF-B', SCI Q1).
- *2026.10* Won the first prize of the "Huawei Cup" 8th China Graduate Student Artificial Intelligence Innovation Competition, rank:3.
- *2026.09* One **co-first author** paper on brain decoding was accepted by NeurIPS 2026 (`CCF-A`) as `Spotlight` (~3.6% of accepted papers).
- *2026.08* One paper on EEG-audio was accepted by CogSci (Top conference on cognitive neural science).
- *2026.07* One **co-first author** paper on brain decoding was accepted by ACM-MM 2026 (`CCF-A`).
- *2026.05* One paper on brain decoding was accepted by ICML 2026 (`CCF-A`).
- *2026.03* One paper on cross-subject emotion recognition was accepted by ICME 2026 (`CCF-B`).
- *2026.01* One paper on sleep stage classification was accepted by IEEE TETCI.
- *2025.09* One paper on brain disease diagnosis was accepted by IEEE TIP (`CCF-A, Top journal on image processing`).
- *2025.08* One **first author** paper on EEG biometrics was accepted by IEEE TIFS (`CCF-A, Top journal on AI security`).
- *2025.07* One **first author** paper on multi-modal emotion distribution learning was accepted by ACM MM 2025 (`CCF-A`).
- *2025.03* One paper on cross-subject multi-modal emotion recognition was accepted by IEEE TAFFC (`Top journal on affective computing`).
- *2025.03* One paper on cross-subject multi-modal emotion recognition was accepted by IEEE TCDS.
- *2024.11* Won the master's national scholarship.
- *2023.12* One **first author** paper on multi-modal emotion recognition was accepted by IEEE TAFFC (`Top journal on affective computing`).
- *2023.05* One **first author** paper on multi-modal emotion recognition was early accepted by MICCAI 2023 (`CCF-B, ~25%`).
 
<span class='anchor' id='-lwzl'></span>

# 📝 Researches
## 🧠 Neural-Visual Decoding
<div class='paper-box'><div class='paper-box-image'><div><div class="badge">NeurIPS 2026</div><img src='images/CAIA.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

**NeurIPS 2026 (CCF-A, Spotlight)**

Neural Visual Decoding via Cognitive guided Adaptive Blurring and Information Constrained Alignment.

Fan Yin, `Chuhang Zheng`, Peiliang Gong, Donghai Guan, Qi Zhu. (Co-first Author)

[[paper]](https://arxiv.org/abs/2605.16418) 

</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">ACM MM 2026</div><img src='images/MM2026.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

**ACM MM 2026 (CCF-A)**

FSDBN: Foreground-Aware EEG–Visual Alignment via Dynamic Brain Networks.

Yiheng Liu, `Chuhang Zheng`, Peiliang Gong, Jingtao Liu, Daoqiang Zhang, Qi Zhu. (Co-first Author)

[[paper]](https://arxiv.org/pdf/2607.18344) [[code]](https://github.com/LiuYiheng1/FSDBN-EEG) 

</div>
</div>

## 🤖 Emotion Decoding & Biometrics
<div class='paper-box'><div class='paper-box-image'><div><div class="badge">TIFS 2025</div><img src='images/TIFS2025.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

**IEEE TIFS (CCF-A, SCI Q1, IF:8.0)**

Disentangled Representation Learning for Robust Brainprint Recognition.

`Chuhang Zheng`, Qi Zhu, Lunke Fei, Shengrong Li, Xiangping Zhai, David Zhang, Daoqiang Zhang.

[[paper]](https://ieeexplore.ieee.org/abstract/document/11138010) [[code]](https://github.com/xbrainnet/ADN) 

</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">ACM MM 2025</div><img src='images/MM2025.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

**ACM MM 2025 (CCF-A)**

HeLo: Heterogeneous Multi-Modal Fusion with Label Correlation for Emotion Distribution Learning.

`Chuhang Zheng`, Chunwei Tian, Jie Wen, Daoqiang Zhang, Qi Zhu.

[[paper]](https://dl.acm.org/doi/abs/10.1145/3746027.3754852) [[code]](https://github.com/kaio-99/HeLo) 

</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">TAFFC 2023</div><img src='images/TAFFC2023.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

**IEEE TAFFC (CCF-B, SCI Q1, IF:9.8)**
	
Dynamic Confidence-Aware Multi-Modal Emotion Recognition.

Qi Zhu, `Chuhang Zheng`, Zheng Zhang, Wei Shao, Daoqiang Zhang.

[[paper]](https://ieeexplore.ieee.org/abstract/document/10349925) [[code]](https://github.com/xbrainnet/CAFNet) 

</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">MICCAI 2023</div><img src='images/MICCAI2023.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

**MICCAI 2023 (CCF-B, Early Accept)**

Prior-Driven Dynamic Brain Networks for Multi-modal Emotion Recognition

`Chuhang Zheng`, Wei Shao, Daoqiang Zhang, Qi Zhu.

[[paper]](https://link.springer.com/chapter/10.1007/978-3-031-43993-3_38) 

</div>
</div>

- **PR 2026** : [Disentangling spatio-temporal topological representations for cross-device EEG emotion recognition.](https://www.sciencedirect.com/science/article/abs/pii/S0031320326021424)

$~~~~~~$ Kun Wang, Qi Zhu, Junyong Zhao, `Chuhang Zheng`, Daoqiang Zhang. 

- **CogSci 2026** : [Neuro-Composer: Bridging Intention and Articulation via Dual-Stream Predictive Coding and Metacognitive Feedback.](https://escholarship.org/uc/item/3gv1w1kc)

$~~~~~~$ Liying Zhang, Qi Zhu, Peiliang Gong, `Chuhang Zheng`, Kun Wang, Daoqiang Zhang. 

- **ICML 2026** : [ViEEG: Hierarchical Neural Coding with Cross-Modal Progressive Enhancement for EEG-Based Visual Decoding.](https://arxiv.org/abs/2505.12408)

$~~~~~~$ Minxu Liu, Donghai Guan, `Chuhang Zheng`, Chunwei Tian, Jie Wen, Qi Zhu. 

- **ICME 2026** : [Non-Depersonalized Dynamics Disentanglement for EEG Cross-Subject Emotion Recognition.](https://arxiv.org/)

$~~~~~~$ Minxu Liu, Donghai Guan, `Chuhang Zheng`, Qi Zhu. 

- **IEEE TETCI 2026** : [Heterogeneous Modality Dynamic Trustworthy Fusion Network for Cross-Subject Sleep Stage Classification.](https://ieeexplore.ieee.org/abstract/document/11339351/)

$~~~~~~$ Kun Wang, Qi Zhu, Junyong Zhao, `Chuhang Zheng`, Wei Shao, Daoqiang Zhang. 

- **IEEE TIP 2025** : [Spatio-Temporal Evolutionary Graph Learning for Brain Network Analysis using Medical Imaging.](https://ieeexplore.ieee.org/abstract/document/11164962)

$~~~~~~$ Shengrong Li, Qi Zhu, Chunwei Tian, Li Zhang, Bo Shen, `Chuhang Zheng`, Daoqiang Zhang, Wei Shao. 

- **IEEE TAFFC 2025** : [Multi-Modal Cross-Subject Emotion Feature Alignment and Recognition with EEG and Eye Movements.](https://ieeexplore.ieee.org/document/10938180)

$~~~~~~$ Qi Zhu, Ting Zhu, Lunke Fei, `Chuhang Zheng`, Wei Shao, Daoqiang Zhang, David Zhang. 

- **IEEE TCDS 2025** : [Multi-Modal Discriminative Network for Emotion Recognition across Individuals.](https://ieeexplore.ieee.org/document/10930808)

$~~~~~~$ Minxu Liu, Donghai Guan, `Chuhang Zheng`, Qi Zhu. 

- **Arxiv 2025** : [ViEEG: Hierarchical Neural Coding with Cross-Modal Progressive Enhancement for EEG-Based Visual Decoding.](https://arxiv.org/abs/2505.12408)

$~~~~~~$ Minxu Liu, Donghai Guan, `Chuhang Zheng`, Chunwei Tian, Jie Wen, Qi Zhu. 

- **IEEE TCBB 2024** : [Discriminative Domain Adaption Network for Simultaneously Removing Batch Effects and Annotating Cell Types in Single-Cell RNA-Seq.](https://ieeexplore.ieee.org/abstract/document/10737708/)

$~~~~~~$ Qi Zhu, Aizhen Li, Zheng Zhang, `Chuhang Zheng`, Junyong Zhao, Jin-Xing Liu, Daoqiang Zhang, Wei Shao. 

- **ACAIT 2023** : [Triplet Graph Attention Network for EEG-Based Cross-Subject Emotion Recognition.](https://ieeexplore.ieee.org/abstract/document/10528495/)

$~~~~~~$ Ting Zhu, `Chuhang Zheng`, Yueying Zhou, Pengpai Wang, Qi Zhu. 


<span class='anchor' id='-ryjx'></span>

# 🏅 Honors
- *2026.10* 2026年中国科协青年科技人才培育工程博士生专项计划 (2026 CAST Young Science and Technology Talent Cultivation Program, Doctoral Track)
- *2026.10* “华为杯”第八届中国研究生人工智能创新大赛全国一等奖 ("Huawei Cup" 8th China Graduate Student Artificial Intelligence Innovation Competition, ranked:3)
- *2025.03* 南京航空航天大学“优秀毕业研究生” (NUAA Outstanding Graduate Student)
- *2024.11* 研究生国家奖学金 (National Scholarship for Master Student)
- *2024.11* 南京航空航天大学“科研创新先进个人” (NUAA Innovation Research Advanced Individual)
- *2024.11* 中国国际大学生创新大赛全国金奖 (National Gold Award of China International College Students Innovation Competition, ranked:5)
- *2024.10* 山东省大学生创新大赛省级金奖 (Shandong Provincial Gold Award of College Students Innovation Competition, ranked:3)
- *2024.01* 南京航空航天大学“三好研究生” (NUAA Merit Student)
- *2023.12* 南京航空航天大学“科研创新先进个人” (NUAA Innovation Research Advanced Individual)

<span class='anchor' id='-xshy'></span>

# 🏛️ Others
- **Journal Review**

&emsp;IEEE Transactions on Pattern Analysis and Machine Intelligence (TPAMI)

&emsp;IEEE Transactions on Systems, Man and Cybernetics: Systems (TSMC)

&emsp;Information Processing and Management (IPM)

&emsp;Information Fusion (INFFUS)

&emsp;‌Biomedical Signal Processing and Control

&emsp;Scientific Report

&emsp;Multimedia Systems

&emsp;Computational Intelligence



- **Conference Review**

&emsp;NIPS 2026

&emsp;ICML 2026

&emsp;AAAI 2026

&emsp;CVPR 2025

&emsp;ACM MM 2025, 2026













