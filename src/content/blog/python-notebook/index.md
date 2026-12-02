---
title: "Python 学习笔记"
description: "基础知识 Python print()函数遇到逗号会输出一个空格，如print('A','B')则输出A b input(string)输入字符串 Python程序大小写敏感 print()函数可以使用r''来表示不进行转义，还有'''.."
pubDate: 2016-08-05T04:02:00.000Z
updatedDate: 2018-02-07T07:22:32.899Z
category: "笔记"
tags: ["笔记", "Python"]
heroImage: "./PythonPost.gif"
---
# 基础知识

1.  Python `print()`函数遇到逗号会输出一个空格，如`print('A','B')`则输出`A b`
2.  `input(string)`输入字符串
3.  Python程序大小写敏感
4.  `print()`函数可以使用`r''`来表示不进行转义，还有`'''...'''`方法进行多行输入
5.  Python的整数没有大小限制，浮点数也没有大小限制（超出一定范围就会显示为`inf`）
6.  Python是一种动态语言
7.  `ord()`获取字符的整数表示`chr()`把编码转化对应的字符
8.  在Python中，无法显示为`ASCII`的字符用`\x##`表示
9.  `encode()`编码`decode()`解码
10.  `len()`函数可以计算字符数，也可以计算`list`的元素个数，但当遇到`b'xxxxx'`就计算字节数
11.  在文档开头使用`#-*- coding:utf-8 -*-`来表示文档应使用utf-8格式解码
12.  `print()`函数用于标准化输出时，无法进行计算功能
13.  `list`相当于数组，可以存放任意类型的数据（包括数组），读取通过添加负号可以从后向前读取，常用函数如下:

-   `append()`添加元素
-   `insert(index,item)`插入指定位置元素
-   `pop(i)`删除i位置的元素

1.  Python中新增了类型`tuple`，是一种不变长度，数据的数组，从而保护数组安全，定义方法为：`class=(1,23,4)`，注意：定义一个元素的tuple时，为避免消除歧义，要加逗号，如`class=(1,)`
2.  Python写条件判断形式与一般不同，如下：
    
    ```python
    if age>18:
        print('your age is',age)
        print('adult')
    elif age>=6:
        print('teenager')
    else:
        print('child')
    #if判断条件还可以简写成if x...的形式，一般来说，只要是非零数值，非空字符串，非空list，就判断为true，否则为false
    ```
    
3.  `input()`函数会将用户输入的数据转化为`string`类型，因此数据要使用`int()`函数进行转化
    
4.  `range()`函数可以用于生成整数序列如`range(101)`生成从0-100的数，`list()`函数可以将其转化为数组
5.  循环的两种使用方法：
    
    ```python
    classmates=['Bone','An','Xi']
    for x in classmates:
      print(x)
    x=0
    while x<len(classmates):
      print(classmates[x])
      x++
    ```
    
6.  `dict`是一种key-value的存储方式（类似于hash表）,可以通过`in`或者`get`方法来检测是否有这个key值：  
    `'Bone'in classmates`,`classmates.get('Bone')`,`classmates.get('Bone',1)`(最后一个是自己指定方法)，可以通过`pop()`方法删除元素，定义dict的方法为：`classmates={1:'Bone',2:'An',3:'Xi'}`,另外，`dict`的key必须是不可变对象:string/整数等
    
7.  函数名是指向函数的一个引用，完全可以用`a=abs`这种方式进行转换  
    常用的函数：

-   `abs()`：绝对值
-   `int()`/`float()`/`str()`/`bool()`/`hex()`（整数转十六进制）：数据类型的转换
-   `isinstance(temp,(type1,type2,..))`数据类型的检查

1.  函数定义用`def`,一般函数没有返回语句的时候默认返回None，同时，函数返回允许返回多个数值
    
    ```python
    def test(a)
      x=a-1
      y=a+1
      return x,y
    x,y=test(5)
    #其实返回值是一个tuple
    ```
    
