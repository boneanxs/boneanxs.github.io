---
title: "LaTeX公式的使用教程"
description: "转载自翻译文章，由于年代久远，忘记了原地址了，如果有人知道，还望通知： 本文从math.stackexchange.com上名为MathJax basic tutorial and quick reference的问题翻译而来，并有所改动。"
pubDate: 2015-11-08T02:17:00.000Z
updatedDate: 2018-02-07T06:34:59.457Z
category: "教程"
tags: ["教程", "LaTex"]
---
转载自翻译文章，由于年代久远，忘记了原地址了，如果有人知道，还望通知：

本文从math.stackexchange.com上名为MathJax basic tutorial and quick reference的问题翻译而来，并有所改动。主要讲述了如何使用Latex语法。  

# 公式

-   `$$` 表示独自成为一个段落
-   `$` 表示为行间

## 希腊字母

| 名称 | 大写 | Tex | 小写 | Tex |
| --- | --- | --- | --- | --- |
| alpha | A | A | α | \\alpha |
| beta | B | B | β | \\beta |
| gamma | Γ | \\Gamma | γ | \\gamma |
| delta | Δ | \\Delta | δ | \\delta |
| epsilon | E | E | ϵ | \\epsilon |
| zeta | Z | Z | ζ | \\zeta |
| eta | H | H | η | \\eta |
| theta | Θ | \\Theta | θ | \\theta |
| iota | I | I | ι | \\iota |
| kappa | K | K | κ | \\kappa |
| lambda | Λ | \\Lambda | λ | \\lambda |
| mu | M | M | μ | \\mu |
| nu | N | N | ν | \\nu |
| xi | Ξ | \\Xi | ξ | \\xi |
| omicron | O | O | ο | \\omicron |
| pi | Π | \\Pi | π | \\pi |
| rho | P | P | ρ | \\rho |
| sigma | Σ | \\Sigma | σ | \\sigma |
| tau | T | T | τ | \\tau |
| upsilon | Υ | \\Upsilon | υ | \\upsilon |
| phi | Φ | \\Phi | ϕ | \\phi |
| chi | X | X | χ | \\chi |
| psi | Ψ | \\Psi | ψ | \\psi |
| omega | Ω | \\Omega | ω | \\omega |

* * *

### 上标和下标

1.  `_`表下标
2.  `^`表示上标
3.  块间使用`{}`
4.  小括号和中括号使用原始的就好
5.  注意使用`\{`表示大括号
6.  上取整：使用`\lceil` 和 `\rceil` 表示 如$\lceil x \rceil$
7.  下取整：使用`\rfloor` 和`\lfloor` 表示 如$\lfloor x \rfloor$**注意：** 中间要有空格
8.  不可见括号：使用.表示
    
    > 原始符号并不会随着公式大小缩放，因此要使用`\left(...\right)`表示  
    > 比如:
    > 
    > $$
    > \lbrace\sum_{i=0}^n i^2 = >\frac{(n^2+n)(2n+1)}{6}\rbrace
    > $$
    > 
    > 就可以改为：
    > 
    > $$
    > \left \lbrace \sum_{i=0}^n i^2 = \frac{(n^2+n)(2n+1)}{6}\right\rbrace
    > $$
    

### 求和与积分

`\sum`用来表示求和符号，其下标表示求和下限，上标表示上限。如:$\sum_1^n$。

`\int`用来表示积分符号，同样地，其上下标表示积分的上下限。如，$\int_1^\infty$

与此类似的符号还有，`\prod`：∏，`\bigcup`:⋃，`\bigcap`：⋂，`\iiint`:$\iiint$

### 分式与根式

分式可以用`\frac`表示，比如$\frac ab$,根式使用`\sqrt[数字]`表示，比如：$\sqrt\frac ab$

### 字体

1.  使用\\mathbb或\\Bbb显示黑板粗体字，此字体经常用来表示代表实数、整数、有理数、复数的大写字母。如：$\mathbb CHNQRZ$、$\Bbb CHNQRZ$。
2.  使用\\mathbf显示黑体字，如： $\mathbf anbcedfghig$。
3.  使用\\mathtt显示打印机字体，如： $\mathtt andfjdsaf$。
4.  使用\\mathrm显示罗马字体，如，$\mathrm wxyz$。
5.  使用\\mathscr显示手写体，如，$\mathscr dfjalsfa$。
6.  使用\\mathfrak显示Fraktur字母（一种德国字体），如: $\mathfrak dfasfasf$

### 特殊符号和函数

