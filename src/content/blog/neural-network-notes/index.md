---
title: "神经网络学习笔记"
description: "神经网络学习神经网络和深度学习用神经网络可以进行监督学习。 深度神经网络既有监督学习，又有无监督学习。 神经网络包括：线性回归模型、浅层神经网络、深层神经网络 要点主要有如下几个： 正向传播和反向传播正向传播是指从神经网络输入向输出方向进行"
pubDate: 2018-03-16T02:54:58.000Z
updatedDate: 2018-03-19T08:01:47.785Z
category: "笔记"
tags: ["机器学习", "笔记"]
heroImage: "./ML-Notes.jpg"
---
# 神经网络学习

## 神经网络和深度学习

用神经网络可以进行监督学习。

深度神经网络既有监督学习，又有无监督学习。

神经网络包括：线性回归模型、浅层神经网络、深层神经网络

要点主要有如下几个：

### 正向传播和反向传播

正向传播是指从神经网络输入向输出方向进行

反向传播是指从神经网络输出向输入传递，从而通过梯度下降法得到参数应该要改变的值。

### 激活函数

神经网络必须得有激活函数，而且通常是非线性函数，因为如果是线性函数，会使神经网络的深度并没有任何作用，深度的叠加最后仍旧是线性函数。

常用的激活函数有：

-   sigmoid:$a = \frac{1}{1+e^{-z}}$
-   tanh:$a = \frac{e^z-e^{-z}}{e^z+e^{-z}}$
-   Relu:$a=max(0,z)$
-   lean Relu:$a=max(0.01z,z)$

![activation function images](./Activation-fun-image.png)

### 损失函数和成本函数

损失函数(loss function)：用于算法的运行情况，再单个训练样本中的表现  
线性回归中用的是：

$$
L(y,\hat{y}) = -(ylog\hat{y} + (1-y)log(1-\hat{y}))
$$

成本函数(cost function)：所有训练样本：