2.  缺少了`pass`,如果么有写完全的话，就会出现错误
    
3.  函数的参数由位置参数、默认参数（n=xx）（调用的时候可以采用直接写或者是（n=xx）的形式，但注意默认参数为list等可变变量的时候，如下1:）、可变参数（定义时加上`*`表示，相当于传入是一个tuple，调用时也可以直接使用`*+tuple/listName`的方法）、关键字参数（`**+name`的声明方法，相当于dict的形式，形式与可变参数类似）、命名关键字参数，如下2：
    
    ```python
    1.def my_fun(L=[]):
        L.append("end")
        return L
      >>>my_fun();
      ["end"]
      >>>my_fun();
      ["end","end"]
      #因为默认参数是个变量，他指向了[]的地址
      #更改如下
      def my_fun(L=None):
        if L=None:
          L=[]
        L.append("end")
    ``` 
    ```python
      def person(name,age,*,city="Beijing",job)
      #定义方法,以*分开后边为命名关键字参数，可以有缺省值
      person("Bone",18，job="coder")
      #调用时必须写明参数名称
    ```
    
4.  参数组合的调用顺序为必选参数、默认参数、可变参数/命名关键字参数、关键字参数
    

## 高级特性

1.  `list/tuple/string`切片方法L\[index1:index2:interval\] (支持负值)
2.  任何可以迭代的类型都可以使用`for in`来进行迭代，通常，判断某个类型是否可以迭代用`collections`的`Iterable`模块进行，判断方式为：isinstance(temp,Iterable)。`enumerate`可以将list转化为索引-值的方式（如：`for i,v in emunerate(['a','b']):print(i,v)`），另外，`for in`可以使用多个不同的变量：`for x,y in xxxx`
3.  dict的存储不是按照list的方式顺序排列
4.  使用`for in`的方式迭代`dic`时，迭代的结果是key，如果要迭代value，可以使用`for value in d.values()`，如果两个都要迭代，可以使用`for k,v in d.items()`。
5.  列表生成式直接创建list：\[表达式 for循环 判断\]（ep. \[x\*x for x in range(1,11) if x%2==0\]）
6.  isinstance()函数是判断是否是某一类型（isinstance(A,str)）
7.  一边循环一遍计算的机制，称为生成器（generator）  
    生成器的特点如下:
    
    -   两种生成方法：列表生成式将\[\]改为()，如：g=(x\*x for x in range(11))。函数生成方法：
    
    ```python
     def fib(max):
       n, a, b = 0, 0, 1
       while n < max:
         yield b
         a, b = b, a + b
         n = n + 1
       return 'done'
    #遇到yield停止执行，直到下次调用，要想得到返回值，必须抓取错误，stopIteration()函数
    ```
    
    -   next函数获取下一生成值
    -   生成器也是可以迭代的：for in循环可以使用
8.  iterator和iterable的区别(生成器是iterator，也是iterable的，但是list、triple、dict为iterable)，可以使用iter()来转化

## 函数式编程

1.  函数名也是变量
2.  函数式编程就是让函数的参数接收函数，同时也支持返回值为函数，这样的函数是高阶函数。
3.  map()函数、reduce()函数、filter()函数：
    -   map()函数和reduce()都是接收两个参数，且第一个参数为函数名，区别是执行顺序不一样，map是第二个参数中的iterable的每个值都执行一次，但是reduce则是将每两个值执行后，以结果和第三个进行运算。特别注意：map()函数的返回值是一个iterator
    -   filter()函数和map()函数接收参数和返回值都一样，不同的是filter是根据第一个参数返回值为true或者false来决定是否保留第二个参数的当前值。