1.  常见的三角函数，求极限符号可直接使用`\+缩写`即可。如:$\sin x$ $ \lim_{1\to\infty}$
2.  比较运算符`\lt` `\gt` `\le` `ge` `\neq`,如: $a\lt b$ $a\gt c$ $a \le b$ $a \ge c$ $a\neq b$,若需要不等号，则只需加上`\not`即可，如： $\not\lt$
3.  `\times` `\div` `\pm` `\mp`表示：$\times$ $\div$ $\pm$ $\mp$，`\cdot`表示居中的点，`x \cdot y` :$x \cdot y$。
4.  集合关系与运算：`\cup` `\cap` `\setminus` `\subset` `\subseteq` `\subsetneq` `\supset` `\in` `\notin` `\emptyset` `\varnothing` ：$\cup$ $\cap$ $\setminus$ $\subset$ $\subseteq$ $\subsetneq$ $\supset$ $\in$ $\notin$ $\emptyset$ $\varnothing$
5.  表示排列使用`{n+1 \choose 2k}` 或 `\binom{n+1}{2k}`，$\binom{n+1}{2k}$
6.  箭头：`\to` `\rightarrow` `\leftarrow` `\Rightarrow` `\Leftarrow` `\mapsto` : $\to\rightarrow\leftarrow\Rightarrow\Leftarrow\mapsto$
7.  逻辑运算符：`\land` `\lor` `\lnot` `\forall` `\exists` `\top` `\bot` `\vdash` `\vDash` $\land \lor \lnot \forall \exists \top \bot \vdash \vDash$
8.  `\star` `\ast` `\oplus` `\circ` `\bullet` :$\star \ast \oplus \circ \bullet $
9.  `\approx` `\sim` `\cong` `\equiv` `\prec`:$\approx \sim \cong \equiv \prec$
10.  `\infty` `\aleph_0`: $\infty \aleph_0$
11.  `\nabla` `\partial`: $ \nabla \partial$
12.  `\Im` `\Re`: $\Im \Re$
13.  模运算 `\pmod`: $a\equiv b\pmod n$
14.  `\ldots`与`\cdots`，其区别是dots的位置不同，`ldots`位置稍低，`cdots`位置居中:$a+b+c+\cdots+z$,$a,b,c,d,\ldots,z$
15.  一些希腊字母具有变体形式，如 `\epsilon` `\varepsilon`:$\epsilon$ $\varepsilon$

### 空间

