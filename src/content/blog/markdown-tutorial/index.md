---
title: "Markdown 基础教程"
description: "介绍markdown基本语法与使用规范"
pubDate: 2015-11-07T13:40:00.000Z
updatedDate: 2018-02-07T06:16:54.376Z
category: "教程"
tags: ["markdown", "tutorial"]
---
介绍markdown基本语法与使用规范  

# 这是一个一号标题

## 这是一个二号标题

### 这是一个三号标题

#### 这是一个四好标题

##### 这是一个五号标题

###### 这是一个六号标题

```markdown
# 这是一个一号标题

## 这是一个二号标题

### 这是一个三号标题

#### 这是一个四好标题

##### 这是一个五号标题

###### 这是一个六号标题
```

-   无序列表1
-   无序列表2
-   无序列表3

1.  有序列表1
2.  有序列表2
3.  有序列表3

```markdown
- 无序列表1
- 无序列表2
- 无序列表3

1. 有序列表1
2. 有序列表2
3. 有序列表3
```

[baidu](http://www.baidu.com)  
![笔记](./datamining.jpg)

```markdown
[baidu](http://www.baidu.com)
![笔记](https://raw.githubusercontent.com/huianyi/-markdown-png/master/datamining.jpg)
```

> 这是一个引用  
> 要不再来一次  
> 注意要保留一个空格

```markdown
> 这是一个引用
> 要不再来一次
> 注意要保留一个空格
```

**注意**如果想让引用保留另起一段的格式，可用如下方式：  
可以多加一行空格

```markdown
> 这是一个引用
>
> 要不再来一次
>
> 注意要保留一个空格
>
```

效果：

> 这是一个引用
> 
> 要不再来一次
> 
> 注意要保留一个空格
> 
> *一个\`*\`为斜体\*

**两个\`**\`为粗体\*\*

**注意：** 要引用诸如\*在文本中，可以使用`\`进行转义

表格：  
| Tables | Are | Cool |  
|:———————-:|:———————-|———-|  
| col 3 is | right-aligned | \$1600 |  
| col 2 is | centered | \$12 |  
| zebra stripes | are neat | \$1 |

```markdown
| Tables        | Are           | Cool  |
|:---------------:|:---------------|-------|
| col 3 is      | right-aligned | \$1600 |
| col 2 is      | centered      |  \$12 |
| zebra stripes | are neat      |   \$1 |
```

在文章中使用代码时，用` ```代码名 `表示，结束用` ``` ` ,可在末尾增加代码名。

## 规范

注意两点：

1.  别乱加空格、空行
2.  一般不同类型的之间有一个空行

官方规范地址：[mdRules](https://github.com/DavidAnson/markdownlint/blob/v0.7.0/doc/Rules.md)