4.  sorted()函数进行排序函数，接收三个参数，第一个为一个list，第二个是key（即对list进行调整的参数），第三个是reverse=true/false。运行顺序为先key和reverse，然后是进行sort。
5.  闭包和Javascript一样
6.  匿名函数则与javascript不同，python中匿名以lambda表示，冒号前面为参数，后变为表达式，返回值为表达式内容。
7.  装饰器，@语法
8.  `functools.partial(func-name,*args,**kw)`相当于给func-name函数增加参数args，kw，并返回该函数，称之为偏函数

## 模块

```
st=>start: 父文件
cond=>condition: 有无__init__.py
op1=>operation: 父文件为顶层包(也为模块)
op3=>operation: 父文件为普通文件
op2=>operation: 模块.py

st->cond->op1->op2
cond(yes)->op1
cond(no)->op3
op3->op2
```

模块标准书写方式

```python
#!/usr/bin/env python3
# -*- coding:utf-8 -*-
'文档说明，以模块文件的遇到的第一个字符串为文档说明，可以通过__doc__来调取'
__author__='BoneAn'
#以下为模块代码...
```

1.  通过命令行调用模块，其`__name__`为`__main__`
2.  `sys.argv`属性用list存储了命令行的所有参数
3.  模块的作用域：

-   `__name__`等的命名方式是特殊变量，一般不用于命名
-   private变量通过`_XXX`的方式来命名

1.  第三方库的搜索网址为[点击这里](/www.pypi.python.org/),python自带的第三方库下载工具为pip
2.  添加模块，python搜索的路径可以通过sys.path找到

## 类

1.  关键字为`class`，格式为`class className(parentClassName)`
2.  一般会大写首字母
3.  实例也可以有自己的属性，和静态语言不同
4.  类的方法第一个参数必须为self
5.  可以通过`__init__`方法来强制添加实例的必要属性
6.  可以和模板的方式一样来设置私有变量
7.  继承和多态与静态语言不同，只要是某个类与基类有相同的方法，就可以使用基类的相同的函数：
    
    ```python
     class Animal(object):
       def run():
         print("is run!!")
     class Car(object):
       def run():
         print("car is run!")
    def isRun(animal):
       animal.run()
       #isRun()函数car和animal都可以调用
    ```
    
8.  `getattr()`、`setattr()`、`hasattr()`、`dir()`属性的应用
    

## 面向对象的高级编程

1.  动态语言可以给实例添加方法，例：`XX.name=MethodType(methodName,XX)`
2.  可以通过`__slot__`来限制给实例添加属性，例：`__slot__=('name1','name2')#tuple`,这样的只对当前类有作用，对子类无效
3.  `@property`可以设置方法直接为属性，可以将方法设为只读属性，如：
    
    ```python
     class Student(object):
      @property
       def name(self):
         return self.name
      @property
       def score(self):
         return self.score
      @score.setter
       def score(self,value):
        self.score=value
    A=Student()
    A.score=40 #可以直接通过赋值，类似于属性一样
    # 但是name属性是只读的，因为它没有setter方法
    ```
    
4.  在没有找到属性的情况下，会调用类的`__getattr__`属性
    
5.  `callable()`函数可以测试一个变量是否可以调用（是否是函数）
6.  python有很多`__XX__`类型在函数中，都是可以定制的，有很大用处
7.  枚举类，定义唯一实例的方法，比如无法改变值得常量时（类似宏定义），如：
    
    ```python
    from enum import Enum
    Month=enum('Month','Jan','Feb','Mar')
    #还可以通过@unique来确定每个值都唯一
    ```
    
8.  python在载入模块时，动态创建关于该模块的class
    
9.  `type()`函数可以返回对象的类型，也可以创建新的类型
    
    ```python
    def fn(self)
     print('great')
    Hello=type('Hello',(object),dict(hello=fn))
    Hello.hello()
    #type()接收三个参数，class名称、父类、属性
    ```
    