通常MathJax通过内部策略自己管理公式内部的空间，因此ab与a b（.表示空格）都会显示为ab。可以通过在ab间加入`\`,增加些许间隙，`\;`增加较宽的间隙，`\quad` 与 `\qquad` 会增加更大的间隙，如，$a\ b$(注意`\`后边跟上字母也得加空格) $a\; b$ $a\quad b$。

### 顶部符号

对于单字符，`\hat`:$\hat b$,多字符`\widehat`:$\widehat {ab}$,  
类似的还有:`\overline`,`\vec`,`\overrightarrow`,`\dot \ddot`:$\overline {abc}\ \vec {av}$(只能输两个)$\overrightarrow {adc}\ \dot d$(只能输一个) $\ddot a$(只能输一个)

### 结束

基础部分就是这些。需要注意的是一些MathJax使用的特殊字符，可以使用\\转义为原来的含义。如`\$`表示$，`\_`表示下划线.

* * *

## 表格

使用`$$\begin{array}{列样式}…\end{array}$$`这样的形式来创建表格，列样式可以是`c`表示居中，`l`左，`r`右对齐，还可以使用`|`表示一条竖线。表格中 各行使用`\\`分隔，各列使用`&`分隔。使用`\hline`在本行前加入一条直线。 例如，

```
$$ \begin{array}{c|lcr} n & \text{Left} & \text{Center} & \text{Right} \\ \hline 1 & 0.24 & 1 & 125 \\ 2 & -1 & 189 & -8 \\ 3 & -20 & 2000 & 1+10i \\ \end{array} $$
```

结果:

$$
\begin{array}{c|lcr} n & \text{Left} & \text{Center} & \text{Right} \\1 & 0.24 & 1 & 125 \\ 2 & -1 & 189 & -8 \\ 3 & -20 & 2000 & 1+10i \\ \end{array}
$$

更复杂的有：

$$
\begin{array}{c}\begin{array}{cc}\begin{array}{c|cccc}\text{min} & 0 & 1 & 2 & 3\\\hline 0 & 0 & 0 & 0 & 0\\1 & 0 & 1 & 1 & 1\\2 & 0 & 1 & 2 & 2\\3 & 0 & 1 & 2 & 3\end{array}&\begin{array}{c|cccc}\text{max}&0&1&2&3\\\hline0 & 0 & 1 & 2 & 3\\1 & 1 & 1 & 2 & 3\\2 & 2 & 2 & 2 & 3\\3 & 3 & 3 & 3 & 3\end{array}\end{array}\\\begin{array}{c|cccc}\Delta&0&1&2&3\\\hline0 & 0 & 1 & 2 & 3\\1 & 1 & 0 & 1 & 2\\2 & 2 & 1 & 0 & 1\\3 & 3 & 2 & 1 & 0\end{array}\end{array}
$$

## 矩阵

### 基本用法

使用`$$\begin{matrix}…\end{matrix}$$`这样的形式来表示矩阵，在\\begin与\\end之间加入矩阵中的元素即可。矩阵的行之间使用`\\`分隔，列之间使用`&`分隔。

例如 `$$ \begin{matrix} 1 & x & x^2 \\ 1 & y & y^2 \\ 1 & z & z^2 \\ \end{matrix} $$` 结果：

$$
\begin{matrix} 1 & x & x^2 \\ 1 & y & y^2 \\ 1 & z & z^2 \\ \end{matrix}
$$

### 加括号

如果要对矩阵加括号，可以像上文中提到的一样，使用`\left`与`\right`配合表示括号符号。也可以使用特殊的`matrix`。即替换`\begin{matrix}…\end{matrix}`中的`matrix`为`pmatrix`，`bmatrix`，`Bmatrix`，`vmatrix` , `Vmatrix`.  
如： pmatrix:$\begin{pmatrix} 1 & x & x^2 \ 1 & y & y^2 \ 1 & z & z^2 \ \end{pmatrix}$,bmatrix:$\begin{bmatrix} 1 & x & x^2 \ 1 & y & y^2 \ 1 & z & z^2 \ \end{bmatrix}$,Bmatrix:$\begin{Bmatrix} 1 & x & x^2 \ 1 & y & y^2 \ 1 & z & z^2 \ \end{Bmatrix}$,vmatrix：vmatrix$\begin{vmatrix} 1 & x & x^2 \ 1 & y & y^2 \ 1 & z & z^2 \ \end{vmatrix}$,Vmatrix：$\begin{Vmatrix}1&2\3&4\ \end{Vmatrix}$(**这里有问题，需验证**)

### 省略元素

可以使用`\cdots` $\cdots$ `\ddots` $\ddots$ `\vdots` $\vdots$ 来省略矩阵中的元素，如

$$
\begin{pmatrix} 1 & a_1 & a_1^2 & \cdots & a_1^n \\1 & a_2 & a_2^2 & \cdots & a_2^n \\ \vdots & \vdots& \vdots & \ddots & \vdots \\ 1 & a_m & a_m^2 & \cdots & a_m^n\end{pmatrix}
$$

### 增广矩阵

增广矩阵需要使用前面的array来实现，如 `$$ \left[ \begin{array}{cc|c} 1&2&3\\ 4&5&6 \end{array} \right] $$` 结果

$$
\left[ \begin{array}{cc|c} 1&2&3\\ 4&5&6 \end{array} \right]
$$

## 对齐的公式

有时候可能需要一系列的公式中等号对齐，如：

$$
\begin{align}\sqrt{37}&=\sqrt{\frac{73^2-1}{12^2}}\\&=\sqrt{\frac{73^2}{12^2}\cdot\frac{73^2-1}{73^2}} \\ & = \sqrt{\frac{73^2}{12^2}}\sqrt{\frac{73^2-1}{73^2}} \\ & = \frac{73}{12}\sqrt{1 - \frac{1}{73^2}} \\ & \approx \frac{73}{12}\left(1 - \frac{1}{2\cdot73^2}\right)\end{align}
$$

公式如下：

```
\begin{align}\sqrt{37} & = \sqrt{\frac{73^2-1}{12^2}} \\
& = \sqrt{\frac{73^2}{12^2}\cdot\frac{73^2-1}{73^2}} \\
& = \sqrt{\frac{73^2}{12^2}}\sqrt{\frac{73^2-1}{73^2}} \\
& = \frac{73}{12}\sqrt{1 - \frac{1}{73^2}} \\
& \approx \frac{73}{12}\left(1 - \frac{1}{2\cdot73^2}\right)
\end{align}
```

## 分类表达式

定义函数的时候经常需要分情况给出表达式，可使用`\begin{cases}…\end{cases}`。其中，使用`\`来分类，使用`&`指示需要对齐的位置。如:

```
f(n) =\begin{cases}n/2,  & \text{if $n$ is even} \\3n+1, & \text{if $n$ is odd}  \\\end{cases}
```

$$
f(n)=\begin{cases}n/2,&\text{if $n$ is even} \\3n+1, & \text{if $n$ is odd}\\\end{cases}
$$

括号移到右边(用array实现)

```
\left.\begin{array}{l}\text{if $n$ is even:}&n/2\\\text{if $n$is odd:}&3n+1\end{array}\right\}=f(n)
```

$$
\left.\begin{array}{l}\text{if $n$ is even:}&n/2\\\text{if $n$ is odd:}&3n+1\end{array}\right\}=f(n)
$$

最后，如果想分类之间的垂直间隔变大，可以使用`\[2ex]`代替`\`来分隔不同的情况。(3ex,4ex也可以用，1ex相当于原始距离）

注意事项详见：[markdown教程](http://mlworks.cn/posts/introduction-to-mathjax-and-latex-expression/)