$$
J(w,b)=\frac{1}{m}\sum_i^m L(y,\hat{y}
$$

### 梯度下降法

$$
W = W - \alpha\frac{dJ(w,b)}{dw}
$$

$$
b = b - \alpha\frac{dJ(w,b)}{db}
$$

其中$\alpha$是学习率，具体来说就是每次迭代的步长，这里最重要的就是偏导数的求导，但根据之前学习的链式求导法则，即可得到结果。

### 初始化过程

初始化过程中应当随机初始化权重(w和b，b设为0可以)，其中w不能全部设为0，因为这样会导致帝都下降法失效，另外，w的值一般来说也应该设的小一点，这样才可以有较快的下降速度。(由上边的激活函数就可以知道，w值越大，斜率越小)

### 超参数和参数

超参数是指可以对参数(w,b)进行影响的一类人为设定的数字，比如说层数、每层的节点数、学习率等。这些具体后边也会讲到。

### Python广播和向量计算加快速度(np.sum,np.dot)

## 改善深层神经网络：超参数调试、正则化以及优化

### 偏差和方差

偏差是相对训练集数据而言，偏差越大说明对数据无法达到很好的拟合效果。

方差则是对于测试集数据而言，方差越大说明该模型对测试数据无法达到很好拟合效果

### 正则化常用方法

1.  L2范式
2.  dropout正则化(常用inverted dropout)：通过对输入端随意归0，从而让当前层尽量不依赖前一层输入来达到。\[设置`keep-prob`变量来控制\]
3.  增加训练数据（对图像进行反转、扩大等增加数据）
4.  early stopping：通过绘制训练过程图谱，在方差较小、偏差较小时就停下来，不再进行训练。

### 梯度消失|梯度爆炸

神经网络的深度不宜过深，因为太深的神经网络会使得激活函数呈指数增长或减少，从而使的网络失效。

解决方案：初始化的时候，根据变量数量(n)随机将部分参数w设置为0：

如$W^{(L)} = np.random.randn(shape)\times np.sqrt(\frac{1}{n^{(L-1)}})$, relu:$\frac{2}{n^{(L-1)}}$

### 梯度检验

在程序中，如何检验梯度结果是否正确：

$$
\frac{\begin{Vmatrix}d\theta_{approx}-d\theta\end{Vmatrix}_2}{\begin{Vmatrix}d\theta_{approx}\end{Vmatrix}_2+\begin{Vmatrix}d\theta\end{Vmatrix}_2}
$$

其中$\theta_{approx}$计算就是常用的导数逼近来求得结果

### 其他梯度下降方法

-   mini-batch梯度下降法：该梯度下降法常用于数据量大，计算机数量较少时通过划分数据为不同的batch，分别对每个batch进行运算从而最终实现梯度下降（划分一般为$2^n$个，64~512）
-   momenturn下降法：

$$
V_{dw} = \beta V_{dw_{-1}}+(1-\beta)dw
$$

$$
w:=w-\alpha V_{dw}
$$

同理$V_{db}$，该下降法通过指数加权平均使得y轴方向下降幅度较小，而x轴方向下降幅度更大，从而实现加速迭代过程。

注意：指数加权平均在初期可能会存在偏差，常用的修正函数为：$\frac{V_t}{1-\beta^t}$

-   RMSprop：

$$
S_{dw} = \beta S_{dw_{-1}} + (1-\beta)dw^2
$$

$$
w:=w-\alpha\frac{dw}{\sqrt{S_{dw}}}
$$

同理b。通过RMSprop可以进一步减少纵轴摆动，因为纵轴摆动较大，假设这里为b，那么db较大，则$S_{db}$较大，因此更新后的b值则较小。

-   Adam：整合momenturn和RMSprop，即

$$
w:= w-\alpha\frac{V_{dw}}{\sqrt{S_{dw}}}
$$

可以在分母加一个极小值，从而防止分母为0情况出现。

### 学习率衰减

在梯度下降过程中，学习率也应当是减小的，因此这里涉及到学习率的衰减，常用的有：

$$
\alpha = \frac{1}{1+decay\_rate\times epoch\_num}\alpha
$$

$$
\alpha = 0.95^{epoch\_num}\alpha
$$

### 正则化输入和激活函数输出

Batch Norm：

$$
z_{norm} = \frac{z-u}{\sqrt{\delta^2}}
$$

$$
Z = \gamma z_{norm} + \beta
$$

通过正则化输入，可以使得分布更加匀称，从而更利于取得更好的结果，另一方面，batch Norm也有很小的dropout的作用。

使用了batch Norm后，则不需要b值，因为通过正则化过程将b值消去。

注意，使用了batch Norm后，在反向传播过程中，$\gamma$、$\beta$也需计算相关梯度

### softmax

softmax与logistic回归不同，logistic通常用于二分分类(即0，1)，而softmax则用于c分类中（即有c种可能结果），其函数如下：

对于任意输入矩阵a来说，输出$\hat{y}$满足：

$$
\hat{y}_i = \frac{e^{a_i}}{\sum_i^n e^{a_i}}
$$

算出来的值即为几种可能情况的概率$P(y|x_i)$

其损失函数为：

$$
L(\hat{y},y) = -\sum_{j=1}^n y_ilog\hat{y}_i
$$

成本函数为各训练数据损失函数之和。st=>start: Data op1=>operation: high bias cond1=>condition: Yes or No? op2=>operation: Bigger network op3=>operation: high variant cond2=>condition: Yes or No? op4=>operation: more Data|regonization|new network st->op1->cond1 cond1(yes)->op2->op1 cond1(no)->op3 op3->cond2 cond2(yes)->op4->op2 e=>end cond2(no)->e{"scale":1,"line-width":2,"line-length":50,"text-margin":10,"font-size":12} var code = document.getElementById("flowchart-0-code").value; var options = JSON.parse(decodeURIComponent(document.getElementById("flowchart-0-options").value)); var diagram = flowchart.parse(code); diagram.drawSVG("flowchart-0", options);
