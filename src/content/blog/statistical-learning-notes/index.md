---
title: "统计学习方法笔记"
description: "统计学习方法笔记概论统计学习包括： 监督学习(supervised learning) 生成方法：先联合分布，再求其条件分布 判别方法：直接求其条件分布 非监督学习(unsupervised learning) 半监督学习(semi-sup"
pubDate: 2018-03-17T02:08:43.000Z
updatedDate: 2018-03-19T06:21:04.769Z
category: "笔记"
tags: ["机器学习", "笔记"]
heroImage: "./img.jpg"
---
# 统计学习方法笔记

## 概论

统计学习包括：

-   监督学习(supervised learning)
    -   生成方法：先联合分布，再求其条件分布
    -   判别方法：直接求其条件分布
-   非监督学习(unsupervised learning)
-   半监督学习(semi-supervised learning)
-   强化学习(reinforcement learning)

### 模型评估和选择

1.  评估：经验风险最小化、模型风险最小化（通过正则化防止过拟合）
2.  过拟合防止方法：

-   交叉验证(简单交叉验证、s折交叉验证、留一交叉验证)：其主要根据分类的数量来区分
-   正则化

正则化：在经验风险最小化函数后添加惩罚因子，模型越复杂，惩罚因子越大（线性回归模型常用1范式或者2范式）

### 泛化能力

即模型的预测能力。
