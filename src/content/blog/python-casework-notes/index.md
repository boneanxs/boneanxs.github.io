---
title: "Python 练习册笔记"
description: "这篇笔记是根据Python练习册的练习总结，主要讲了一些常用的语法错误和在变成过程中出现的问题，希望自己在以后的使用过程中能够犯更少的错误，在python编程之路上取得更大的进步！！ 如果这篇文章可以帮助到大家，那就再好不过了！！ 相关代码"
pubDate: 2018-02-10T14:41:00.000Z
updatedDate: 2018-03-07T07:07:22.803Z
category: "编程"
tags: ["笔记", "Python"]
heroImage: "./Python.png"
---
这篇笔记是根据[Python练习册](https://github.com/Yixiaohan/show-me-the-code)的练习总结，主要讲了一些常用的语法错误和在变成过程中出现的问题，希望自己在以后的使用过程中能够犯更少的错误，在python编程之路上取得更大的进步！！

如果这篇文章可以帮助到大家，那就再好不过了！！

相关代码可见于我的[github](https://github.com/huianyi/PythonCaseWork)中

持续更新中……  

# 图片角标添加

## 代码及解释

作为练习册的第一个问题，代码量很少，如下所示：

```python
from PIL import Image,ImageFont,ImageDraw

im = Image.open(r'盘符:/PythonCaseWork/图片未读小标/raw.jpg')
w,h = im.size
w = 5 * w / 6
h = 1 * h / 6
font = ImageFont.truetype(r'arial.ttf',30)
draw = ImageDraw.Draw(im)
draw.text((w,h),text='12',font=font,fill=(0,85,85,0))
im.save(r'盘符:/PythonCaseWork/图片未读小标/modified.jpg')
print('succeed!')
```

首先读取图片，取得图片的width和height，方便后续确定放置图片角标位置，接着读取特定的字体文件，然后通过`ImageDraw.Draw()`方法取得可用于绘制的图像。最后输出文件即可。

## 遇到的问题和解决方案

1.  Visual Studio Code 读取python文件是从python下载目录里开始，为了解决这个问题，使用了绝对路径的方法。
2.  读取字体文件时，要注意不同的字体文件类型有不同的读取方案，如PIL官网所说：

> load() : Load a font file. This function loads a font object from the given bitmap font file, and returns the corresponding font object.
> 
> truetype() : Load a TrueType or OpenType font from a file or file-like object, and create a font object. This function loads a font object from the given file or file-like object, and creates a font object for a font of the given size.

**注：** 官方文档请见[这里](https://pillow.readthedocs.io/en/latest/)。

# 激活码生成器

## 代码及解释

代码如下：

```python
import random
import string
import re

def isNumber(rawStr):
    pat = re.compile('^\d+$')
    if pat.match(rawStr) is None:
        return 0
    else:
        return 1
if __name__ == '__main__':
    num = ''
    while isNumber(num) == 0:
        num = input('Please input the number of codes you need:')
        pass
    digit = ''
    while isNumber(digit) == 0:
        digit = input('Please input your activation code digits:')
    for i in range(int(num)):
        result = random.sample(string.ascii_letters + string.digits,int(digit))
        print('the result is ' + ''.join(result))
```

这个问题同样十分简单，首先是检测完整性输入情况，接着使用`random类`的`sample()`方法获得结果，输出即可。

## 遇到的问题和解决方案

1.  还可以使用uuid类来生成激活码（充分显示了Python的强大）

3、4题比较简单，这里就跳过了。

# 单词统计次数

## 代码及解释

代码如下：

```python
import re

wordsList = []
wordsCounts = {}
with open(r'E://PythonCaseWork/words count/text.txt','r') as f:
    isEnd = 0
    while isEnd == 0:
        line = f.readline().lower()
        if line == '':
            isEnd = 1
            continue
        tempList = re.split(r'[^a-zA-Z\-]',line)
        for item in tempList:
            if len(item) == 1:
                continue
            if item not in wordsList:
                wordsList.append(item)
                wordsCounts[item] = 1
            else:
                wordsCounts[item] = wordsCounts[item] + 1
        pass
print(wordsCounts)
```

通过读取每行为一个循环，在这次循环过程中，通过re库的split函数来实现多种不同字符的切割，进而剔除掉标点符号、空格等非英文字符，切割完成后删掉只有一个字母的item，实现最终效果。

## 遇到的问题和解决方案

1.  在字符的切割过程中，Python自带的split函数和re库中的split函数不同，Python自带的split函数只能进行简单字符的切割，而不能实现多个字符的切割，而re则更强大，可以进行不同字符匹配切割，比如说下面这个例子：

```python
string = 'a abc  _d e'
list1 = string.split(' ') # the result is ['a', 'abc', '', '_d', 'e']
list2 = re.split(' ',string) # the result is ['a', 'abc', '', '_d', 'e']
list3 = re.split(r'[ _]',string) # the result is ['a', 'abc', '', '', 'd', 'e'], which function split() can't do it.
```

# 统计日记中最重要的词

## 问题和解决方案

由于代码量较多，贴出来影响阅读体验，这里主要说明思路即可：

阅读本题可以发现，最核心只有两点：

-   所有日记，因此可以想到要读取所有目录文件
-   日记中最重要的词语，可以想从该篇文章中词频最高下手

### 解决方案

读取文章目录可以使用如下几种方法：

1.  `os.walk()`函数读取
2.  `glob`进行读取

具体可以参考[这里](https://stackoverflow.com/questions/3207219/how-do-i-list-all-files-of-a-directory)

统计词频可以使用上一个问题中的统计单词数量部分代码，思路大致一样，注意一点就是对于stop word的处理，诸如I、is等对于文章影响不大的单词应当排除，只需要加入判断即可。

# 验证码生成器

代码在书写过程中并未遇到相应问题，这里不再赘述，只罗列出相关文档即可

1.  PIL库 `Image`,`ImageDraw`, `ImageFont`, `ImageFilter`
2.  random 库生成字母