10.  `metaclass`在创建类的时候，动态执行`metaclass`如：
    
    ```python
    class ListMetaclass(type):
    #一般继承type
      def __new__(cls, name, bases, attrs):
      #需定义new方法，在创建类的时候执行
        attrs['add'] = lambda self, value: self.append(value)
        return type.__new__(cls, name, bases, attrs)
        #返回值为当前准备创建类的对象、类的名字、类继承父类的集合、类的方法和属性的集合
    ```
    

## 错误处理

1.  `try...except...finally`执行情况为try，遇到错误执行except，无论有没有错误，finally都会执行，也可以有多个except，try执行成功后，可以在except中加else执行。
2.  错误抛出其实是一个类，因此，except父类后，子类不会执行，[点击这里](https://docs.python.org/3/library/exceptions.html#exception-hierarchy)查看错误继承关系和类型。
3.  解释器也会抛出错误，但是程序会中断执行，可以通过logging模块来记录错误，而且不会影响程序执行
4.  `raise`可以抛出错误
5.  可以通过pdb来进行单步调试
6.  进行错误调试有三种方法，`logging`、`print`、`assert`
7.  单元测试和文档测试自己使用时在学习吧孩子

## IO编程

1.  文件读写常用的四个函数`open(path,'rb/wb/...',encoding='..',error='...')`,`read()/readlines()/readline()`,`write()类似read`,`close()`
2.  在文件写入的过程中，一般是将写入内容先保存在内存中，等到空闲时再存入硬盘，因此，为了保险，必须要使用close()方法来保证写入到硬盘中。
3.  可以通过`try`方式，但更推荐`with`：
    
    ```python
    try:
      f=open('/path/to/file','r')
      #open()方法返回read()方法的对象称为file-like object,不需要从特定的类继承，只需要有read()方法就行
      f.read()
    finally:
      if f:
        f.close()
    #with方式
    with open('/path/to/file','r') as f:
      f.read()
    ```
    
4.  `StringIO`、`BytesIO`是在内存中读写的方式
    
5.  `os`,`os.path`模块内置了大量目录操作的函数，赋值等操作在`shutil`模块中，不过应该是要下载
6.  `pickle`了解就行
7.  更常用的序列化的方式为json，与pickle一样，也有dumps、dump、load、loads，没加s为file-like object，但是注意class要进行定制，因为无法直接转换，序列化可以根据class的`__dict__`，但注意`__slots__`有的话就不行，或者需要自己写函数（可以查看dumps的文档），load则需要直接写函数，然后赋给load参数`object_hook`

## 进程和线程

1.  一个进程最少有一个线程
2.  多任务实现有三种方式：

-   多线程
-   多进程
-   多进程+多线程

1.  Unix系统中，可以通过`fork`函数来创建子进程，fork()函数返回两次，其中子进程返回为0，父进程返回子进程pidId：如：
    
    ```python
    import os
    print('Process (%s) start...' % os.getpid())
    # Only works on Unix/Linux/Mac:
    pid = os.fork()
    if pid == 0:
     print('I am child process (%s) and my parent is %s.' % (os.getpid(), os.getppid()))
    else:
     print('I (%s) just created a child process (%s).' % (os.getpid(), pid))
    ```
    
    运行结果如下：
    
    > Process (876) start…  
    > I (876) just created a child process (877).  
    > I am child process (877) and my parent is 876.
    
2.  要实现跨平台的多进程，可以使用multiprocess模块来实现，同时可以通过pipe、queue来进行进程之间的通信
3.  多线程由于有GIL锁因此无法有效利用多核，但是多进程这没有这个问题，每个进程都有自己独立的GIL锁
4.  线程之间变量是共享的，但是每个进程会复制全局变量，互不影响
5.  线程创建可以通过`_thread`，`threading`模块来实现，为了防止线程之间将全局变量改错，可以通过lock来加锁，两个方法`lock.acquire()`，`lock.release()`
6.  `threading.local`为每个不同的变量提供了方法（线程中），解决了参数在一个线程中各个函数之间互相传递的问题。
7.  多进程相较于多线程更稳定，但消耗更大
8.  计算密集型常用语C语言编写，IO密集型则用脚本语言
9.  python有模块可以直接进行分布式进程`managers`

## 正则表达式

1.  正则的写法和`Javascript`一样
2.  正则匹配的方式是贪婪匹配，即尽可能匹配到更多的字符串，因此要使用尽可能少的匹配，可以在正则后边加`?`
3.  通过引入`re`模块来干更多的事情：match方法，split方法，re.compile(正则表达式)，match.groups(),match.group()\[group(0)永远返回匹配的所有字符\]

注：`virtualenv`模块为应用提供了隔离的Python运行环境，解决了不同应用间多版本的冲突问题。

## 网络编程

1.  一个socket表示打开了一个网络连接
2.  TCP建立的连接时双向的，发送请求的为客户端
3.  服务器为了保证尽可能多的请求接收到，因此每个连接对应一个线程
4.  `socket.recv`/`socket.connnect`/`socket.socket`/`socket.send`是几个常用方法
5.  服务器端增加了`socket.bind()`/`socket.acquire()`方法
6.  UDP是UDP则是面向无连接的协议。[look here](http://www.liaoxuefeng.com/wiki/0014316089557264a6b348958f449949df42a6d3a2e542c000/001432004977916a212e2168e21449981ad65cd16e71201000)

## WEB开发

1.  浏览器是根据`content-type`来判断文件类型，并不是根据URL如：`http://www.sina.com/abc.jpg`并不一定代表就是图片
    
    > 跟踪了新浪的首页，我们来总结一下HTTP请求的流程：  
    > 步骤1：浏览器首先向服务器发送HTTP请求，请求包括：  
    > 方法：GET还是POST，GET仅请求资源，POST会附带用户数据；  
    > 路径：/full/url/path；  
    > 域名：由Host头指定：Host: www.sina.com.cn  
    > 以及其他相关的Header；  
    > 如果是POST，那么请求还包括一个Body，包含用户数据。  
    > 步骤2：服务器向浏览器返回HTTP响应，响应包括：  
    > 响应代码：200表示成功，3xx表示重定向，4xx表示客户端发送的请求有错误，5xx表示服务器端处理时发生了错误；  
    > 响应类型：由Content-Type指定；  
    > 以及其他相关的Header；  
    > 通常服务器的HTTP响应会携带内容，也就是有一个Body，包含响应的内容，网页的HTML源码就在Body中。  
    > 步骤3：如果浏览器还需要继续向服务器请求其他资源，比如图片，就再次发出HTTP请求，重复步骤1、2。
    
2.  HTTP`get`的请求方式为：`GET /path HTTP/1.1`
3.  每个Header一行一个，换行符是`\r\n`
4.  当遇到连续两个\\r\\n时，Header部分结束，后面的数据全部是Body。
5.  HTTP响应如果包含body，也是通过\\r\\n\\r\\n来分隔的。请再次注意，Body的数据类型由Content-Type头来确定，如果是网页，Body就是文本，如果是图片，Body就是图片的二进制数据
6.  `Web Server Gateway Interface(WSGI)`给我们提供了TCP等建立连接的接口，方便我们编程，通过以下函数，就可以直接响应HTTP请求
    
    ```python
    def application(environ, start_response):
      start_response('200 OK', [('Content-Type', 'text/html')])
      return [b'<h1>Hello, web!</h1>']
    ```
    

-   如上，environ包含了请求中所有的输入信息，start\_response只能运行一次，第一个参数返回响应信息，其他header信息通过第二个参数以list的形式发送（里边包tuple）
-   application可以通过自己写的server端调用（要包含WSGI服务器来调用）

1.  使用flask框架可以将我们的注意力从WSGI转移到URL对函数的映射上来，从而简化，常用于flask模板的有jinja2、Djino
