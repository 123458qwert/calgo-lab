/* C/Algo Lab · bundled build (auto-generated, do not edit) */

/* ===== assets/js/data/c1.js ===== */
/* C 语言课程 · 第 1–3 章 */
window.CALGO = window.CALGO || {};
(CALGO.cChapters = CALGO.cChapters || []).push({

  id: "c1",
  title: "第 1 章 走进 C 语言",
  summary: "编译流程、变量与数据类型、输入输出，完成第一个能交互的程序。",
  lessons: [
    {
      id: "c1-1", title: "编译流程与第一个程序", time: 10,
      blocks: [
        { t: "p", h: "C 语言是一门面向过程的通用编程语言，诞生于 1972 年，至今仍是操作系统、嵌入式、算法竞赛的基石。它的哲学是“贴近硬件、信任程序员”——语法简洁，但要求你清楚内存里发生了什么。" },
        { t: "h", h: "从源码到可执行文件" },
        { t: "p", h: "你写的 <code>hello.c</code> 是文本文件，不能直接运行。编译器会经历四个阶段，把它变成机器码：" },
        { t: "list", items: [
          "<b>预处理</b>：展开 <code>#include</code>、替换宏，生成 <code>hello.i</code>",
          "<b>编译</b>：语法分析、优化，生成汇编代码 <code>hello.s</code>",
          "<b>汇编</b>：把汇编翻译成目标文件 <code>hello.o</code>（二进制）",
          "<b>链接</b>：把目标文件和标准库合并，得到可执行文件"
        ] },
        { t: "code", title: "编译命令（gcc）", code: String.raw`gcc hello.c -o hello   # 编译
./hello                # Linux / macOS 运行
hello.exe              # Windows 运行` , out: "" },
        { t: "code", title: "hello.c", code: String.raw`#include <stdio.h>   // 引入标准输入输出

int main(void) {
    printf("Hello, C!\n");
    return 0;            // 0 表示程序正常结束
}`, out: String.raw`Hello, C!` },
        { t: "tip", h: "C 语言程序从 <code>main</code> 函数开始执行。函数体用花括号 <code>{}</code> 包裹，每个语句以分号 <code>;</code> 结尾，字符串里的 <code>\\n</code> 表示换行。" },
        { t: "warn", h: "常见错误：漏写分号、中文分号、<code>#include</code> 拼写错误、引号用了中文引号。编译器报错时先看第一条错误，后面的往往是连锁反应。" },
        { t: "p", h: "注释有两种：<code>// 单行注释</code> 和 <code>/* 多行注释 */</code>。注释是写给人看的，不会影响运行。" }
      ],
      quiz: [
        { q: "C 语言程序的入口函数是？", o: ["start", "main", "init", "run"], a: 1, e: "程序总是从 main 函数开始执行，执行到 return 或末尾结束。" },
        { q: "把 .c 源文件变成 .o 目标文件的是哪个阶段？", o: ["预处理", "编译与汇编", "链接", "运行"], a: 1, e: "预处理只做文本替换；编译+汇编生成目标文件；链接器最后把目标文件和库合并成可执行文件。" }
      ]
    },
    {
      id: "c1-2", title: "变量与基本数据类型", time: 12,
      blocks: [
        { t: "p", h: "变量是内存中的一块“有名字的空间”。声明变量时要写类型和名字：<code>int age = 18;</code>，其中 <code>int</code> 决定这块空间的大小和解释方式。" },
        { t: "h", h: "最常用的基本类型" },
        { t: "table", head: ["类型", "典型大小", "用途", "printf 格式"], rows: [
          ["char", "1 字节", "单个字符 / 小整数", "%c"],
          ["int", "4 字节", "普通整数", "%d"],
          ["long long", "8 字节", "大整数（常见于竞赛）", "%lld"],
          ["float", "4 字节", "单精度小数", "%f"],
          ["double", "8 字节", "双精度小数（默认用这个）", "%lf"]
        ] },
        { t: "p", h: "注意：类型大小与平台有关，用 <code>sizeof</code> 可以查看当前编译器的真实大小，例如 <code>sizeof(int)</code>。" },
        { t: "code", title: "声明与 sizeof", code: String.raw`#include <stdio.h>

int main(void) {
    int age = 18;
    double pi = 3.14159;
    char grade = 'A';
    printf("age=%d, pi=%.2f, grade=%c\n", age, pi, grade);
    printf("int size = %zu bytes\n", sizeof(int));
    return 0;
}`, out: String.raw`age=18, pi=3.14, grade=A
int size = 4 bytes` },
        { t: "tip", h: "变量命名规则：只能由字母、数字、下划线组成，不能以数字开头，区分大小写，不能使用 <code>int</code>、<code>return</code> 等关键字。建议用小写加下划线，如 <code>max_score</code>。" },
        { t: "p", h: "常量用 <code>const</code> 修饰（如 <code>const double PI = 3.14;</code>），或者用宏 <code>#define MAX 100</code>。常量声明后不能再被修改。" },
        { t: "warn", h: "局部变量如果没有初始化，它的值是“不确定”的。使用未初始化的变量属于未定义行为，务必写成 <code>int x = 0;</code>。" }
      ],
      quiz: [
        { q: "以下哪个变量名是合法的？", o: ["2nd_value", "total score", "max_score", "int"], a: 2, e: "不能以数字开头、不能含空格、不能使用关键字；max_score 合法。" },
        { q: "double 类型的变量用 printf 输出，应该用什么格式？", o: ["%d", "%f", "%c", "%s"], a: 1, e: "double 用 %f 输出（scanf 读入时用 %lf）。" }
      ]
    },
    {
      id: "c1-3", title: "printf 与 scanf：让程序会说话", time: 12,
      blocks: [
        { t: "p", h: "程序要和人交互，就需要输入输出。<code>printf</code> 负责输出，<code>scanf</code> 负责从键盘读入，它们都定义在 <code>stdio.h</code> 中。" },
        { t: "code", title: "输入两个整数并求和", code: String.raw`#include <stdio.h>

int main(void) {
    int a, b;
    printf("请输入两个整数：");
    scanf("%d %d", &a, &b);     // 变量前要加 & 取地址
    printf("sum = %d\n", a + b);
    return 0;
}`, out: String.raw`请输入两个整数：3 5
sum = 8` },
        { t: "h", h: "格式说明符速查" },
        { t: "table", head: ["说明符", "含义", "示例"], rows: [
          ["%d", "int", "printf(\"%d\", 5)"],
          ["%lld", "long long", "printf(\"%lld\", 5000000000LL)"],
          ["%f / %.2f", "float/double（控制小数位）", "printf(\"%.2f\", 3.14159)"],
          ["%c", "char", "printf(\"%c\", 'A')"],
          ["%s", "字符串", "printf(\"%s\", name)"],
          ["%%", "输出百分号本身", "printf(\"100%%\")"]
        ] },
        { t: "tip", h: "<code>scanf</code> 的每个普通变量参数前面必须加 <code>&</code>，否则程序会写错内存，可能直接崩溃。读入字符串（字符数组）时不需要加 &。" },
        { t: "warn", h: "格式符与类型必须匹配：用 <code>%d</code> 读 double 是错误行为。读 double 用 <code>%lf</code>，读 long long 用 <code>%lld</code>。" },
        { t: "p", h: "读入一行带空格的文本用 <code>fgets(buf, sizeof(buf), stdin)</code>（可读空格），读取字符串用 <code>scanf(\"%s\", str)</code>（遇空格停止）。" }
      ],
      quiz: [
        { q: "若 a 是 int 变量，scanf 读入时正确写法是？", o: ["scanf(\"%d\", a);", "scanf(\"%d\", &a);", "scanf(&a, \"%d\");", "scanf(\"%s\", a);"], a: 1, e: "scanf 需要变量的地址，所以用 &a。" },
        { q: "要在屏幕上输出 3.14，下列哪种写法最合适？", o: ["printf(\"%.2f\", 3.14159);", "printf(\"%d\", 3.14);", "printf(\"%c\", 3.14);", "printf(\"%s\", 3.14);"], a: 0, e: "%.2f 表示保留两位小数，3.14159 输出为 3.14。" }
      ]
    }
  ]
},

{
  id: "c2",
  title: "第 2 章 运算符与表达式",
  summary: "算术、关系、逻辑、位运算，以及类型转换——写出没有隐藏 bug 的表达式。",
  lessons: [
    {
      id: "c2-1", title: "算术、赋值与自增自减", time: 10,
      blocks: [
        { t: "p", h: "算术运算符有 <code>+ - * / %</code>。其中整数相除会向零截断，<code>7 / 2</code> 的结果是 3 而不是 3.5；<code>%</code> 只能用于整数。" },
        { t: "code", title: "整数除法与取模", code: String.raw`#include <stdio.h>

int main(void) {
    int a = 7, b = 2;
    printf("%d %d\n", a / b, a % b);       // 3 1
    printf("%.2f\n", 7.0 / 2);             // 3.50
    return 0;
}`, out: String.raw`3 1
3.50` },
        { t: "p", h: "赋值运算 <code>=</code> 把右边赋给左边；复合赋值 <code>a += 3</code> 等价于 <code>a = a + 3</code>，还有 <code>-= *= /= %=</code>。" },
        { t: "h", h: "自增自减" },
        { t: "code", title: "i++ 与 ++i", code: String.raw`int i = 5;
int a = i++;   // a = 5, i = 6（先取值，再加）
int j = 5;
int b = ++j;   // b = 6, j = 6（先加，再取值）
printf("%d %d %d %d\n", a, b, i, j);`, out: String.raw`5 6 6 6` },
        { t: "tip", h: "不要把多个自增写进同一个表达式（如 <code>i++ + ++i</code>）。C 标准没有规定求值顺序，结果不可移植。分开写最安全。" },
        { t: "warn", h: "两个 int 相乘再存入 int 可能溢出。竞赛里常见做法是先把一个操作数转成 <code>long long</code>：<code>(long long)a * b</code>。" }
      ],
      quiz: [
        { q: "在 C 语言中，7 / 2 的整数结果是？", o: ["3.5", "3", "4", "0"], a: 1, e: "两个整数相除结果仍是整数，小数部分被截断。" },
        { q: "执行 int i=2; int x=i++; 后，x 和 i 分别是？", o: ["3 和 2", "2 和 3", "3 和 3", "2 和 2"], a: 1, e: "后置自增先把 i 的原值赋给 x，再让 i 加 1。" }
      ]
    },
    {
      id: "c2-2", title: "关系、逻辑与短路求值", time: 10,
      blocks: [
        { t: "p", h: "关系运算符 <code>== != > >= < <=</code> 的结果是 0（假）或 1（真）。注意判断相等是两个等号，一个等号是赋值。" },
        { t: "table", head: ["运算符", "含义", "示例"], rows: [
          ["==", "等于", "if (a == 3)"],
          ["!=", "不等于", "if (a != 0)"],
          ["&&", "逻辑与（都真才真）", "if (a > 0 && b > 0)"],
          ["||", "逻辑或（一个真就真）", "if (a == 0 || b == 0)"],
          ["!", "逻辑非", "if (!found)"]
        ] },
        { t: "h", h: "短路求值：很重要！" },
        { t: "p", h: "<code>&&</code> 左边为假时，右边不再计算；<code>||</code> 左边为真时，右边不再计算。这常被用来先检查安全性：" },
        { t: "code", title: "防止越界访问", code: String.raw`int i = 0;
int arr[5] = {1, 2, 3, 4, 5};
// 先判断 i < 5 再访问 arr[i]，顺序不能反
if (i >= 0 && i < 5 && arr[i] == 1) {
    printf("ok\n");
}`, out: String.raw`ok` },
        { t: "tip", h: "运算符优先级记忆：<code>!</code> 最高，其次 <code>* / %</code>，再 <code>+ -</code>，再比较 <code>< ></code>，再 <code>== !=</code>，然后 <code>&&</code>，最后 <code>||</code>。不确定就加括号。" },
        { t: "warn", h: "经典坑：<code>if (a = 0)</code> 是赋值，等价于 <code>if (0)</code>；输入里写 <code>if (x = 1)</code> 会永远为真。编译器通常会给出警告，别忽略。" }
      ],
      quiz: [
        { q: "表达式 (0 && x++) 执行后，x 的值会怎样变化？", o: ["加 1", "不变", "变成 0", "不确定"], a: 1, e: "&& 左边为 0（假），短路求值使右边不执行，所以 x 不变。" },
        { q: "表示“a 小于 b 且 a 大于 0”，正确写法是？", o: ["0 < a < b", "a > 0 && a < b", "a > 0 || a < b", "a > 0 & a < b"], a: 1, e: "关系运算符不能连写，0 < a < b 会被解释成 (0 < a) < b；用 && 连接两个条件。" }
      ]
    },
    {
      id: "c2-3", title: "位运算与类型转换", time: 12,
      blocks: [
        { t: "p", h: "位运算直接操作二进制位，在状态压缩、底层驱动、图形处理中非常常见。常用有 <code>& | ^ ~ << >></code>。" },
        { t: "table", head: ["运算", "作用", "例子（8 位示意）"], rows: [
          ["&", "按位与：同为 1 才为 1", "12 & 10 = 8"],
          ["|", "按位或：有一个 1 就为 1", "12 | 10 = 14"],
          ["^", "按位异或：不同为 1", "12 ^ 10 = 6"],
          ["~", "按位取反", "~0 = -1"],
          ["<<", "左移（相当于乘 2 的幂）", "1 << 3 = 8"],
          [">>", "右移（整数相当于除以 2 的幂）", "16 >> 2 = 4"]
        ] },
        { t: "code", title: "两个常用技巧", code: String.raw`int n = 12;
if (n & 1) printf("奇数\n");       // 取最低位判断奇偶
n = n | (1 << 2);                  // 把第 2 位（从 0 数）置 1
int cnt = 0;
for (int x = 7; x; x &= x - 1) cnt++;  // 统计二进制中 1 的个数
printf("cnt = %d\n", cnt);`, out: String.raw`cnt = 3` },
        { t: "h", h: "类型转换" },
        { t: "p", h: "隐式转换：小类型自动向大类型提升（如 int 与 double 运算时 int 转 double）。显式转换（强制类型转换）写作 <code>(double)a / b</code>。" },
        { t: "code", title: "避免整数除法", code: String.raw`int a = 7, b = 2;
printf("%.2f\n", (double)a / b);   // 3.50
printf("%.2f\n", (double)(a / b)); // 3.00，先做了整数除法`, out: String.raw`3.50
3.00` },
        { t: "warn", h: "不要对负数依赖右移结果（不同实现可能不同）；转成小类型可能丢高位，例如 <code>(char)300</code> 会溢出截断。" }
      ],
      quiz: [
        { q: "表达式 12 & 10 的结果是？", o: ["8", "10", "12", "14"], a: 0, e: "12=1100，10=1010，按位与=1000=8。" },
        { q: "要判断整数 n 是否为偶数，下列哪个写法最直接？", o: ["n % 2 == 1", "n & 1", "n >> 1", "n ^ 1"], a: 1, e: "n & 1 取最低位，为 0 即偶数；判断偶数写 (n & 1) == 0。" }
      ]
    }
  ]
},

{
  id: "c3",
  title: "第 3 章 控制流程",
  summary: "分支与循环决定程序逻辑；掌握 for、while、if 和经典套路。",
  lessons: [
    {
      id: "c3-1", title: "分支：if / else 与 switch", time: 10,
      blocks: [
        { t: "p", h: "分支让程序根据条件执行不同代码。最常用的是 <code>if ... else if ... else</code>。" },
        { t: "code", title: "成绩等级", code: String.raw`int score = 82;
if (score >= 90)       printf("A\n");
else if (score >= 80)  printf("B\n");
else if (score >= 60)  printf("C\n");
else                   printf("D\n");`, out: String.raw`B` },
        { t: "tip", h: "else 只会和离它最近的 if 配对，所以多层判断一定要写清楚缩进和花括号。即使分支只有一条语句，也建议写 <code>{ }</code> 防止误读。" },
        { t: "code", title: "switch 与 break", code: String.raw`int day = 3;
switch (day) {
    case 1: printf("Mon\n"); break;
    case 2: printf("Tue\n"); break;
    case 3: printf("Wed\n"); break;
    default: printf("Other\n"); break;
}`, out: String.raw`Wed` },
        { t: "warn", h: "switch 的每个 case 结束后忘记写 <code>break</code>，程序会“贯穿”执行下一个 case。switch 的括号里只能是整数或字符表达式，不能是浮点数或字符串。" }
      ],
      quiz: [
        { q: "switch 语句中，如果 case 后没有 break 会发生什么？", o: ["编译错误", "只执行该 case 后结束", "继续执行下一个 case 的语句", "跳过所有 case"], a: 2, e: "没有 break 就会贯穿（fall-through），继续执行后面的 case 语句。" },
        { q: "score = 75 时，下面的输出是？\nif (score >= 60) printf(\"P\"); if (score >= 90) printf(\"A\");", o: ["P", "PA", "A", "无输出"], a: 0, e: "第一个 if 为真输出 P；第二个 if 为假不输出。" }
      ]
    },
    {
      id: "c3-2", title: "循环：for / while / do-while", time: 12,
      blocks: [
        { t: "p", h: "<code>for</code> 适合已知次数的循环，<code>while</code> 适合“满足条件就一直做”，<code>do-while</code> 至少执行一次。" },
        { t: "code", title: "三种循环", code: String.raw`// for：1 到 5
for (int i = 1; i <= 5; i++) printf("%d ", i);
printf("\n");

// while：求 1+2+...+100
int s = 0, i = 1;
while (i <= 100) { s += i; i++; }
printf("sum=%d\n", s);

// do-while：先做一次再判断
int x = 10;
do { printf("once\n"); } while (x < 5);`, out: String.raw`1 2 3 4 5 
sum=5050
once` },
        { t: "p", h: "<code>break</code> 立即跳出整个循环；<code>continue</code> 跳过本次循环剩余的语句，直接进入下一次循环。" },
        { t: "code", title: "break 与 continue", code: String.raw`for (int i = 0; i < 6; i++) {
    if (i == 2) continue;
    if (i == 5) break;
    printf("%d ", i);
}
printf("\n");`, out: String.raw`0 1 3 4 ` },
        { t: "tip", h: "嵌套循环（如 i 从 1 到 n，j 从 1 到 m）非常适合处理二维数据、矩阵和枚举组合。注意循环变量不要重名。" },
        { t: "warn", h: "写 while 循环时确保循环变量会变化，否则会死循环。例如 <code>while (i <= 100) s += i;</code> 缺少 <code>i++</code>，程序会卡住。" }
      ],
      quiz: [
        { q: "for (int i = 0; i < 6; i++) { if (i % 2 == 0) continue; printf(\"%d\", i); } 输出是？", o: ["024", "135", "0245", "123"], a: 1, e: "continue 跳过偶数，只输出奇数 1、3、5。" },
        { q: "do-while 循环和 while 循环的关键区别是？", o: ["do-while 至少执行一次", "while 至少执行一次", "do-while 不能有 break", "二者完全相同"], a: 0, e: "do-while 先执行循环体再判断条件，所以至少执行一次。" }
      ]
    },
    {
      id: "c3-3", title: "经典练习：乘法表与素数判断", time: 15,
      blocks: [
        { t: "p", h: "把循环组合起来，就能解决很多基础问题。下面两个例子是 C 语言入门必做。" },
        { t: "h", h: "1. 九九乘法表" },
        { t: "code", title: "嵌套循环", code: String.raw`#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 9; i++) {
        for (int j = 1; j <= i; j++) {
            printf("%d*%d=%-3d", j, i, i * j);
        }
        printf("\n");
    }
    return 0;
}`, out: String.raw`1*1=1  
1*2=2  2*2=4  
1*3=3  2*3=6  3*3=9  
...` },
        { t: "p", h: "外循环控制行数，内循环控制每行打印的列数（j 从 1 到 i），这就是“每行多一列”的思路。" },
        { t: "h", h: "2. 判断素数" },
        { t: "code", title: "试除法", code: String.raw`#include <stdio.h>

int is_prime(int n) {
    if (n < 2) return 0;
    for (int i = 2; 1LL * i * i <= n; i++) {
        if (n % i == 0) return 0;
    }
    return 1;
}

int main(void) {
    int n = 97;
    printf("%d 是素数：%d\n", n, is_prime(n));
    return 0;
}`, out: String.raw`97 是素数：1` },
        { t: "tip", h: "循环只需要到 <code>i*i <= n</code>，因为如果 n 有大于根号的因子，必然有一个小于等于根号的因子成对出现。这能把复杂度从 O(n) 降到 O(√n)。" },
        { t: "p", h: "常见练习：输出 1~100 内所有素数、水仙花数、斐波那契数列前 20 项。建议自己先写，再和示例对照。" }
      ],
      quiz: [
        { q: "判断素数时，循环到 i*i <= n 就足够了，原因是？", o: ["这样写更快但可能漏判", "因子总是成对出现，大于根号的因子对应一个小于根号的因子", "C 语言限制循环次数", "n 一定是偶数"], a: 1, e: "若 n = a*b 且 a > √n，则 b < √n，所以只需检查到 √n。" },
        { q: "以下循环输出多少个星号？for (int i = 1; i <= 3; i++) for (int j = 1; j <= i; j++) printf(\"*\");", o: ["3 个", "6 个", "9 个", "1 个"], a: 1, e: "每行数量依次为 1、2、3，共 1+2+3=6 个。" }
      ]
    }
  ]
}
);


/* ===== assets/js/data/c2.js ===== */
/* C 语言课程 · 第 4–6 章 */
window.CALGO = window.CALGO || {};
(CALGO.cChapters = CALGO.cChapters || []).push({

  id: "c4",
  title: "第 4 章 函数与递归",
  summary: "把复杂问题拆成函数，理解值传递、作用域和递归调用栈。",
  lessons: [
    {
      id: "c4-1", title: "函数定义、声明与调用", time: 12,
      blocks: [
        { t: "p", h: "函数是一段有名字、可重复使用的代码。C 语言程序由许多函数组成，<code>main</code> 也是函数。函数让代码更清晰、更易测试。" },
        { t: "code", title: "定义与调用", code: String.raw`#include <stdio.h>

// 函数声明（原型）
int add(int a, int b);

int main(void) {
    printf("%d\n", add(3, 4));
    return 0;
}

// 函数定义
int add(int a, int b) {
    return a + b;
}`, out: String.raw`7` },
        { t: "p", h: "函数结构：<code>返回类型 函数名(参数列表) { 函数体 }</code>。没有返回值写 <code>void</code>；参数可以是多个，也可以没有（写 <code>void</code> 更明确）。" },
        { t: "h", h: "值传递：函数拿到的是副本" },
        { t: "code", title: "交换两个变量（失败版）", code: String.raw`void swap_bad(int x, int y) {
    int t = x; x = y; y = t;
}

int main(void) {
    int a = 1, b = 2;
    swap_bad(a, b);
    printf("%d %d\n", a, b);   // 1 2
    return 0;
}`, out: String.raw`1 2` },
        { t: "warn", h: "C 语言默认是值传递：函数修改形参不会影响实参。想真正交换，要把地址传进去（指针，见第 6 章）。" },
        { t: "tip", h: "函数要“短小、单一职责”：一个函数只做一件事。把公共逻辑抽成函数，既能复用，也方便调试。" }
      ],
      quiz: [
        { q: "C 语言中，函数参数默认的传递方式是？", o: ["引用传递", "值传递", "地址传递", "随机"], a: 1, e: "C 语言没有引用，默认值传递，形参是实参的副本。" },
        { q: "函数不需要返回值时，返回类型应写？", o: ["int", "void", "null", "不写"], a: 1, e: "void 表示没有返回值。" }
      ]
    },
    {
      id: "c4-2", title: "作用域、生命周期与存储类", time: 10,
      blocks: [
        { t: "p", h: "变量能在多大的范围内被使用，叫做作用域；变量什么时候被创建、什么时候被销毁，叫做生命周期。" },
        { t: "list", items: [
          "<b>局部变量</b>：定义在函数或代码块内，只能在该块内使用，函数结束时销毁",
          "<b>全局变量</b>：定义在所有函数外面，整个程序都能访问，默认初始化为 0",
          "<b>静态局部变量</b>：加 <code>static</code>，只初始化一次，函数结束后值仍保留"
        ] },
        { t: "code", title: "static 计数器", code: String.raw`#include <stdio.h>

int next_id(void) {
    static int id = 0;   // 只初始化一次
    return ++id;
}

int main(void) {
    printf("%d %d %d\n", next_id(), next_id(), next_id());
    return 0;
}`, out: String.raw`1 2 3` },
        { t: "tip", h: "全局变量方便但危险：函数可能无意间修改它，导致难以排查的 bug。优先使用局部变量，通过参数和返回值传递数据。" },
        { t: "warn", h: "同一个作用域里不能定义同名变量。内层块可以遮蔽外层变量，但容易混淆，尽量避免。" }
      ],
      quiz: [
        { q: "函数内有 static int count = 0; 每次调用函数时，count 会怎样？", o: ["每次都重置为 0", "保持上次的值", "变成随机值", "编译报错"], a: 1, e: "静态局部变量只初始化一次，生命周期贯穿整个程序。" },
        { q: "关于全局变量，下列说法正确的是？", o: ["默认值是随机垃圾", "整个程序可见且默认为 0", "只能在 main 中使用", "不能被函数修改"], a: 1, e: "全局变量静态存储，默认初始化为 0，整个程序都可访问。" }
      ]
    },
    {
      id: "c4-3", title: "递归：阶乘、斐波那契与汉诺塔", time: 15,
      blocks: [
        { t: "p", h: "递归函数就是“自己调用自己”。写递归一定要想清楚两件事：<b>终止条件</b>（什么时候停）和 <b>递归关系</b>（大问题如何变成小问题）。" },
        { t: "code", title: "阶乘", code: String.raw`long long fact(int n) {
    if (n <= 1) return 1;      // 终止条件
    return n * fact(n - 1);    // 递归调用
}`, out: "" },
        { t: "code", title: "斐波那契（朴素递归，效率低但直观）", code: String.raw`long long fib(int n) {
    if (n <= 2) return 1;
    return fib(n - 1) + fib(n - 2);
}
// n = 10 时返回 55`, out: "" },
        { t: "p", h: "每次函数调用都会在内存的“调用栈”上创建一个栈帧。递归太深会栈溢出，所以递归必须有明确的终止条件，并且层数不能太大。" },
        { t: "code", title: "汉诺塔：把 n 个盘子从 A 移到 C", code: String.raw`void hanoi(int n, char a, char b, char c) {
    if (n == 1) { printf("%c -> %c\n", a, c); return; }
    hanoi(n - 1, a, c, b);        // 先把上面 n-1 个移到 B
    printf("%c -> %c\n", a, c);   // 把最大的移到 C
    hanoi(n - 1, b, a, c);        // 再把 n-1 个从 B 移到 C
}
// hanoi(3, 'A', 'B', 'C') 共 7 步`, out: "" },
        { t: "tip", h: "朴素斐波那契递归中有大量重复计算（fib(5) 会重复算多次 fib(3)）。可以改成循环，或加缓存（记忆化搜索），把复杂度从指数级降到线性。" }
      ],
      quiz: [
        { q: "递归函数最不可缺少的部分是？", o: ["循环语句", "终止条件", "全局变量", "数组"], a: 1, e: "没有终止条件会无限递归，最终栈溢出。" },
        { q: "n 层汉诺塔需要移动多少次？", o: ["n", "2^n", "2^n - 1", "n^2"], a: 2, e: "递推 T(n)=2T(n-1)+1，T(1)=1，解得 2^n - 1。" }
      ]
    }
  ]
},

{
  id: "c5",
  title: "第 5 章 数组与字符串",
  summary: "连续存储的数据、字符数组、常用字符串函数，以及排序和二分查找。",
  lessons: [
    {
      id: "c5-1", title: "一维数组与二维数组", time: 12,
      blocks: [
        { t: "p", h: "数组是一组<b>相同类型</b>数据的连续集合，通过下标访问（从 0 开始）。声明：<code>int a[10];</code>，初始化：<code>int a[5] = {1, 2, 3, 4, 5};</code>。" },
        { t: "code", title: "遍历求最大值", code: String.raw`#include <stdio.h>

int main(void) {
    int a[6] = {3, 9, 2, 7, 5, 8};
    int mx = a[0];
    for (int i = 1; i < 6; i++) {
        if (a[i] > mx) mx = a[i];
    }
    printf("max = %d\n", mx);
    return 0;
}`, out: String.raw`max = 9` },
        { t: "p", h: "二维数组 <code>int m[3][4];</code> 可以看成 3 行 4 列的表格，访问 <code>m[i][j]</code>。在内存中它仍然是连续存放的。" },
        { t: "code", title: "二维数组求和", code: String.raw`int m[2][3] = {{1, 2, 3}, {4, 5, 6}};
int sum = 0;
for (int i = 0; i < 2; i++)
    for (int j = 0; j < 3; j++)
        sum += m[i][j];
printf("%d\n", sum);   // 21`, out: "" },
        { t: "warn", h: "C 语言不会检查数组越界！<code>a[10]</code> 访问长度为 10 的数组（合法下标 0~9）可能悄悄改坏别的变量，甚至崩溃。循环条件要仔细写。" }
      ],
      quiz: [
        { q: "int a[5] 中合法下标范围是？", o: ["1 到 5", "0 到 4", "0 到 5", "1 到 4"], a: 1, e: "数组下标从 0 开始，长度为 5 的数组下标是 0~4。" },
        { q: "char s[10] = \"hello\"; 占用的字符数组长度是？", o: ["5", "6", "10", "11"], a: 2, e: "数组空间是声明时的 10 个字节（含结尾 '\\0' 和剩余零填充）。" }
      ]
    },
    {
      id: "c5-2", title: "字符数组与字符串函数", time: 12,
      blocks: [
        { t: "p", h: "C 语言没有内置的 string 类型，字符串就是<b>以 '\\0' 结尾的字符数组</b>。例如 \"hello\" 实际占 6 个字节：h e l l o \\0。" },
        { t: "code", title: "两种初始化", code: String.raw`char a[] = "hello";      // 自动加 '\0'，长度 6
char b[6] = {'h','e','l','l','o','\0'};  // 手动加 '\0'
char c[20];
fgets(c, sizeof(c), stdin);  // 读一行（含空格），更安全`,
            out: "" },
        { t: "p", h: "常用字符串函数（需要 <code>#include &lt;string.h&gt;</code>）：" },
        { t: "table", head: ["函数", "功能", "说明"], rows: [
          ["strlen(s)", "字符串长度", "不含结尾 \\0"],
          ["strcpy(dst, src)", "复制字符串", "dst 要足够大"],
          ["strcat(dst, src)", "拼接字符串", "dst 要足够大"],
          ["strcmp(a, b)", "比较字符串", "相等返回 0，a>b 返回正数"],
          ["strchr(s, c)", "查找字符", "返回指针，找不到返回 NULL"]
        ] },
        { t: "code", title: "练手", code: String.raw`#include <stdio.h>
#include <string.h>

int main(void) {
    char s[50] = "hello";
    printf("%zu\n", strlen(s));        // 5
    strcat(s, " world");
    printf("%s\n", s);                 // hello world
    printf("%d\n", strcmp("abc", "abd") < 0); // 1
    return 0;
}`, out: String.raw`5
hello world
1` },
        { t: "warn", h: "<code>gets()</code> 已被 C11 移除，因为无法限制长度，极易溢出。读字符串一律用 <code>fgets</code> 或带宽度限制的 <code>scanf(\"%49s\", s)</code>。" }
      ],
      quiz: [
        { q: "字符串 \"hello\" 在内存中占用几个字节？", o: ["5", "6", "7", "不确定"], a: 1, e: "5 个字符加 1 个结尾的 '\\0'，共 6 字节。" },
        { q: "strcmp(\"apple\", \"banana\") 的返回值是？", o: ["0", "负数", "正数", "1"], a: 1, e: "按字符编码比较，'a' < 'b'，所以返回负数。" }
      ]
    },
    {
      id: "c5-3", title: "冒泡排序与二分查找（C 实现）", time: 15,
      blocks: [
        { t: "p", h: "这两个算法是数组部分的“必会款”，也是理解复杂度、循环不变量的入门。" },
        { t: "code", title: "冒泡排序", code: String.raw`void bubble_sort(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int swapped = 0;
        for (int j = 0; j < n - 1 - i; j++) {
            if (a[j] > a[j + 1]) {
                int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
                swapped = 1;
            }
        }
        if (!swapped) break;   // 本轮没有交换，已经有序
    }
}`, out: "" },
        { t: "p", h: "每一轮把当前最大的数“冒”到最后。平均/最坏时间复杂度 O(n²)，最好情况（已有序）O(n)，空间 O(1)，是稳定的排序。" },
        { t: "h", h: "二分查找（数组必须有序）" },
        { t: "code", title: "binary_search", code: String.raw`int binary_search(int a[], int n, int target) {
    int l = 0, r = n - 1;
    while (l <= r) {
        int mid = l + (r - l) / 2;   // 防溢出写法
        if (a[mid] == target) return mid;
        else if (a[mid] < target) l = mid + 1;
        else r = mid - 1;
    }
    return -1;  // 没找到
}`, out: "" },
        { t: "tip", h: "二分每次把搜索范围减半，时间复杂度 O(log n)。长度为 100 万的有序数组，最多查 20 次就能确定位置。写 while 时注意 <code>l &lt;= r</code> 还是 <code>l &lt; r</code>，要和更新方式配套。" },
        { t: "warn", h: "用 <code>mid = (l + r) / 2</code> 在 l、r 很大时可能整数溢出，推荐 <code>l + (r - l) / 2</code>。" }
      ],
      quiz: [
        { q: "长度为 n 的有序数组，二分查找的时间复杂度是？", o: ["O(n)", "O(log n)", "O(n²)", "O(1)"], a: 1, e: "每次范围减半，复杂度 O(log n)。" },
        { q: "二分查找的前提条件是？", o: ["数组元素互不相同", "数组已排好序", "数组长度是偶数", "数组只含整数"], a: 1, e: "只有有序数组才能通过中间元素判断目标在左还是右。" }
      ]
    }
  ]
},

{
  id: "c6",
  title: "第 6 章 指针",
  summary: "C 语言最核心也最容易出错的部分：地址、解引用、指针与数组、函数指针。",
  lessons: [
    {
      id: "c6-1", title: "地址、指针与解引用", time: 12,
      blocks: [
        { t: "p", h: "内存中每个变量都有一个地址。指针就是<b>保存地址</b>的变量。取地址用 <code>&</code>，通过指针访问它指向的值用 <code>*</code>（解引用）。" },
        { t: "code", title: "指针入门", code: String.raw`#include <stdio.h>

int main(void) {
    int x = 42;
    int *p = &x;          // p 指向 x
    printf("%d\n", *p);   // 42
    *p = 100;             // 通过 p 修改 x
    printf("%d\n", x);    // 100
    printf("%p\n", (void *)p);  // 输出地址
    return 0;
}`, out: String.raw`42
100
0x7ffd...` },
        { t: "list", items: [
          "<code>int *p;</code> 声明 p 是指向 int 的指针，未初始化时是野指针",
          "<code>p = NULL;</code> 置空，使用前判断 <code>if (p != NULL)</code>",
          "<code>&x</code> 取 x 的地址，类型是 <code>int *</code>",
          "<code>*p</code> 读/写 p 指向的那个 int"
        ] },
        { t: "warn", h: "不理解指针就写 C 很容易崩溃。常见错误：使用未初始化的指针、访问已释放内存、指针类型不匹配。编译时打开 <code>-Wall</code> 让编译器帮你检查。" },
        { t: "tip", h: "指针的“类型”很重要：指向 int 的指针、指向 char 的指针，偏移量和解引用时的解释方式都不同。" }
      ],
      quiz: [
        { q: "若 p 是指向 int 的指针，&x 是变量 x 的地址，正确的赋值语句是？", o: ["p = x;", "p = &x;", "p = *x;", "p = &p;"], a: 1, e: "指针保存地址，所以 p = &x。" },
        { q: "解引用运算符是？", o: ["&", "*", "->", "."], a: 1, e: "& 取地址，* 解引用（取指针指向的值）。" }
      ]
    },
    {
      id: "c6-2", title: "指针与数组、指针作为参数", time: 14,
      blocks: [
        { t: "p", h: "数组名在大多数表达式中会退化成指向第一个元素的指针。所以 <code>a[i]</code>、<code>*(a+i)</code>、<code>p[i]</code>（p=a）是等价的。" },
        { t: "code", title: "用指针遍历数组", code: String.raw`int a[4] = {10, 20, 30, 40};
int *p = a;         // 等价于 &a[0]
printf("%d\n", *p);        // 10
printf("%d\n", *(p + 2));  // 30
p++;                       // 指针移动到下一个元素
printf("%d\n", *p);        // 20
printf("%d\n", p[1]);      // 30`, out: String.raw`10
30
20
30` },
        { t: "p", h: "指针作为函数参数，可以让函数修改调用者的变量，也能避免拷贝大数组：" },
        { t: "code", title: "真正的 swap", code: String.raw`void swap(int *a, int *b) {
    int t = *a;
    *a = *b;
    *b = t;
}

int main(void) {
    int x = 1, y = 2;
    swap(&x, &y);
    printf("%d %d\n", x, y);   // 2 1
    return 0;
}`, out: String.raw`2 1` },
        { t: "code", title: "数组求和（指针写法）", code: String.raw`int sum(int *a, int n) {
    int s = 0;
    for (int i = 0; i < n; i++) s += a[i];
    return s;
}
// 调用：sum(arr, 5)`, out: "" },
        { t: "tip", h: "在函数参数里，<code>int a[]</code> 和 <code>int *a</code> 本质相同，函数并不知道数组长度，所以通常还要额外传一个 <code>n</code>。" }
      ],
      quiz: [
        { q: "int a[5]; int *p = a; 表达式 *(p + 3) 等价于？", o: ["a[3]", "a[4]", "p[4]", "a + 3"], a: 0, e: "*(a+i) 等价于 a[i]，所以 *(p+3) 是 a[3]。" },
        { q: "要让函数内的修改影响实参，应该传什么给函数？", o: ["变量的值", "变量的地址", "变量名", "数组长度"], a: 1, e: "传地址（指针），函数通过解引用修改实参。" }
      ]
    },
    {
      id: "c6-3", title: "多级指针与函数指针", time: 12,
      blocks: [
        { t: "p", h: "指针本身也有地址，所以存在“指向指针的指针”（二级指针），常见于函数需要修改一个指针变量时，例如 <code>void alloc(int **p)</code>。" },
        { t: "code", title: "二级指针", code: String.raw`int x = 10;
int *p = &x;      // 一级指针
int **pp = &p;    // 二级指针，指向 p
printf("%d\n", **pp);   // 10
printf("%d\n", *pp == p); // 1`, out: String.raw`10
1` },
        { t: "p", h: "函数指针是指向函数的指针变量，可以用来实现回调、策略选择（类似“事件处理”）：" },
        { t: "code", title: "函数指针回调", code: String.raw`#include <stdio.h>

void hello(void) { printf("Hello!\n"); }
void bye(void)   { printf("Bye!\n"); }

int main(void) {
    void (*fn)(void) = hello;   // 指向 hello 的函数指针
    fn();                       // 调用 hello
    fn = bye;
    fn();                       // 调用 bye
    return 0;
}`, out: String.raw`Hello!
Bye!` },
        { t: "tip", h: "可以配合 <code>typedef</code> 让函数指针类型更好读：<code>typedef int (*Cmp)(int, int);</code> 之后 <code>Cmp cmp;</code> 就是函数指针变量。" },
        { t: "warn", h: "函数指针赋值时，函数名会自动转换为函数地址，写成 <code>fn = &hello</code> 也可以。但不要调用错误签名的函数，C 编译器不会帮你检查参数类型。" }
      ],
      quiz: [
        { q: "如果 p 是 int* 类型且指向变量 a，那么 &p 的类型是？", o: ["int*", "int**", "int", "void*"], a: 1, e: "对指针取地址，得到指向该指针的指针，即 int**。" },
        { q: "函数指针最常见的用途是？", o: ["存储返回值", "实现回调和策略选择", "替代数组", "定义变量"], a: 1, e: "例如把排序的比较函数作为参数传入，或者注册回调函数。" }
      ]
    }
  ]
}
);


/* ===== assets/js/data/c3.js ===== */
/* C 语言课程 · 第 7–9 章 */
window.CALGO = window.CALGO || {};
(CALGO.cChapters = CALGO.cChapters || []).push({

  id: "c7",
  title: "第 7 章 结构体与自定义类型",
  summary: "用结构体把相关数据打包，配合 typedef、枚举、联合体，写出可维护的程序。",
  lessons: [
    {
      id: "c7-1", title: "结构体、嵌套与结构体数组", time: 12,
      blocks: [
        { t: "p", h: "结构体（<code>struct</code>）把不同类型的数据组合成一个整体，是 C 语言里自定义数据类型的基础。" },
        { t: "code", title: "定义与访问", code: String.raw`#include <stdio.h>

struct Student {
    char name[20];
    int age;
    double score;
};

int main(void) {
    struct Student s = {"Alice", 19, 91.5};
    printf("%s %d %.1f\n", s.name, s.age, s.score);
    s.score = 95.0;                 // 用 . 访问成员
    printf("%.1f\n", s.score);
    return 0;
}`, out: String.raw`Alice 19 91.5
95.0` },
        { t: "p", h: "结构体数组和嵌套：每个学生是一条记录，结构体里还能包含另一个结构体：" },
        { t: "code", title: "结构体数组", code: String.raw`struct Date { int y, m, d; };
struct Student {
    char name[20];
    struct Date birthday;
    double score;
};

struct Student cls[3] = {
    {"Tom", {2006, 5, 1}, 88.0},
    {"Amy", {2006, 8, 12}, 92.5},
    {"Bob", {2005, 12, 3}, 76.0}
};
for (int i = 0; i < 3; i++)
    printf("%s: %.1f\n", cls[i].name, cls[i].score);`, out: "" },
        { t: "tip", h: "结构体变量可以用 <code>=</code> 整体赋值（逐成员复制），但比较是否相等不能直接用 <code>==</code>，需要逐成员比较。" }
      ],
      quiz: [
        { q: "访问结构体变量 s 的成员 name，正确的写法是？", o: ["s->name", "s.name", "s[name]", "name.s"], a: 1, e: "普通结构体变量用 . 访问成员；指针变量用 ->。" },
        { q: "结构体最适合用来做什么？", o: ["只存整数", "把不同类型的数据组织成一个整体", "代替循环", "提高运算速度"], a: 1, e: "结构体可以把多个相关字段打包，便于传递、组织和维护。" }
      ]
    },
    {
      id: "c7-2", title: "typedef、枚举与联合体", time: 10,
      blocks: [
        { t: "p", h: "<code>typedef</code> 给类型起别名，让代码更简洁。例如用 <code>typedef struct { ... } Student;</code> 之后可以直接写 <code>Student s;</code>。" },
        { t: "code", title: "typedef struct", code: String.raw`typedef struct {
    char name[20];
    int score;
} Student;

int main(void) {
    Student s = {"Amy", 88};
    printf("%s %d\n", s.name, s.score);
    return 0;
}`, out: String.raw`Amy 88` },
        { t: "p", h: "枚举 <code>enum</code> 给一组整数常量起名字，让代码更可读：" },
        { t: "code", title: "enum 与 switch", code: String.raw`enum Color { RED, GREEN, BLUE };  // 0, 1, 2
enum Color c = GREEN;
switch (c) {
    case RED:   printf("红\n"); break;
    case GREEN: printf("绿\n"); break;
    case BLUE:  printf("蓝\n"); break;
}`, out: String.raw`绿` },
        { t: "p", h: "联合体 <code>union</code> 的所有成员共享同一块内存，同一时刻只有一个成员有效。常用于节省内存或底层协议解析。" },
        { t: "code", title: "union", code: String.raw`union Data {
    int i;
    float f;
};
union Data d;
d.i = 10;
printf("%d\n", d.i);   // 10
// 再写 d.f 会覆盖 d.i 所在的内存`, out: String.raw`10` },
        { t: "tip", h: "内存对齐：结构体的实际大小可能大于各成员之和（编译器会插入填充字节）。需要精确布局时可以用 <code>#pragma pack</code> 或按从大到小排列成员。" }
      ],
      quiz: [
        { q: "union 和 struct 的主要区别是？", o: ["union 成员共享内存，struct 成员各自占空间", "struct 不能嵌套", "union 只能放 int", "两者完全一样"], a: 0, e: "union 所有成员从同一地址开始，同一时刻通常只使用其中一个。" },
        { q: "enum Color { RED, GREEN, BLUE }; 中 BLUE 的值默认是？", o: ["0", "1", "2", "3"], a: 2, e: "枚举从 0 开始依次递增：RED=0, GREEN=1, BLUE=2。" }
      ]
    },
    {
      id: "c7-3", title: "综合案例：学生成绩管理", time: 18,
      blocks: [
        { t: "p", h: "把结构体、数组、函数、排序组合起来，做一个不依赖任何高级库的小项目：录入学生成绩，统计平均分，按分数从高到低排序并输出。" },
        { t: "code", title: "student.c", code: String.raw`#include <stdio.h>
#include <string.h>

#define MAXN 100

typedef struct {
    char name[20];
    int score;
} Student;

void sort_by_score(Student a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - 1 - i; j++) {
            if (a[j].score < a[j + 1].score) {
                Student t = a[j];
                a[j] = a[j + 1];
                a[j + 1] = t;
            }
        }
    }
}

int main(void) {
    Student cls[MAXN];
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++)
        scanf("%19s %d", cls[i].name, &cls[i].score);

    sort_by_score(cls, n);
    double sum = 0;
    for (int i = 0; i < n; i++) sum += cls[i].score;

    printf("avg = %.1f\n", sum / n);
    for (int i = 0; i < n; i++)
        printf("%-10s %d\n", cls[i].name, cls[i].score);
    return 0;
}`, out: String.raw`输入：3  Alice 88  Tom 92  Bob 76
输出：
avg = 85.3
Tom        92
Alice      88
Bob        76` },
        { t: "list", items: [
          "<code>typedef struct</code> 定义学生类型，数组保存多条记录",
          "排序时交换整个结构体变量（整体赋值）",
          "<code>%-10s</code> 左对齐输出姓名，排版更整齐",
          "<code>%19s</code> 限制名字最长 19 字符，防止数组溢出"
        ] },
        { t: "tip", h: "可以继续扩展：增加学号、按姓名查找、按分数段统计人数、把结果写入文件。小项目是巩固语法最好的方式。" }
      ],
      quiz: [
        { q: "对结构体数组按 score 从高到低排序，比较条件应该写？", o: ["if (a[j].score < a[j+1].score)", "if (a[j] < a[j+1])", "if (a[j].score > a[j+1].score)", "if (a[j+1].score < a[j].score)"], a: 0, e: "降序排序时，前面的分数小于后面就交换。" },
        { q: "scanf(\"%19s\", cls[i].name) 中 19 的作用是？", o: ["输出宽度", "最多读入 19 个字符，防止溢出", "表示 19 个学生", "按 19 进制读入"], a: 1, e: "宽度限制可避免读入过长字符串覆盖相邻内存。" }
      ]
    }
  ]
},

{
  id: "c8",
  title: "第 8 章 动态内存与文件",
  summary: "在堆上按需申请内存、实现链表，读写文件，并掌握预处理指令。",
  lessons: [
    {
      id: "c8-1", title: "动态内存：malloc、calloc、realloc、free", time: 14,
      blocks: [
        { t: "p", h: "数组长度在编译时固定，如果运行时才知道大小，就用动态内存。堆上的内存需要手动申请和释放，头文件是 <code>&lt;stdlib.h&gt;</code>。" },
        { t: "table", head: ["函数", "作用"], rows: [
          ["malloc(n)", "申请 n 字节，未初始化，失败返回 NULL"],
          ["calloc(cnt, size)", "申请 cnt*size 字节并清零"],
          ["realloc(p, n)", "调整已申请内存大小，可能移动地址"],
          ["free(p)", "释放内存，之后不应再访问 p"]
        ] },
        { t: "code", title: "申请一个动态数组", code: String.raw`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    scanf("%d", &n);

    int *a = (int *)malloc(n * sizeof(int));  // 申请 n 个 int
    if (a == NULL) { printf("内存不足\n"); return 1; }

    for (int i = 0; i < n; i++) a[i] = i * i;
    printf("%d %d\n", a[3], a[n - 1]);

    free(a);        // 用完释放
    a = NULL;       // 避免悬空指针
    return 0;
}`, out: String.raw`输入：5
9 16` },
        { t: "warn", h: "内存泄漏：申请后忘记 free，程序运行越久占内存越多。释放后继续使用（use-after-free）则是未定义行为。Valgrind、AddressSanitizer（<code>-fsanitize=address</code>）可以帮你发现这些问题。" },
        { t: "tip", h: "栈（stack）空间有限，大数组（如 <code>int a[1000000]</code>）放在函数里可能栈溢出。解决办法：全局数组、<code>static</code> 数组或 <code>malloc</code>。" }
      ],
      quiz: [
        { q: "malloc 返回 NULL 通常意味着？", o: ["申请成功但值为 0", "内存分配失败", "参数错误", "程序结束"], a: 1, e: "malloc 失败时返回 NULL，必须判断后再使用。" },
        { q: "动态申请的内存用完后应该？", o: ["不用管，程序结束自动回收", "调用 free 释放", "再次 malloc", "改成 static"], a: 1, e: "堆内存不会自动回收，需手动 free 以避免内存泄漏。" }
      ]
    },
    {
      id: "c8-2", title: "单链表：动态数据结构", time: 16,
      blocks: [
        { t: "p", h: "数组需要连续内存且长度固定；链表用指针把分散的节点串起来，插入删除是 O(1)（找到位置后），是理解指针的最佳练习。" },
        { t: "code", title: "定义节点与创建", code: String.raw`#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *next;
};

struct Node *create(int x) {
    struct Node *p = (struct Node *)malloc(sizeof(struct Node));
    p->data = x;
    p->next = NULL;
    return p;
}`, out: "" },
        { t: "code", title: "头插法 + 遍历 + 释放", code: String.raw`int main(void) {
    struct Node *head = NULL;
    // 依次插入 1, 2, 3（头插法，结果 3 -> 2 -> 1）
    for (int i = 1; i <= 3; i++) {
        struct Node *p = create(i);
        p->next = head;
        head = p;
    }
    for (struct Node *cur = head; cur; cur = cur->next)
        printf("%d ", cur->data);
    printf("\n");

    // 释放所有节点
    while (head) {
        struct Node *t = head->next;
        free(head);
        head = t;
    }
    return 0;
}`, out: String.raw`3 2 1 ` },
        { t: "tip", h: "<code>p->data</code> 等价于 <code>(*p).data</code>，是指针访问结构体成员的简写。遍历链表时用 <code>cur = cur->next</code>，判断 <code>cur != NULL</code>。" },
        { t: "p", h: "常见变体：尾插法（保持插入顺序）、带头结点（简化插入删除）、双向链表（prev/next）、循环链表（尾指向头）。建议自己实现“在指定位置插入/删除”练手。" }
      ],
      quiz: [
        { q: "节点指针 p 访问成员 data 的正确写法是？", o: ["p.data", "p->data", "p[data]", "*p->data"], a: 1, e: "指针用 ->，结构体变量才用 .。" },
        { q: "头插法依次插入 1、2、3 后，链表从头到尾的顺序是？", o: ["1 2 3", "3 2 1", "2 1 3", "3 1 2"], a: 1, e: "每次新节点成为新的头，所以顺序与插入顺序相反。" }
      ]
    },
    {
      id: "c8-3", title: "文件操作与预处理", time: 14,
      blocks: [
        { t: "p", h: "文件让数据在程序结束后仍然保留。用 <code>FILE *</code> 表示文件流，常见操作：<code>fopen</code> 打开、读写、<code>fclose</code> 关闭。" },
        { t: "table", head: ["打开模式", "含义"], rows: [
          ["\"r\"", "只读，文件必须存在"],
          ["\"w\"", "只写，不存在则创建，存在则清空"],
          ["\"a\"", "追加写入"],
          ["\"r+\"", "读写，文件必须存在"]
        ] },
        { t: "code", title: "写入与读取文件", code: String.raw`#include <stdio.h>

int main(void) {
    FILE *fp = fopen("data.txt", "w");
    if (fp == NULL) { printf("无法打开\n"); return 1; }
    fprintf(fp, "Alice 90\nBob 85\n");
    fclose(fp);

    fp = fopen("data.txt", "r");
    char name[20]; int score;
    while (fscanf(fp, "%19s %d", name, &score) == 2)
        printf("%s %d\n", name, score);
    fclose(fp);
    return 0;
}`, out: String.raw`Alice 90
Bob 85` },
        { t: "p", h: "预处理指令在编译之前处理：" },
        { t: "list", items: [
          "<code>#define PI 3.14159</code>：定义宏常量",
          "<code>#define MAX(a,b) ((a) > (b) ? (a) : (b))</code>：宏函数，参数记得加括号",
          "<code>#ifdef DEBUG</code> / <code>#endif</code>：条件编译，可用来开关调试信息",
          "<code>#include \"my.h\"</code>：包含自己的头文件"
        ] },
        { t: "warn", h: "文件用完一定要 <code>fclose</code>，否则缓冲区可能没写入磁盘。读取失败时 <code>fscanf</code> 返回成功读取的项数，用返回值控制循环比用 <code>feof</code> 更稳。" }
      ],
      quiz: [
        { q: "以 \"w\" 模式打开一个已存在的文件会发生什么？", o: ["在末尾追加", "文件内容被清空", "打开失败", "只读打开"], a: 1, e: "\"w\" 模式会截断文件，内容被清空；追加要用 \"a\"。" },
        { q: "下列哪个是条件编译的一部分？", o: ["#define", "#ifdef ... #endif", "#include", "fopen"], a: 1, e: "#ifdef/#ifndef 与 #endif 组成条件编译块。" }
      ]
    }
  ]
},

{
  id: "c9",
  title: "第 9 章 调试与工程实践",
  summary: "会写也要会查错：常见 bug、调试工具、多文件项目与构建流程。",
  lessons: [
    {
      id: "c9-1", title: "常见错误与调试技巧", time: 12,
      blocks: [
        { t: "p", h: "编程 80% 的时间在找 bug。认识常见错误模式，能让你从“改了半天不知道哪错”变成“一眼定位”。" },
        { t: "table", head: ["现象", "常见原因", "解决办法"], rows: [
          ["段错误 (Segmentation fault)", "数组越界、野指针、递归太深", "用 AddressSanitizer、打印下标检查"],
          ["结果莫名其妙", "变量未初始化、整数溢出、类型不匹配", "初始化变量、检查位宽、看警告"],
          ["程序卡死", "死循环、while 条件不变", "打印循环变量，加断点单步"],
          ["输入被跳过", "scanf 后残留换行符", "用 getchar() 吃掉换行，或改用 fgets"],
          ["答案差 1", "边界条件、off-by-one", "检查 < 还是 <=，数组下标 0 开始"]
        ] },
        { t: "h", h: "三个实用工具" },
        { t: "list", items: [
          "<b>printf 调试法</b>：在关键位置打印变量，用完删掉",
          "<b>assert 断言</b>：<code>#include &lt;assert.h&gt;</code>，<code>assert(n &gt; 0);</code>，条件不满足时立刻终止",
          "<b>gdb 调试器</b>：<code>gdb ./a.out</code>，常用命令 <code>break</code>、<code>run</code>、<code>next</code>、<code>print</code>、<code>bt</code>"
        ] },
        { t: "code", title: "编译时打开警告和内存检查", code: String.raw`gcc -Wall -Wextra -g main.c -o main
gcc -fsanitize=address -g main.c -o main   # 检查越界与内存错误
./main`, out: "" },
        { t: "tip", h: "养成习惯：每写一小段就编译运行，比写完 200 行再一次性排错快得多。先让程序跑通，再优化。" }
      ],
      quiz: [
        { q: "程序运行时出现段错误（Segmentation fault），最常见的原因是？", o: ["忘记 include", "数组越界或访问空/野指针", "注释写太多", "变量名太短"], a: 1, e: "段错误通常是访问了不该访问的内存，如越界、空指针、已释放内存。" },
        { q: "gcc 中哪个选项能打开 AddressSanitizer 检查内存错误？", o: ["-O2", "-fsanitize=address", "-lm", "-o"], a: 1, e: "-fsanitize=address 会在运行时检测越界、释放后使用等问题。" }
      ]
    },
    {
      id: "c9-2", title: "多文件项目与 Makefile", time: 14,
      blocks: [
        { t: "p", h: "规模变大后，一个 .c 文件会难以维护。C 语言的项目通常拆成“头文件 + 源文件”：头文件声明接口，源文件实现，多个源文件分别编译再链接。" },
        { t: "code", title: "math_utils.h", code: String.raw`#ifndef MATH_UTILS_H
#define MATH_UTILS_H

int add(int a, int b);
int gcd(int a, int b);

#endif`, out: "" },
        { t: "code", title: "math_utils.c", code: String.raw`#include "math_utils.h"

int add(int a, int b) { return a + b; }

int gcd(int a, int b) {
    while (b) { int t = a % b; a = b; b = t; }
    return a;
}`, out: "" },
        { t: "code", title: "main.c 与编译", code: String.raw`#include <stdio.h>
#include "math_utils.h"

int main(void) {
    printf("%d %d\n", add(3, 4), gcd(18, 12));
    return 0;
}

// 编译：gcc main.c math_utils.c -o app`, out: String.raw`7 6` },
        { t: "list", items: [
          "头文件里的 <b>include guard</b>（<code>#ifndef ... #define ... #endif</code>）防止重复包含",
          "<code>extern</code> 用于在 .c 中引用别处定义的全局变量",
          "<code>Makefile</code> 记录编译规则，<code>make</code> 只重新编译改动过的文件",
          "常见编译选项：<code>-Wall</code> 警告、<code>-g</code> 调试信息、<code>-O2</code> 优化"
        ] },
        { t: "code", title: "最小 Makefile", code: String.raw`CC = gcc
CFLAGS = -Wall -g

app: main.c math_utils.c
	$(CC) $(CFLAGS) main.c math_utils.c -o app

clean:
	rm -f app`, out: "" },
        { t: "tip", h: "现在就可以开始练了：用 C 写一个小工具（计算器、待办清单、简单数据库），从命令行参数、结构体、文件读写到错误处理完整走一遍，会比只看教程收获大得多。" }
      ],
      quiz: [
        { q: "头文件中的 #ifndef / #define / #endif 的作用是？", o: ["缩短编译时间", "防止头文件被重复包含", "声明函数", "定义宏常量"], a: 1, e: "这是 include guard，防止同一头文件在同一编译单元里被多次包含。" },
        { q: "Makefile 中目标 app 依赖 main.c 和 math_utils.c，当其中一个文件被修改后执行 make 会？", o: ["什么都不做", "重新构建 app", "删除 app", "删除源文件"], a: 1, e: "依赖文件比目标新时，make 会重新执行对应规则构建目标。" }
      ]
    }
  ]
}
);


/* ===== assets/js/data/a1.js ===== */
/* 算法课程 · 第 1–4 章 */
window.CALGO = window.CALGO || {};
(CALGO.aChapters = CALGO.aChapters || []).push({

  id: "a1",
  title: "第 1 章 复杂度与算法思维",
  summary: "用大 O 衡量算法快慢，理解递归、递推和记忆化。",
  lessons: [
    {
      id: "a1-1", title: "时间复杂度与空间复杂度", time: 12,
      blocks: [
        { t: "p", h: "算法不仅要正确，还要高效。复杂度分析不关心具体秒数，而是看<b>数据规模 n 增大时</b>，运行时间和内存的增长趋势。我们用大 O 记号表示。" },
        { t: "table", head: ["复杂度", "含义", "n = 1000 时量级", "典型算法"], rows: [
          ["O(1)", "常数级", "1", "数组下标访问、哈希查找"],
          ["O(log n)", "对数级", "10", "二分查找"],
          ["O(n)", "线性级", "1000", "遍历数组、求最大值"],
          ["O(n log n)", "线性对数", "10000", "归并排序、堆排序"],
          ["O(n²)", "平方级", "1000000", "冒泡排序、双重循环"],
          ["O(2^n)", "指数级", "天文数字", "朴素递归枚举子集"]
        ] },
        { t: "code", title: "常见循环的复杂度", code: String.raw`// O(n)：循环一次
for (int i = 0; i < n; i++) sum += a[i];

// O(n²)：两层嵌套
for (int i = 0; i < n; i++)
    for (int j = 0; j < n; j++)
        cnt++;

// O(log n)：循环变量每次减半
for (int i = 1; i < n; i *= 2) cnt++;`, out: "" },
        { t: "p", h: "规则：只保留最高阶项，忽略常数系数。比如 3n² + 2n + 5 记作 O(n²)。两个算法按顺序执行取较大的复杂度。" },
        { t: "p", h: "空间复杂度看额外使用的内存。只用了几个变量是 O(1)；开了一个长度 n 的数组是 O(n)；递归还要算上调用栈的深度。" },
        { t: "tip", h: "经验值：1 秒内大约能做 10^7 ~ 10^8 次简单运算。看到数据范围 n ≤ 10^5，就要想办法做到 O(n log n) 或更好；n ≤ 20，指数/状态压缩算法可能可行。" }
      ],
      quiz: [
        { q: "对长度为 n 的有序数组做二分查找，时间复杂度是？", o: ["O(n)", "O(log n)", "O(n²)", "O(1)"], a: 1, e: "每次把范围缩小一半，最多 log₂n 次。" },
        { q: "下面这段代码的复杂度是？\nfor (int i = 1; i < n; i *= 2) for (int j = 0; j < n; j++) cnt++;", o: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"], a: 1, e: "外层执行 log n 次，内层每次 n 次，总共 O(n log n)。" }
      ]
    },
    {
      id: "a1-2", title: "递归与递推：从斐波那契说起", time: 14,
      blocks: [
        { t: "p", h: "斐波那契数列 f(1)=1, f(2)=1, f(n)=f(n-1)+f(n-2)。直接写递归很直观，但效率极差，因为大量子问题被重复计算。" },
        { t: "code", title: "朴素递归：指数级爆炸", code: String.raw`long long fib(int n) {
    if (n <= 2) return 1;
    return fib(n - 1) + fib(n - 2);
}
// n=40 时调用次数约 2 亿次，会超时`, out: "" },
        { t: "p", h: "原因：计算 fib(5) 需要 fib(4) 和 fib(3)，而 fib(4) 又会重新算 fib(3)。一颗调用树上有大量重复节点。" },
        { t: "h", h: "解决方案 1：记忆化搜索" },
        { t: "code", title: "加一个数组缓存结果", code: String.raw`long long memo[100];
long long fib(int n) {
    if (n <= 2) return 1;
    if (memo[n]) return memo[n];  // 算过直接返回
    return memo[n] = fib(n - 1) + fib(n - 2);
}`, out: "" },
        { t: "h", h: "解决方案 2：递推（循环）" },
        { t: "code", title: "O(n) 迭代", code: String.raw`long long fib(int n) {
    long long a = 1, b = 1;
    for (int i = 3; i <= n; i++) {
        long long c = a + b;
        a = b;
        b = c;
    }
    return n <= 2 ? 1 : b;
}`, out: "" },
        { t: "tip", h: "从递归到递推是算法学习的主线之一：找到状态、明确转移、去掉重复计算。动态规划本质上就是把递推关系系统化。" }
      ],
      quiz: [
        { q: "朴素递归计算斐波那契的效率低，主要是因为？", o: ["递归调用开销固定很小", "存在大量重复子问题", "C 语言不支持递归", "数组越界"], a: 1, e: "同一 fib(k) 被反复计算多次，导致指数级调用。" },
        { q: "记忆化搜索和递推的共同点是？", o: ["都只适用于树", "都避免了重复计算子问题", "都不需要用数组", "都需要排序"], a: 1, e: "两者都把每个子问题的结果保存/复用，降低时间复杂度。" }
      ]
    }
  ]
},

{
  id: "a2",
  title: "第 2 章 排序算法",
  summary: "从平方级排序到归并、快速、堆排序，掌握比较、交换与稳定性的概念。",
  lessons: [
    {
      id: "a2-1", title: "平方级排序：冒泡、选择、插入", time: 14,
      blocks: [
        { t: "p", h: "这三种排序都是 O(n²)，适合理解思想。数据小的时候完全够用，但数据一大就会超时。" },
        { t: "code", title: "选择排序", code: String.raw`void selection_sort(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int mi = i;
        for (int j = i + 1; j < n; j++)
            if (a[j] < a[mi]) mi = j;
        if (mi != i) { int t = a[i]; a[i] = a[mi]; a[mi] = t; }
    }
}`, out: "" },
        { t: "code", title: "插入排序", code: String.raw`void insertion_sort(int a[], int n) {
    for (int i = 1; i < n; i++) {
        int key = a[i], j = i - 1;
        while (j >= 0 && a[j] > key) {
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = key;
    }
}`, out: "" },
        { t: "p", h: "冒泡排序在第 5 章已经写过：每轮把最大的数换到末尾。它的“已有序时提前结束”优化让最好情况达到 O(n)。" },
        { t: "table", head: ["算法", "平均", "最坏", "最好", "稳定"], rows: [
          ["冒泡", "O(n²)", "O(n²)", "O(n)", "稳定"],
          ["选择", "O(n²)", "O(n²)", "O(n²)", "不稳定"],
          ["插入", "O(n²)", "O(n²)", "O(n)", "稳定"]
        ] },
        { t: "tip", h: "稳定性指相等元素的相对顺序在排序后保持不变。当排序只按一个字段、而需要保留原来的相对顺序时会用到它。" }
      ],
      quiz: [
        { q: "哪种排序在最好情况下（已有序）时间复杂度可以达到 O(n)？", o: ["选择排序", "冒泡排序（带提前结束）", "快速排序", "堆排序"], a: 1, e: "带 swapped 标记的冒泡排序一轮后发现没有交换就结束，O(n)。" },
        { q: "下列哪个排序是稳定的？", o: ["选择排序", "插入排序", "堆排序", "快速排序（常规实现）"], a: 1, e: "插入排序只移动严格大于 key 的元素，相等元素保持相对顺序。" }
      ]
    },
    {
      id: "a2-2", title: "分治排序：归并与快速排序", time: 18,
      blocks: [
        { t: "p", h: "分治法：把大问题拆成两个子问题，分别解决，再合并。归并排序和快速排序都是 O(n log n) 的典范。" },
        { t: "h", h: "归并排序" },
        { t: "code", title: "merge_sort", code: String.raw`void merge(int a[], int l, int m, int r) {
    static int tmp[100000];
    int i = l, j = m + 1, k = l;
    while (i <= m && j <= r)
        tmp[k++] = (a[i] <= a[j]) ? a[i++] : a[j++];
    while (i <= m) tmp[k++] = a[i++];
    while (j <= r) tmp[k++] = a[j++];
    for (int t = l; t <= r; t++) a[t] = tmp[t];
}

void merge_sort(int a[], int l, int r) {
    if (l >= r) return;
    int m = (l + r) / 2;
    merge_sort(a, l, m);
    merge_sort(a, m + 1, r);
    merge(a, l, m, r);
}`, out: "" },
        { t: "p", h: "归并排序：先递归排好左右两半，再把两个有序数组合并。时间复杂度稳定 O(n log n)，需要 O(n) 额外空间，是稳定排序。" },
        { t: "h", h: "快速排序" },
        { t: "code", title: "quick_sort（基准取中间）", code: String.raw`void quick_sort(int a[], int l, int r) {
    if (l >= r) return;
    int i = l, j = r, p = a[(l + r) / 2];
    while (i <= j) {
        while (a[i] < p) i++;
        while (a[j] > p) j--;
        if (i <= j) { int t = a[i]; a[i] = a[j]; a[j] = t; i++; j--; }
    }
    quick_sort(a, l, j);
    quick_sort(a, i, r);
}`, out: "" },
        { t: "p", h: "快速排序每一轮选一个基准值，把小于它的放左边、大于它的放右边，再递归两边。平均 O(n log n)，最坏 O(n²)（例如数据已有序且基准选端点）。" },
        { t: "tip", h: "竞赛中用 <code>qsort</code>（stdlib）也很常见，但要自己写比较函数。理解手写快排有助于后续学习分治和线段树。" }
      ],
      quiz: [
        { q: "归并排序需要额外 O(n) 空间的主要原因？", o: ["递归调用栈", "合并两个有序段时需要临时数组", "交换元素", "比较元素"], a: 1, e: "合并操作需要一个临时数组保存结果，大小与待排序段成正比。" },
        { q: "快速排序最坏情况的时间复杂度是？", o: ["O(n log n)", "O(n)", "O(n²)", "O(log n)"], a: 2, e: "当每次划分极不均衡（如基准总是最大或最小值）时退化为 O(n²)。" }
      ]
    },
    {
      id: "a2-3", title: "堆排序与 Top-K 问题", time: 14,
      blocks: [
        { t: "p", h: "堆是一棵完全二叉树，满足：大根堆每个父节点 ≥ 子节点；小根堆每个父节点 ≤ 子节点。用数组存储时，下标 i 的孩子是 2i+1 和 2i+2（0 基）。" },
        { t: "code", title: "堆排序（大根堆）", code: String.raw`void sift_down(int a[], int n, int i) {
    while (1) {
        int l = 2 * i + 1, r = 2 * i + 2, mx = i;
        if (l < n && a[l] > a[mx]) mx = l;
        if (r < n && a[r] > a[mx]) mx = r;
        if (mx == i) break;
        int t = a[i]; a[i] = a[mx]; a[mx] = t;
        i = mx;
    }
}

void heap_sort(int a[], int n) {
    for (int i = n / 2 - 1; i >= 0; i--) sift_down(a, n, i);  // 建堆
    for (int i = n - 1; i > 0; i--) {
        int t = a[0]; a[0] = a[i]; a[i] = t;                 // 最大值放到末尾
        sift_down(a, i, 0);                                  // 调整剩余堆
    }
}`, out: "" },
        { t: "p", h: "堆排序 O(n log n)、原地 O(1) 额外空间，但不稳定。它的核心操作是“向下调整”，也是优先队列（priority_queue）的基础。" },
        { t: "h", h: "Top-K：找最大的 K 个数" },
        { t: "p", h: "维护一个大小为 K 的小根堆：遍历每个数，堆没满就放入；满了以后，如果当前数比堆顶大，就替换堆顶并下滤。最终堆里就是最大的 K 个数，复杂度 O(n log K)。" },
        { t: "code", title: "用 C 的 qsort 偷懒", code: String.raw`int cmp(const void *a, const void *b) {
    return (*(int *)b) - (*(int *)a);   // 降序
}
int main(void) {
    int a[] = {3, 1, 4, 1, 5, 9, 2, 6};
    int n = sizeof(a) / sizeof(a[0]);
    qsort(a, n, sizeof(int), cmp);
    for (int i = 0; i < 3; i++) printf("%d ", a[i]); // 9 6 5
    return 0;
}`, out: String.raw`9 6 5` },
        { t: "warn", h: "比较函数用减法可能溢出（两个大数相减超出 int 范围）。稳妥写法：<code>if (x &gt; y) return -1; if (x &lt; y) return 1; return 0;</code>。" }
      ],
      quiz: [
        { q: "堆排序的额外空间复杂度是？", o: ["O(n)", "O(log n)", "O(1)", "O(n²)"], a: 2, e: "堆排序在原数组上原地调整，不需要额外数组。" },
        { q: "找最大的 K 个数时，维护大小为 K 的小根堆，当新元素大于堆顶时应？", o: ["丢弃新元素", "替换堆顶并向下调整", "替换堆底并向上调整", "重新排序全部数据"], a: 1, e: "小根堆堆顶是当前 K 个里最小的，比它大就替换它并维护堆性质。" }
      ]
    }
  ]
},

{
  id: "a3",
  title: "第 3 章 查找与二分",
  summary: "二分查找、边界处理、二分答案——把“查找”从只会遍历提升到 log 级。",
  lessons: [
    {
      id: "a3-1", title: "二分查找与边界处理", time: 12,
      blocks: [
        { t: "p", h: "二分查找要求数组有序。每次取中间元素，和 target 比较，排除一半区间。核心三件套：<code>mid</code>、<code>l/r</code> 更新、循环条件。" },
        { t: "code", title: "标准模板（左闭右闭）", code: String.raw`int binary_search(int a[], int n, int target) {
    int l = 0, r = n - 1;
    while (l <= r) {
        int mid = l + (r - l) / 2;
        if (a[mid] == target) return mid;
        else if (a[mid] < target) l = mid + 1;
        else r = mid - 1;
    }
    return -1;
}`, out: "" },
        { t: "p", h: "更常用的是“找第一个大于等于 target 的位置”（lower_bound），它可以推导出很多变体：" },
        { t: "code", title: "lower_bound 手写", code: String.raw`// 返回第一个 >= target 的下标，不存在返回 n
int lower_bound(int a[], int n, int target) {
    int l = 0, r = n;   // 左闭右开区间 [l, r)
    while (l < r) {
        int mid = l + (r - l) / 2;
        if (a[mid] >= target) r = mid;
        else l = mid + 1;
    }
    return l;
}`, out: "" },
        { t: "list", items: [
          "查找 target 是否存在：lower_bound 后判断 a[pos] == target",
          "统计 target 出现次数：upper_bound - lower_bound",
          "第一个大于 target：用 > 替换 >=；最后一个小于：l+1 等",
          "循环条件与区间开闭必须配套，否则可能死循环或漏查"
        ] },
        { t: "tip", h: "二分也可以用在“答案空间”上——答案单调时，不直接查找元素，而是查找满足条件的最小/最大答案，这就是二分答案。" }
      ],
      quiz: [
        { q: "lower_bound(a, n, target) 返回的是？", o: ["target 首次出现的精确位置或 -1", "第一个 >= target 的位置（可能为 n）", "第一个 > target 的位置", "target 的个数"], a: 1, e: "lower_bound 返回第一个不小于 target 的下标；不存在时返回 n。" },
        { q: "在长度 1000 的有序数组中二分查找，最坏约需比较多少次？", o: ["10 次左右", "500 次", "1000 次", "1 次"], a: 0, e: "log₂1000 ≈ 10。" }
      ]
    },
    {
      id: "a3-2", title: "二分答案：最大值最小化", time: 14,
      blocks: [
        { t: "p", h: "当答案具有单调性（越大越难满足），就可以猜测一个答案 x，写一个 check(x) 判断是否可行，然后用二分找到最优答案。模板：" },
        { t: "code", title: "二分答案通用框架", code: String.raw`int lo = min_answer, hi = max_answer;
while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    if (check(mid)) hi = mid;     // 满足条件，尝试更小
    else lo = mid + 1;
}
// 结束时 lo 就是最小可行答案`, out: "" },
        { t: "p", h: "经典例子：把 n 段绳子切成 k 段等长小段，求每段最大长度。答案越大，能切出的段数越少，具有单调性。" },
        { t: "code", title: "切割绳子", code: String.raw`int check(int a[], int n, int k, int len) {
    int cnt = 0;
    for (int i = 0; i < n; i++) cnt += a[i] / len;
    return cnt >= k;
}

int max_len(int a[], int n, int k) {
    int lo = 1, hi = 100000;
    while (lo < hi) {
        int mid = lo + (hi - lo + 1) / 2;  // 向上取整，找最大可行
        if (check(a, n, k, mid)) lo = mid;
        else hi = mid - 1;
    }
    return lo;
}`, out: "" },
        { t: "warn", h: "二分答案的关键：check 必须正确且单调；求“最大值”时 mid 要向上取整，求“最小值”时向下取整，否则容易死循环（lo 和 hi 相邻时 mid==lo）。" },
        { t: "tip", h: "更多例题：砍树、分饼干、最小化最大值（如把数组分成 m 段使最大段和最小）。自己先分析单调性，再套模板。" }
      ],
      quiz: [
        { q: "能用二分答案求解的前提是？", o: ["数据已经排序", "答案具有单调性", "答案一定是整数", "数据量小"], a: 1, e: "需要满足“越容易/越难”的单调关系，才能根据 check 缩小一半范围。" },
        { q: "求最大可行答案的二分中，常见写法是？", o: ["mid = (lo + hi) / 2 向下取整，可行则 lo = mid", "mid = (lo + hi + 1) / 2 向下取整，可行则 lo = mid", "mid = (lo + hi + 1) / 2 向下取整，可行则 hi = mid", "必须线性枚举"], a: 1, e: "求最大时 mid 向上取整，可行则 lo = mid，否则 hi = mid - 1，避免死循环。" }
      ]
    }
  ]
},

{
  id: "a4",
  title: "第 4 章 递归、分治与回溯",
  summary: "快速幂、全排列、N 皇后——用递归框架解决组合与优化问题。",
  lessons: [
    {
      id: "a4-1", title: "分治与快速幂", time: 12,
      blocks: [
        { t: "p", h: "分治三步：分解（分成子问题）、解决（递归求解）、合并（组合结果）。归并排序、快速排序都是分治的典型。另一个漂亮的例子是快速幂。" },
        { t: "code", title: "快速幂：计算 a^b mod m", code: String.raw`long long qpow(long long a, long long b, long long m) {
    long long res = 1 % m;
    a %= m;
    while (b > 0) {
        if (b & 1) res = res * a % m;
        a = a * a % m;
        b >>= 1;
    }
    return res;
}`, out: "" },
        { t: "p", h: "原理：a^b = (a²)^(b/2)（b 偶），a^b = a * a^(b-1)（b 奇）。每次指数减半，时间复杂度 O(log b)。" },
        { t: "code", title: "递归写法更直观", code: String.raw`long long qpow2(long long a, long long b, long long m) {
    if (b == 0) return 1 % m;
    long long half = qpow2(a, b / 2, m);
    if (b % 2 == 0) return half * half % m;
    return half * half % m * a % m;
}`, out: "" },
        { t: "tip", h: "乘法可能溢出 long long（a,b 很大时），需要用 <code>__int128</code> 或龟速乘。取模前先取模 a %= m。" },
        { t: "p", h: "分治的另一个经典是“求逆序对”：归并排序合并两个有序段时，若右段元素先被放入，说明它比左段剩余元素都小，产生逆序对，计数即可。" }
      ],
      quiz: [
        { q: "快速幂的时间复杂度是？", o: ["O(b)", "O(log b)", "O(sqrt b)", "O(1)"], a: 1, e: "每次指数减半，循环执行 O(log b) 次。" },
        { q: "归并排序的合并步骤可以顺带统计什么？", o: ["最小值", "逆序对数量", "最大公约数", "哈希值"], a: 1, e: "右段元素先放入时，与左段剩余元素形成逆序对。" }
      ]
    },
    {
      id: "a4-2", title: "回溯：全排列与 N 皇后", time: 16,
      blocks: [
        { t: "p", h: "回溯是带撤销的 DFS：在搜索树上做出选择，递归到底后撤销选择，尝试下一种。它的框架是固定的：" },
        { t: "code", title: "回溯模板", code: String.raw`void dfs(int step) {
    if (step == n) { /* 输出一个解 */ return; }
    for (每种选择) {
        if (合法) {
            选择; dfs(step + 1); 撤销选择;
        }
    }
}`, out: "" },
        { t: "h", h: "全排列" },
        { t: "code", title: "permutation.c", code: String.raw`int used[10], path[10], n;

void dfs(int step) {
    if (step == n) {
        for (int i = 0; i < n; i++) printf("%d ", path[i]);
        printf("\n");
        return;
    }
    for (int i = 1; i <= n; i++) {
        if (!used[i]) {
            used[i] = 1;
            path[step] = i;
            dfs(step + 1);
            used[i] = 0;    // 撤销选择
        }
    }
}`, out: String.raw`n=3 时输出：
1 2 3
1 3 2
2 1 3
2 3 1
3 1 2
3 2 1` },
        { t: "h", h: "N 皇后（剪枝）" },
        { t: "p", h: "在 n×n 棋盘上放 n 个皇后，任意两个不在同一行、列、对角线。按行放置，每次尝试第 row 行第 col 列，用三个数组记录列和对角线占用情况：<code>col[j]</code>、<code>dg[row+col]</code>、<code>udg[row-col+n]</code>。" },
        { t: "code", title: "N 皇后核心", code: String.raw`int col[20], dg[40], udg[40], ans, n;

void dfs(int r) {
    if (r == n) { ans++; return; }
    for (int c = 0; c < n; c++) {
        if (col[c] || dg[r + c] || udg[r - c + n]) continue;
        col[c] = dg[r + c] = udg[r - c + n] = 1;
        dfs(r + 1);
        col[c] = dg[r + c] = udg[r - c + n] = 0;
    }
}`, out: "" },
        { t: "tip", h: "回溯的优化靠“剪枝”：提前排除不可能产生解的分支。搜索能否通过，取决于问题规模和剪枝效果。排列问题 O(n!)，N 皇后在 n≤10 内可直接搜。" }
      ],
      quiz: [
        { q: "回溯算法中“撤销选择”的目的是？", o: ["提高输出速度", "让同层其他分支能使用该状态", "减少递归层数", "避免栈溢出"], a: 1, e: "恢复现场后，后面的选择才能重新使用该元素或位置。" },
        { q: "标准 N 皇后问题中，每行放一个皇后，需要检查哪些冲突？", o: ["只有列冲突", "列与两条对角线", "行与列", "只检查对角线"], a: 1, e: "因为按行放置，行不会冲突；需要检查列和两个方向的对角线。" }
      ]
    }
  ]
}
);


/* ===== assets/js/data/a2.js ===== */
/* 算法课程 · 第 5–8 章 */
window.CALGO = window.CALGO || {};
(CALGO.aChapters = CALGO.aChapters || []).push({

  id: "a5",
  title: "第 5 章 栈、队列与哈希",
  summary: "LIFO/FIFO 数据结构、括号匹配、双指针与哈希表。",
  lessons: [
    {
      id: "a5-1", title: "栈与队列：括号匹配与单调栈", time: 14,
      blocks: [
        { t: "p", h: "栈（Stack）是后进先出（LIFO）的结构，只允许在顶端压入/弹出；队列（Queue）是先进先出（FIFO），从队尾入队、队头出队。C 语言需要自己用数组或链表实现。" },
        { t: "code", title: "括号匹配（数组模拟栈）", code: String.raw`#include <stdio.h>
#include <string.h>

int match(char *s) {
    char st[100];
    int top = 0;                  // 栈顶指针（下一个空位）
    for (int i = 0; s[i]; i++) {
        if (s[i] == '(' || s[i] == '[' || s[i] == '{') {
            st[top++] = s[i];
        } else if (s[i] == ')' || s[i] == ']' || s[i] == '}') {
            if (top == 0) return 0;
            char c = st[--top];
            if ((s[i] == ')' && c != '(') ||
                (s[i] == ']' && c != '[') ||
                (s[i] == '}' && c != '{')) return 0;
        }
    }
    return top == 0;
}

int main(void) {
    printf("%d %d\n", match("([]{})"), match("([)]"));
    return 0;
}`, out: String.raw`1 0` },
        { t: "p", h: "单调栈：求下一个更大元素" },
        { t: "p", h: "维护一个栈，栈内元素单调递减。遍历每个数时，把栈顶所有比它小的元素弹出，被弹出的元素“下一个更大元素”就是当前数。每个元素进出栈一次，O(n)。" },
        { t: "code", title: "Next Greater Element", code: String.raw`int n = 5, a[] = {2, 1, 5, 3, 4};
int ans[5], st[5], top = 0;
for (int i = 0; i < n; i++) ans[i] = -1;
for (int i = 0; i < n; i++) {
    while (top > 0 && a[st[top - 1]] < a[i]) {
        ans[st[--top]] = a[i];
    }
    st[top++] = i;
}
// ans = {5, 5, -1, 4, -1}`, out: "" },
        { t: "tip", h: "队列常见应用：BFS、滑动窗口。滑动窗口最大值可以用单调队列把 O(nk) 优化到 O(n)。" }
      ],
      quiz: [
        { q: "栈的操作特点是？", o: ["先进先出", "后进先出", "随机访问", "按键值排序"], a: 1, e: "栈是 LIFO，最后压入的最先弹出。" },
        { q: "括号匹配问题通常使用什么数据结构？", o: ["队列", "栈", "堆", "哈希表"], a: 1, e: "遇到左括号入栈，遇到右括号弹出栈顶匹配。" }
      ]
    },
    {
      id: "a5-2", title: "哈希表、双指针与前缀和", time: 14,
      blocks: [
        { t: "p", h: "哈希表通过哈希函数把键映射到数组下标，平均 O(1) 查找。C 标准库没有，竞赛中常用数组模拟（如值域不大计数）或用 <code>uthash</code>。Java/Python 的 map/dict 思路相同。" },
        { t: "h", h: "双指针：有序数组两数之和" },
        { t: "code", title: "两数之和（有序）", code: String.raw`int a[] = {1, 3, 5, 7, 9}, n = 5, target = 12;
int l = 0, r = n - 1;
while (l < r) {
    int s = a[l] + a[r];
    if (s == target) { printf("%d %d\n", l, r); break; }
    else if (s < target) l++;
    else r--;
}
// 输出 1 3（3 + 9 = 12）`, out: String.raw`1 3` },
        { t: "p", h: "滑动窗口：求最长不含重复字符的子串（字符集为小写字母）" },
        { t: "code", title: "滑动窗口", code: String.raw`int longest(char *s) {
    int last[26] = {0}, ans = 0, start = 0;
    for (int i = 0; s[i]; i++) {
        int c = s[i] - 'a';
        if (last[c]) start = start > last[c] ? start : last[c];
        ans = ans > i - start + 1 ? ans : i - start + 1;
        last[c] = i + 1;
    }
    return ans;
}
// longest("abcabcbb") == 3`, out: "" },
        { t: "h", h: "前缀和：区间求和 O(1)" },
        { t: "code", title: "前缀和", code: String.raw`int a[6] = {3, 1, 4, 1, 5, 9};
int pre[7] = {0};
for (int i = 0; i < 6; i++) pre[i + 1] = pre[i] + a[i];
// 求下标 [l, r] 的和（0 基）：pre[r+1] - pre[l]
printf("%d\n", pre[4] - pre[2]);  // a[2]+a[3] = 4+1 = 5`, out: String.raw`5` },
        { t: "tip", h: "看到“连续子数组/子串”且求和或计数，优先想：前缀和 + 哈希表，或双指针滑动窗口。" }
      ],
      quiz: [
        { q: "在有序数组上用双指针求两数之和，时间复杂度是？", o: ["O(n²)", "O(n)", "O(log n)", "O(n log n)"], a: 1, e: "l 和 r 各自只移动 n 次，总 O(n)。" },
        { q: "数组长度 n，预处理前缀和后，查询区间和的时间复杂度是？", o: ["O(n)", "O(1)", "O(log n)", "O(n²)"], a: 1, e: "pre[r+1]-pre[l] 两次查询相减即可。" }
      ]
    }
  ]
},

{
  id: "a6",
  title: "第 6 章 树与图",
  summary: "二叉树遍历、BST、图的表示、DFS/BFS、拓扑排序与最短路。",
  lessons: [
    {
      id: "a6-1", title: "二叉树遍历与二叉搜索树", time: 16,
      blocks: [
        { t: "p", h: "二叉树每个节点最多两个孩子。树的遍历有四种：前序（根左右）、中序（左根右）、后序（左右根）和层序（BFS）。" },
        { t: "code", title: "二叉树节点与三种遍历", code: String.raw`typedef struct Node {
    int val;
    struct Node *left, *right;
} Node;

void preorder(Node *r) { if (!r) return; printf("%d ", r->val); preorder(r->left); preorder(r->right); }
void inorder(Node *r)  { if (!r) return; inorder(r->left); printf("%d ", r->val); inorder(r->right); }
void postorder(Node *r){ if (!r) return; postorder(r->left); postorder(r->right); printf("%d ", r->val); }`, out: "" },
        { t: "p", h: "层序遍历用队列：根入队；循环出队一个节点并访问，把它的左右孩子依次入队。" },
        { t: "h", h: "二叉搜索树（BST）" },
        { t: "p", h: "BST 满足：左子树所有值 < 根 < 右子树所有值。因此<b>中序遍历就是有序序列</b>。查找类似二分，平均 O(log n)，最坏（退化成链）O(n)。" },
        { t: "code", title: "BST 查找", code: String.raw`Node *search(Node *root, int x) {
    while (root) {
        if (root->val == x) return root;
        root = x < root->val ? root->left : root->right;
    }
    return NULL;
}`, out: "" },
        { t: "tip", h: "堆、线段树、字典树（Trie）都是在树上的应用。先把二叉树遍历写熟，后面的树形结构都建立在它之上。" }
      ],
      quiz: [
        { q: "对二叉搜索树进行哪种遍历可以得到有序序列？", o: ["前序", "中序", "后序", "层序"], a: 1, e: "中序遍历为左-根-右，BST 中正好从小到大。" },
        { q: "层序遍历通常用什么数据结构实现？", o: ["栈", "队列", "堆", "哈希表"], a: 1, e: "队列保证按层先进先出。" }
      ]
    },
    {
      id: "a6-2", title: "图的表示与 DFS/BFS", time: 16,
      blocks: [
        { t: "p", h: "图由顶点和边组成。存储方式：邻接矩阵（n×n，适合稠密图）和邻接表（每条边存一次，适合稀疏图）。C 中常用 vector 的替代——数组模拟链表或 <code>edge[]</code> 数组。" },
        { t: "code", title: "邻接表（数组版）", code: String.raw`#define N 1005
int head[N], to[N], nxt[N], ecnt = 0;
void add_edge(int u, int v) {   // 有向边 u -> v
    to[++ecnt] = v;
    nxt[ecnt] = head[u];
    head[u] = ecnt;
}
// 遍历 u 的所有邻居：
// for (int e = head[u]; e; e = nxt[e]) { int v = to[e]; ... }`, out: "" },
        { t: "code", title: "DFS 与 BFS", code: String.raw`void dfs(int u) {
    vis[u] = 1;
    for (int e = head[u]; e; e = nxt[e]) {
        int v = to[e];
        if (!vis[v]) dfs(v);
    }
}

void bfs(int s) {
    int q[N], h = 0, t = 0;
    q[t++] = s; vis[s] = 1;
    while (h < t) {
        int u = q[h++];
        for (int e = head[u]; e; e = nxt[e]) {
            int v = to[e];
            if (!vis[v]) { vis[v] = 1; q[t++] = v; }
        }
    }
}`, out: "" },
        { t: "list", items: [
          "DFS：一条路走到黑，适合连通性、拓扑排序、回溯",
          "BFS：逐层扩展，适合无权图最短路、层序遍历",
          "复杂度：邻接表 O(n+m)，邻接矩阵 O(n²)",
          "注意判重（vis 数组），否则会无限循环"
        ] },
        { t: "tip", h: "无权图最短路用 BFS；边权为 1 用 BFS；边权不同用 Dijkstra（非负）或 SPFA。网格图（二维数组）就是隐式图，用方向数组 <code>dx[4]={1,-1,0,0}</code> 遍历邻居。" }
      ],
      quiz: [
        { q: "在无权图中求从 s 到 t 的最短路径，应优先使用？", o: ["DFS", "BFS", "Dijkstra", "拓扑排序"], a: 1, e: "BFS 逐层搜索，第一次到达即是最短路径。" },
        { q: "稀疏图用哪种存储方式更节省空间？", o: ["邻接矩阵", "邻接表", "二维数组", "哈希表"], a: 1, e: "邻接表只存实际存在的边，空间 O(n+m)。" }
      ]
    },
    {
      id: "a6-3", title: "拓扑排序与最短路径", time: 18,
      blocks: [
        { t: "p", h: "有向无环图（DAG）可以进行拓扑排序：把所有顶点排成一排，使得每条边都从前指向后。常用于课程依赖、任务调度、编译顺序。" },
        { t: "code", title: "Kahn 算法（BFS 版）", code: String.raw`int indeg[N];
// 统计入度：每条 u->v 执行 indeg[v]++
int q[N], h = 0, t = 0, cnt = 0;
for (int i = 1; i <= n; i++) if (indeg[i] == 0) q[t++] = i;
while (h < t) {
    int u = q[h++]; cnt++;
    for (int e = head[u]; e; e = nxt[e]) {
        int v = to[e];
        if (--indeg[v] == 0) q[t++] = v;
    }
}
// 若 cnt < n，说明图中有环`, out: "" },
        { t: "h", h: "Dijkstra：非负权最短路" },
        { t: "code", title: "朴素版（适合小图）", code: String.raw`#define INF 0x3f3f3f3f
int dist[N], vis[N], g[N][N];  // g[u][v] 表示边权
void dijkstra(int s) {
    for (int i = 1; i <= n; i++) dist[i] = INF;
    dist[s] = 0;
    for (int k = 1; k <= n; k++) {
        int u = 0;
        for (int i = 1; i <= n; i++)
            if (!vis[i] && (u == 0 || dist[i] < dist[u])) u = i;
        vis[u] = 1;
        for (int v = 1; v <= n; v++)
            if (g[u][v] < INF && dist[v] > dist[u] + g[u][v])
                dist[v] = dist[u] + g[u][v];
    }
}
// 大图/稀疏图用堆优化（priority_queue）到 O((n+m)log n)`, out: "" },
        { t: "p", h: "Floyd：多源最短路，三重循环，O(n³)，适合 n ≤ 300：" },
        { t: "code", title: "Floyd 状态转移", code: String.raw`for (int k = 1; k <= n; k++)
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= n; j++)
            if (dist[i][j] > dist[i][k] + dist[k][j])
                dist[i][j] = dist[i][k] + dist[k][j];`, out: "" },
        { t: "warn", h: "Dijkstra 不能处理负权边（负权用 SPFA/Bellman-Ford）。Floyd 初始化：dist[i][i]=0，其余 INF；松弛时注意 INF + 负数导致错误更新。" }
      ],
      quiz: [
        { q: "Kahn 算法结束时 cnt < n，说明图中？", o: ["有孤立点", "存在环", "有平行边", "不连通但无环"], a: 1, e: "有环时环上节点的入度永远不会变为 0。" },
        { q: "Dijkstra 算法要求边权满足什么条件？", o: ["可以为负", "非负", "都是 1", "都是正偶数"], a: 1, e: "Dijkstra 基于贪心，遇到负权边可能得到错误结果。" }
      ]
    }
  ]
},

{
  id: "a7",
  title: "第 7 章 动态规划",
  summary: "状态设计与转移方程：背包、LIS、LCS、区间 DP 与状态压缩。",
  lessons: [
    {
      id: "a7-1", title: "动态规划入门：0/1 背包", time: 16,
      blocks: [
        { t: "p", h: "动态规划（DP）适用于有<b>重叠子问题</b>和<b>最优子结构</b>的问题。四步法：状态表示、转移方程、初始化、遍历顺序。" },
        { t: "p", h: "0/1 背包：有 n 件物品，每件重量 w[i]、价值 v[i]，背包容量 W。每件物品最多选一次，求最大价值。" },
        { t: "p", h: "状态：<code>dp[j]</code> 表示容量为 j 时能获得的最大价值。转移：对每件物品，<code>dp[j] = max(dp[j], dp[j - w[i]] + v[i])</code>，j 从 W 倒序到 w[i]（保证每件只用一次）。" },
        { t: "code", title: "0/1 背包（一维滚动数组）", code: String.raw`#include <stdio.h>
int dp[1005];
int main(void) {
    int n = 4, W = 8;
    int w[] = {0, 2, 3, 4, 5};
    int v[] = {0, 3, 4, 5, 8};
    for (int i = 1; i <= n; i++)
        for (int j = W; j >= w[i]; j--)
            if (dp[j - w[i]] + v[i] > dp[j])
                dp[j] = dp[j - w[i]] + v[i];
    printf("%d\n", dp[W]);   // 9
    return 0;
}`, out: String.raw`9` },
        { t: "tip", h: "一维遍历方向很关键：0/1 背包 j 必须<b>倒序</b>（避免同一物品被用多次）；完全背包（物品无限）则<b>正序</b>。完全理解这一点就迈过 DP 门槛了。" },
        { t: "p", h: "可以扩展：恰好装满（初始化 dp[0]=0，其余 -INF）、记录方案（用二维数组或路径数组）、物品有多种选择（多重背包可用二进制拆分）。" }
      ],
      quiz: [
        { q: "0/1 背包使用一维数组时，内层循环 j 应该？", o: ["从小到大正序", "从大到小倒序", "从中间向两边", "顺序无所谓"], a: 1, e: "倒序保证计算 dp[j] 时 dp[j-w] 还是上一轮的值，避免物品重复选择。" },
        { q: "完全背包（每件物品可选无限次）一维写法中 j 的遍历方向？", o: ["倒序", "正序", "随机", "只能二维"], a: 1, e: "正序时 dp[j-w] 可能已经包含当前物品，恰好实现无限选取。" }
      ]
    },
    {
      id: "a7-2", title: "线性 DP：最长递增子序列与公共子序列", time: 16,
      blocks: [
        { t: "h", h: "最长递增子序列（LIS）" },
        { t: "p", h: "给定序列，求长度最长的严格递增子序列（不要求连续）。<code>dp[i]</code> 表示以 a[i] 结尾的最长递增子序列长度，转移：<code>dp[i] = max(dp[j]) + 1</code>（j &lt; i 且 a[j] &lt; a[i]）。" },
        { t: "code", title: "LIS O(n²)", code: String.raw`int a[] = {3, 1, 4, 1, 5, 9, 2, 6};
int n = 8, dp[8], ans = 0;
for (int i = 0; i < n; i++) {
    dp[i] = 1;
    for (int j = 0; j < i; j++)
        if (a[j] < a[i] && dp[j] + 1 > dp[i])
            dp[i] = dp[j] + 1;
    if (dp[i] > ans) ans = dp[i];
}
// ans = 4（1,4,5,9 或 1,2,5,6 等）`, out: "" },
        { t: "tip", h: "用 <code>tail</code> 数组维护“长度为 k 的 LIS 的最小结尾”，配合二分查找可以把 LIS 优化到 O(n log n)。" },
        { t: "h", h: "最长公共子序列（LCS）" },
        { t: "p", h: "给两个字符串 s、t，求最长公共子序列长度（不要求连续）。<code>dp[i][j]</code> 表示 s 前 i 个字符与 t 前 j 个字符的 LCS：相同则 <code>dp[i-1][j-1]+1</code>，否则取 <code>max(dp[i-1][j], dp[i][j-1])</code>。" },
        { t: "code", title: "LCS 二维 DP", code: String.raw`int lcs(char *s, char *t) {
    int n = strlen(s), m = strlen(t);
    static int dp[1005][1005];  // 大数组放静态区
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= m; j++) {
            if (s[i-1] == t[j-1]) dp[i][j] = dp[i-1][j-1] + 1;
            else dp[i][j] = dp[i-1][j] > dp[i][j-1] ? dp[i-1][j] : dp[i][j-1];
        }
    }
    return dp[n][m];
}`, out: "" },
        { t: "warn", h: "二维 DP 数组可能很大（1000×1000 int 约 4MB），函数里声明会栈溢出，放全局或加 <code>static</code>。" }
      ],
      quiz: [
        { q: "LIS 的 dp[i] 定义是？", o: ["前 i 个元素的最长递增子序列", "以 a[i] 结尾的最长递增子序列长度", "a[i] 的值", "最长公共子序列"], a: 1, e: "以 a[i] 结尾，转移时才能保证把 a[i] 接在更小的 a[j] 后面。" },
        { q: "LCS 中 s[i-1] != t[j-1] 时，转移是？", o: ["dp[i][j] = 0", "max(dp[i-1][j], dp[i][j-1])", "dp[i-1][j-1] + 1", "dp[i][j] - 1"], a: 1, e: "两个字符不同，至少丢弃其中一个字符，取两种情况的最大值。" }
      ]
    },
    {
      id: "a7-3", title: "区间 DP 与状态压缩 DP", time: 18,
      blocks: [
        { t: "h", h: "区间 DP" },
        { t: "p", h: "当问题可以表示为“在一个区间 [l, r] 上操作”时，用 dp[l][r] 表示区间答案，转移通常枚举分割点 k。经典例题：合并石子、回文子串、删除回文串最少次数。" },
        { t: "code", title: "回文子串计数（区间判断）", code: String.raw`char s[1005];
int f[1005][1005], ans = 0;
int n = strlen(s);
for (int len = 1; len <= n; len++)
    for (int l = 0; l + len - 1 < n; l++) {
        int r = l + len - 1;
        if (s[l] == s[r] && (len <= 2 || f[l+1][r-1])) {
            f[l][r] = 1;
            ans++;
        }
    }
// f[l][r] 表示 s[l..r] 是否为回文`, out: "" },
        { t: "p", h: "注意枚举顺序：先枚举区间长度 len，再枚举左端点 l，保证 f[l+1][r-1] 已经算过。" },
        { t: "h", h: "状态压缩 DP" },
        { t: "p", h: "当状态可以用一个二进制数表示（如“哪些点已经访问过”），把集合压缩成整数。n ≤ 20 左右常用，复杂度 O(n·2^n)。" },
        { t: "code", title: "子集枚举与位判断", code: String.raw`int cnt = 0;
for (int mask = 0; mask < (1 << n); mask++) {
    // mask 的第 i 位为 1 表示第 i 个元素被选中
    for (int i = 0; i < n; i++)
        if (mask & (1 << i)) cnt++;
}
// 旅行商问题：dp[mask][i] 表示访问集合 mask，当前在 i 的最小花费`,
            out: "" },
        { t: "warn", h: "状态压缩的空间通常为 O(2^n * n)，n=20 时约 2000 万，已经接近极限。考场上先估算内存（长 long long 约 160MB），必要时压缩维度或换思路。" }
      ],
      quiz: [
        { q: "区间 DP 为什么通常要先枚举区间长度再枚举左端点？", o: ["为了提高可读性", "保证子区间 [l+1, r-1] 已被计算", "节省内存", "C 语言语法要求"], a: 1, e: "转移依赖长度更短的区间，必须先算出短区间。" },
        { q: "状态压缩 DP 适用于什么情况？", o: ["状态可用二进制集合表示且状态数不大", "图很稠密", "边权为负", "只适合排序问题"], a: 0, e: "每位表示一个元素的选取状态，需控制 2^n 的规模。" }
      ]
    }
  ]
},

{
  id: "a8",
  title: "第 8 章 贪心、位运算与进阶路线",
  summary: "贪心选择与证明、位运算技巧、刷题路线图。",
  lessons: [
    {
      id: "a8-1", title: "贪心算法：区间调度与霍夫曼", time: 14,
      blocks: [
        { t: "p", h: "贪心在每一步选择当前看起来最好的方案，希望全局最优。难点不是写代码，而是<b>证明贪心策略正确</b>（常用交换论证：任何最优解都能交换成贪心解）。" },
        { t: "h", h: "区间调度（最多不重叠区间）" },
        { t: "p", h: "给 n 个区间 [l, r]，求最多选多少个互不重叠。策略：按右端点从小到大排序，能选就选。" },
        { t: "code", title: "区间调度", code: String.raw`struct Seg { int l, r; };
int cmp(const void *a, const void *b) {
    return ((struct Seg *)a)->r - ((struct Seg *)b)->r;
}
int schedule(struct Seg s[], int n) {
    qsort(s, n, sizeof(struct Seg), cmp);
    int cnt = 0, last = -1;
    for (int i = 0; i < n; i++) {
        if (s[i].l >= last) { cnt++; last = s[i].r; }
    }
    return cnt;
}`, out: "" },
        { t: "p", h: "为什么按右端点贪心正确？选最早结束的区间，给后面留下最多空间。如果最优解选的第一个区间结束得更晚，可以把它换成最早结束的区间而不减少数量。" },
        { t: "h", h: "霍夫曼编码" },
        { t: "p", h: "每次合并当前频率最小的两个节点，用优先队列（小根堆）实现，总合并代价最小。这也是文件压缩的基础。" },
        { t: "tip", h: "贪心的常见反例：0/1 背包按价值/重量比贪心并不正确（需要 DP）；而分数背包可以用贪心。做题时先找反例，再下结论。" }
      ],
      quiz: [
        { q: "区间调度问题中，按什么排序能得到最多不重叠区间？", o: ["左端点从小到大", "右端点从小到大", "区间长度从小到大", "左端点从大到小"], a: 1, e: "每次选最早结束的区间，为后续留出最大空间。" },
        { q: "关于贪心算法，下列说法正确的是？", o: ["贪心一定能得到最优解", "需要证明贪心策略的正确性", "贪心一定比 DP 快", "贪心不能用于排序"], a: 1, e: "贪心需要证明（如交换论证），否则可能得到次优解。" }
      ]
    },
    {
      id: "a8-2", title: "位运算技巧与常用套路", time: 12,
      blocks: [
        { t: "p", h: "位运算在竞赛中又快又优雅，尤其适合状态压缩、子集枚举和判断奇偶。" },
        { t: "table", head: ["操作", "写法", "作用"], rows: [
          ["取第 i 位", "(x >> i) & 1", "0 或 1"],
          ["置位", "x |= (1 << i)", "把第 i 位设为 1"],
          ["清位", "x &= ~(1 << i)", "把第 i 位设为 0"],
          ["反转第 i 位", "x ^= (1 << i)", "0/1 互换"],
          ["lowbit", "x & -x", "取最低位的 1 对应的值"],
          ["清除最低位 1", "x &= (x - 1)", "常用于计数"],
          ["交换两数", "a ^= b; b ^= a; a ^= b;", "不用临时变量"]
        ] },
        { t: "code", title: "常用技巧", code: String.raw`// 1. 统计二进制中 1 的个数
int cnt = 0;
for (int x = 13; x; x &= x - 1) cnt++;   // 3

// 2. 只出现一次的数字（其他都出现两次）
int single = 0;
for (int i = 0; i < n; i++) single ^= a[i];

// 3. 枚举子集（mask 的所有非空子集）
for (int sub = mask; sub; sub = (sub - 1) & mask) { /* ... */ }

// 4. 判断第 i 位
if (mask & (1 << i)) { /* 选中 */ }`, out: "" },
        { t: "tip", h: "注意 <code>1 &lt;&lt; i</code> 当 i ≥ 31 时对 int 是未定义/溢出，大数用 <code>1LL &lt;&lt; i</code>。取模和位运算混用时注意数据范围。" }
      ],
      quiz: [
        { q: "表达式 x & -x 的作用是？", o: ["取最高位 1", "取最低位 1 对应的值", "将 x 取反", "把 x 清零"], a: 1, e: "例如 x=12(1100)，x & -x = 4(0100)。" },
        { q: "判断整数 x 的第 3 位（从 0 开始）是否为 1，写法是？", o: ["x & (1 << 3)", "x | (1 << 3)", "x ^ 3", "x >> 3"], a: 0, e: "用 1<<3 生成掩码，与 x 按位与后非零表示该位为 1。" }
      ]
    },
    {
      id: "a8-3", title: "刷题路线与竞赛入门", time: 12,
      blocks: [
        { t: "p", h: "学完语法和基础算法后，最重要的是<b>系统刷题</b>。推荐路线：" },
        { t: "table", head: ["阶段", "内容", "目标"], rows: [
          ["基础", "语法、数组、函数、字符串、指针", "能独立写出 50~100 行程序"],
          ["入门算法", "排序、二分、递归、简单贪心、前缀和", "理解复杂度，能处理 10^4~10^5 数据"],
          ["数据结构", "链表、栈、队列、堆、哈希、树、图", "会用模板解决经典问题"],
          ["进阶", "DP、搜索剪枝、图论最短路、树状数组", "掌握常见题型套路"],
          ["竞赛", "区域赛/蓝桥杯/ACM 训练", "限时拿分，团队合作"]
        ] },
        { t: "list", items: [
          "刷题平台：洛谷、LeetCode、Codeforces、AtCoder、牛客",
          "推荐题单：洛谷入门 100 题 → 提高篇 → 专题突破（图论/DP/搜索）",
          "每道题先自己想 15-30 分钟，没思路再看题解，然后独立重写一遍",
          "整理错题本：记录错误类型（边界/溢出/初始化/思路），定期回顾",
          "比赛后复盘：比单纯刷题进步更快"
        ] },
        { t: "code", title: "竞赛常用 C 模板骨架", code: String.raw`#include <stdio.h>
#include <string.h>
#include <stdlib.h>

#define MAXN 100005
typedef long long ll;

int main(void) {
    // 1. 读入（大量输入可用 scanf，够快）
    // 2. 处理：先想清楚算法与复杂度
    // 3. 输出
    return 0;
}`, out: "" },
        { t: "tip", h: "常见失误清单：数组开小、<code>long long</code> 没用导致溢出、清空多组数据、边界 n=0/1、递归栈溢出、忘记取模。写完先造小数据对拍或手算。"
        },
        { t: "p", h: "最后：算法不是背模板，而是理解“为什么这样做”。每学一个算法，问自己三个问题：它解决什么问题？复杂度多少？边界和反例是什么？练到能把思路讲给别人听，才算真正掌握。" }
      ],
      quiz: [
        { q: "遇到 n ≤ 10^5 的问题，通常希望算法复杂度不超过？", o: ["O(n²)", "O(n log n)", "O(2^n)", "O(n³)"], a: 1, e: "n=10^5 时 O(n²) 约 10^10 会超时，O(n log n) 可行。" },
        { q: "竞赛中数据范围很大（如 10^12）时，通常需要？", o: ["用 int 即可", "用 long long 并注意溢出", "用 char", "完全不用考虑"], a: 1, e: "long long 最高约 9×10^18，int 只有约 2×10^9。" }
      ]
    }
  ]
}
);


/* ===== assets/js/data/practice.js ===== */
/* 编程练习题库 */
window.CALGO = window.CALGO || {};
CALGO.problems = [
  {
    id: "p1", title: "A + B 问题", difficulty: "入门", tags: ["输入输出"],
    desc: "输入两个整数 a 和 b，输出它们的和。这是熟悉输入输出格式的第一步。",
    input: "一行两个整数 a、b（|a|,|b| ≤ 10^9）。",
    output: "输出一个整数，表示 a + b。",
    samples: [{ in: "3 5", out: "8" }, { in: "-2 10", out: "8" }],
    hints: ["用 scanf(\"%d %d\", &a, &b) 读入", "注意 a+b 可能接近 2×10^9，用 long long 更稳妥"],
    solution: String.raw`#include <stdio.h>

int main(void) {
    long long a, b;
    scanf("%lld %lld", &a, &b);
    printf("%lld\n", a + b);
    return 0;
}`
  },
  {
    id: "p2", title: "判断奇偶", difficulty: "入门", tags: ["分支", "位运算"],
    desc: "输入一个整数 n，判断它是奇数还是偶数。",
    input: "一个整数 n。",
    output: "输出 odd 或 even。",
    samples: [{ in: "7", out: "odd" }, { in: "10", out: "even" }],
    hints: ["n % 2 == 0 表示偶数", "位运算 (n & 1) 也可以，注意负数时 % 可能为负，位运算更稳"],
    solution: String.raw`#include <stdio.h>

int main(void) {
    long long n;
    scanf("%lld", &n);
    printf("%s\n", (n & 1) ? "odd" : "even");
    return 0;
}`
  },
  {
    id: "p3", title: "九九乘法表", difficulty: "入门", tags: ["循环", "输出格式"],
    desc: "输出标准的下三角九九乘法表：第 i 行输出 j*i 的结果（j 从 1 到 i），每个式子占 8 个字符宽。",
    input: "无输入。",
    output: "9 行乘法表。",
    samples: [{ in: "", out: "1*1=1   \n1*2=2   2*2=4   \n..." }],
    hints: ["外层 i 从 1 到 9，内层 j 从 1 到 i", "用 %-8s 或 %d*%d=%-3d 控制对齐"],
    solution: String.raw`#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 9; i++) {
        for (int j = 1; j <= i; j++)
            printf("%d*%d=%-3d", j, i, i * j);
        printf("\n");
    }
    return 0;
}`
  },
  {
    id: "p4", title: "数组最大值与位置", difficulty: "简单", tags: ["数组", "遍历"],
    desc: "输入 n 个整数，输出其中的最大值以及它第一次出现的位置（下标从 0 开始）。",
    input: "第一行整数 n（1 ≤ n ≤ 1000），第二行 n 个整数。",
    output: "两个整数：最大值和首次出现的下标。",
    samples: [{ in: "5\n3 9 2 9 7", out: "9 1" }],
    hints: ["先假设 a[0] 最大，记录 pos=0", "只有当 a[i] > mx 时更新，这样保留第一次出现的位置"],
    solution: String.raw`#include <stdio.h>

int main(void) {
    int n, a[1005];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int mx = a[0], pos = 0;
    for (int i = 1; i < n; i++) {
        if (a[i] > mx) { mx = a[i]; pos = i; }
    }
    printf("%d %d\n", mx, pos);
    return 0;
}`
  },
  {
    id: "p5", title: "反转字符串", difficulty: "简单", tags: ["字符串", "双指针"],
    desc: "输入一个不含空格的字符串（长度 1~100），输出反转后的字符串。",
    input: "一个字符串。",
    output: "反转后的字符串。",
    samples: [{ in: "abcdef", out: "fedcba" }],
    hints: ["用 l、r 两个下标向中间交换", "也可以从末尾遍历逐个输出"],
    solution: String.raw`#include <stdio.h>
#include <string.h>

int main(void) {
    char s[105];
    scanf("%104s", s);
    int l = 0, r = strlen(s) - 1;
    while (l < r) {
        char t = s[l]; s[l] = s[r]; s[r] = t;
        l++; r--;
    }
    printf("%s\n", s);
    return 0;
}`
  },
  {
    id: "p6", title: "二分查找", difficulty: "简单", tags: ["二分", "数组"],
    desc: "给定一个按升序排列的数组和目标值 target，输出 target 第一次出现的下标；找不到输出 -1。",
    input: "第一行 n 和 target；第二行 n 个升序整数（n ≤ 10^5）。",
    output: "target 第一次出现的下标或 -1。",
    samples: [{ in: "6 7\n1 3 5 7 7 9", out: "3" }],
    hints: ["使用 lower_bound 思路", "找到第一个 >= target 的位置，再判断是否等于 target"],
    solution: String.raw`#include <stdio.h>

int main(void) {
    int n, target, a[100005];
    scanf("%d %d", &n, &target);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int l = 0, r = n;
    while (l < r) {
        int mid = l + (r - l) / 2;
        if (a[mid] >= target) r = mid;
        else l = mid + 1;
    }
    printf("%d\n", (l < n && a[l] == target) ? l : -1);
    return 0;
}`
  },
  {
    id: "p7", title: "冒泡排序", difficulty: "简单", tags: ["排序", "数组"],
    desc: "输入 n 个整数，用冒泡排序将它们按从小到大输出。",
    input: "第一行 n（1 ≤ n ≤ 1000），第二行 n 个整数。",
    output: "排序后的 n 个整数，空格分隔。",
    samples: [{ in: "5\n3 1 4 1 5", out: "1 1 3 4 5" }],
    hints: ["外层循环 n-1 轮，内层比较相邻元素", "加 swapped 标记可以在已有序时提前结束"],
    solution: String.raw`#include <stdio.h>

int main(void) {
    int n, a[1005];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < n - 1 - i; j++)
            if (a[j] > a[j + 1]) {
                int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
            }
    for (int i = 0; i < n; i++)
        printf("%d%c", a[i], i == n - 1 ? '\n' : ' ');
    return 0;
}`
  },
  {
    id: "p8", title: "斐波那契数列", difficulty: "简单", tags: ["递推", "循环"],
    desc: "斐波那契数列 f(1)=1, f(2)=1, f(n)=f(n-1)+f(n-2)。输入 n（1 ≤ n ≤ 90），输出第 n 项。",
    input: "一个整数 n。",
    output: "第 n 项的值。",
    samples: [{ in: "10", out: "55" }],
    hints: ["用循环递推，不要写朴素递归", "结果可能超过 int，用 long long"],
    solution: String.raw`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    long long a = 1, b = 1, c = 1;
    for (int i = 3; i <= n; i++) {
        c = a + b;
        a = b;
        b = c;
    }
    printf("%lld\n", n <= 2 ? 1LL : c);
    return 0;
}`
  },
  {
    id: "p9", title: "有效的括号", difficulty: "中等", tags: ["栈", "字符串"],
    desc: "给定只包含 '(', ')', '[', ']', '{', '}' 的字符串，判断括号是否匹配。匹配输出 YES，否则 NO。",
    input: "一行括号字符串（长度不超过 1000）。",
    output: "YES 或 NO。",
    samples: [{ in: "([]{})", out: "YES" }, { in: "([)]", out: "NO" }],
    hints: ["左括号入栈，右括号看栈顶是否配对", "最后栈必须为空才算匹配"],
    solution: String.raw`#include <stdio.h>
#include <string.h>

int main(void) {
    char s[1005], st[1005];
    scanf("%1004s", s);
    int top = 0, ok = 1;
    for (int i = 0; s[i]; i++) {
        if (s[i] == '(' || s[i] == '[' || s[i] == '{') st[top++] = s[i];
        else {
            if (top == 0) { ok = 0; break; }
            char c = st[--top];
            if ((s[i] == ')' && c != '(') || (s[i] == ']' && c != '[') || (s[i] == '}' && c != '{')) {
                ok = 0; break;
            }
        }
    }
    if (top != 0) ok = 0;
    printf("%s\n", ok ? "YES" : "NO");
    return 0;
}`
  },
  {
    id: "p10", title: "反转单链表", difficulty: "中等", tags: ["链表", "指针"],
    desc: "输入 n 个整数，用头插法建立单链表，然后将其反转（原地修改指针），最后输出反转后的链表。",
    input: "第一行 n；第二行 n 个整数。",
    output: "反转后的 n 个整数。",
    samples: [{ in: "4\n1 2 3 4", out: "4 3 2 1" }],
    hints: ["反转用三个指针 prev、cur、next 迭代", "prev 初始为 NULL，cur 初始为 head"],
    solution: String.raw`#include <stdio.h>
#include <stdlib.h>

struct Node { int val; struct Node *next; };

int main(void) {
    int n, x;
    scanf("%d", &n);
    struct Node *head = NULL;
    for (int i = 0; i < n; i++) {
        scanf("%d", &x);
        struct Node *p = (struct Node *)malloc(sizeof(struct Node));
        p->val = x; p->next = NULL;
        if (!head) head = p;
        else { struct Node *t = head; while (t->next) t = t->next; t->next = p; }
    }
    struct Node *prev = NULL, *cur = head;
    while (cur) {
        struct Node *nxt = cur->next;
        cur->next = prev;
        prev = cur;
        cur = nxt;
    }
    for (struct Node *p = prev; p; p = p->next)
        printf("%d%c", p->val, p->next ? ' ' : '\n');
    while (prev) { struct Node *t = prev->next; free(prev); prev = t; }
    return 0;
}`
  },
  {
    id: "p11", title: "0/1 背包", difficulty: "中等", tags: ["动态规划"],
    desc: "有 n 件物品和一个容量为 W 的背包。第 i 件物品重量 w[i]、价值 v[i]，每件最多选一次。求装入背包的最大价值。",
    input: "第一行 n、W；接下来 n 行每行 w[i] v[i]。",
    output: "最大总价值。",
    samples: [{ in: "4 8\n2 3\n3 4\n4 5\n5 8", out: "9" }],
    hints: ["dp[j] 表示容量 j 下的最大价值", "内层 j 必须从 W 倒序到 w[i]"],
    solution: String.raw`#include <stdio.h>

long long dp[100005];
int main(void) {
    int n, W;
    scanf("%d %d", &n, &W);
    for (int i = 0; i < n; i++) {
        int w; long long v;
        scanf("%d %lld", &w, &v);
        for (int j = W; j >= w; j--)
            if (dp[j - w] + v > dp[j]) dp[j] = dp[j - w] + v;
    }
    printf("%lld\n", dp[W]);
    return 0;
}`
  },
  {
    id: "p12", title: "最长公共子序列", difficulty: "中等", tags: ["动态规划", "字符串"],
    desc: "给定两个仅含小写字母的字符串 s、t（长度 ≤ 1000），求它们的最长公共子序列长度。",
    input: "两行，分别是一个字符串。",
    output: "最长公共子序列的长度。",
    samples: [{ in: "abcbdab\nbdcaba", out: "4" }],
    hints: ["dp[i][j] 表示 s 前 i 个与 t 前 j 个的 LCS", "字符相同则 dp[i-1][j-1]+1，否则取上/左的较大值"],
    solution: String.raw`#include <stdio.h>
#include <string.h>

static int dp[1005][1005];
char s[1005], t[1005];

int main(void) {
    scanf("%1004s%1004s", s, t);
    int n = strlen(s), m = strlen(t);
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= m; j++) {
            if (s[i-1] == t[j-1]) dp[i][j] = dp[i-1][j-1] + 1;
            else dp[i][j] = dp[i-1][j] > dp[i][j-1] ? dp[i-1][j] : dp[i][j-1];
        }
    printf("%d\n", dp[n][m]);
    return 0;
}`
  },
  {
    id: "p13", title: "最大子数组和", difficulty: "简单", tags: ["动态规划", "贪心"],
    desc: "给定 n 个整数（可能为负），求一个连续子数组，使其元素和最大，输出这个最大值。",
    input: "第一行 n；第二行 n 个整数。",
    output: "最大连续子数组和。",
    samples: [{ in: "9\n-2 1 -3 4 -1 2 1 -5 4", out: "6" }],
    hints: ["Kadane 算法：cur = max(a[i], cur + a[i])", "答案取所有 cur 的最大值"],
    solution: String.raw`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    long long cur = 0, ans = -1LL << 60;
    for (int i = 0; i < n; i++) {
        long long x;
        scanf("%lld", &x);
        cur = cur + x > x ? cur + x : x;
        if (cur > ans) ans = cur;
    }
    printf("%lld\n", ans);
    return 0;
}`
  },
  {
    id: "p14", title: "合并两个有序数组", difficulty: "简单", tags: ["双指针", "数组"],
    desc: "输入两个非递减数组 A（长度 n）和 B（长度 m），输出合并后的非递减数组。",
    input: "第一行 n m；第二行 n 个整数；第三行 m 个整数。",
    output: "合并后共 n+m 个整数。",
    samples: [{ in: "3 2\n1 4 7\n2 5", out: "1 2 4 5 7" }],
    hints: ["用 i、j 两个指针比较，谁小先取谁", "一个数组取完后把另一个剩下的直接接上"],
    solution: String.raw`#include <stdio.h>

int main(void) {
    int n, m, a[10005], b[10005];
    scanf("%d %d", &n, &m);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < m; i++) scanf("%d", &b[i]);
    int i = 0, j = 0, first = 1;
    while (i < n || j < m) {
        int x;
        if (j >= m || (i < n && a[i] <= b[j])) x = a[i++];
        else x = b[j++];
        printf("%s%d", first ? "" : " ", x);
        first = 0;
    }
    printf("\n");
    return 0;
}`
  },
  {
    id: "p15", title: "全排列", difficulty: "中等", tags: ["递归", "回溯"],
    desc: "输入整数 n（1 ≤ n ≤ 8），按字典序输出 1~n 的所有全排列，每行一个排列。",
    input: "一个整数 n。",
    output: "共 n! 行，每行 n 个数字。",
    samples: [{ in: "3", out: "1 2 3\n1 3 2\n2 1 3\n2 3 1\n3 1 2\n3 2 1" }],
    hints: ["用 used 数组标记是否用过", "递归到 step==n 输出并返回，回溯时清除标记"],
    solution: String.raw`#include <stdio.h>

int used[10], path[10], n;
void dfs(int step) {
    if (step == n) {
        for (int i = 0; i < n; i++) printf("%d%c", path[i], i == n-1 ? '\n' : ' ');
        return;
    }
    for (int i = 1; i <= n; i++) {
        if (!used[i]) {
            used[i] = 1; path[step] = i;
            dfs(step + 1);
            used[i] = 0;
        }
    }
}
int main(void) {
    scanf("%d", &n);
    dfs(0);
    return 0;
}`
  },
  {
    id: "p16", title: "网格最短路", difficulty: "中等", tags: ["BFS", "图"],
    desc: "给定 n×m 的 0/1 网格，0 可走、1 是墙。从左上角 (0,0) 出发，每步可上下左右移动一格，求到右下角 (n-1,m-1) 的最少步数；不可达输出 -1。",
    input: "第一行 n m；接下来 n 行每行 m 个 0/1 字符。",
    output: "最少步数或 -1。",
    samples: [{ in: "3 3\n000\n010\n000", out: "4" }],
    hints: ["BFS 第一次到达终点就是最短步数", "用 dist 数组记录步数，初始化为 -1"],
    solution: String.raw`#include <stdio.h>
#include <string.h>

int n, m, grid[1005][1005], dist[1005][1005];
int qx[1000005], qy[1000005];
int dx[4] = {1, -1, 0, 0}, dy[4] = {0, 0, 1, -1};

int main(void) {
    scanf("%d %d", &n, &m);
    char s[1005];
    for (int i = 0; i < n; i++) {
        scanf("%1004s", s);
        for (int j = 0; j < m; j++) grid[i][j] = s[j] - '0';
    }
    if (grid[0][0] == 1) { printf("-1\n"); return 0; }
    memset(dist, -1, sizeof(dist));
    int h = 0, t = 0;
    qx[t] = 0; qy[t] = 0; t++;
    dist[0][0] = 0;
    while (h < t) {
        int x = qx[h], y = qy[h]; h++;
        if (x == n - 1 && y == m - 1) break;
        for (int d = 0; d < 4; d++) {
            int nx = x + dx[d], ny = y + dy[d];
            if (nx < 0 || ny < 0 || nx >= n || ny >= m) continue;
            if (grid[nx][ny] || dist[nx][ny] != -1) continue;
            dist[nx][ny] = dist[x][y] + 1;
            qx[t] = nx; qy[t] = ny; t++;
        }
    }
    printf("%d\n", dist[n-1][m-1]);
    return 0;
}`
  }
];


/* ===== assets/js/data/extras.js ===== */
/* 补充测验题 + AI 助教知识库 */
window.CALGO = window.CALGO || {};

CALGO.extraQuiz = [
  { q: "以下关于 C 语言的说法，正确的是？", o: ["C 是面向对象语言", "C 语言程序从 main 函数开始执行", "C 语言不需要编译", "C 语言自动检查数组越界"], a: 1, e: "C 是面向过程的编译型语言，程序从 main 开始，数组越界不会自动检查。" },
  { q: "int 与 double 运算时，int 会被转换成什么？", o: ["double", "char", "float", "保持不变"], a: 0, e: "运算时低精度类型会提升到高精度类型，int 转 double。" },
  { q: "关于 sizeof 的描述，正确的是？", o: ["运行时计算数组长度", "编译时计算类型大小（单位字节）", "返回字符串长度", "只适用于 int"], a: 1, e: "sizeof 在编译期确定类型所占字节数（变长数组除外）。" },
  { q: "以下哪种情况会导致栈溢出（stack overflow）？", o: ["把大数组定义为局部变量或递归过深", "使用 printf", "给 int 赋值 0", "使用 for 循环"], a: 0, e: "栈空间有限，大数组或深递归会耗尽栈。" },
  { q: "函数参数为 int a[] 时，函数内部 sizeof(a) 得到的是？", o: ["整个数组的字节数", "指针大小（如 8 字节）", "数组长度", "编译错误"], a: 1, e: "数组作为参数会退化为指针，所以需要额外传长度 n。" },
  { q: "下列关于字符串的说法，正确的是？", o: ["char s[5] = \"hello\" 合法", "字符串末尾有 '\\0'", "strlen 包含 '\\0'", "strcmp 返回 0 表示不同"], a: 1, e: "C 字符串以 '\\0' 结尾，strlen 不包含它；\"hello\" 需要 6 字节。" },
  { q: "计算 1+2+...+n 的循环，复杂度是？", o: ["O(1)", "O(log n)", "O(n)", "O(n²)"], a: 2, e: "循环执行 n 次；用公式 n(n+1)/2 则 O(1)。" },
  { q: "把数组 {5,3,8,1} 用冒泡排序升序，第一轮结束后数组是？", o: ["3 5 1 8", "3 1 5 8", "1 3 5 8", "5 3 8 1"], a: 0, e: "第一轮比较 5/3 交换、5/8 不换、8/1 交换，得到 3 5 1 8。" },
  { q: "快速排序平均时间复杂度是？", o: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"], a: 1, e: "每次划分均衡时 T(n)=2T(n/2)+O(n)=O(n log n)。" },
  { q: "关于稳定排序，下列说法正确的是？", o: ["快速排序是稳定的", "归并排序是稳定的", "堆排序是稳定的", "选择排序是稳定的"], a: 1, e: "归并排序在合并时相等元素保持原顺序，是稳定的。" },
  { q: "二分查找每次比较后，搜索范围大约？", o: ["减少 1 个", "减少一半", "不变", "随机变化"], a: 1, e: "排除一半区间，所以 O(log n)。" },
  { q: "链表相比数组的优势是？", o: ["随机访问快", "插入删除在已知位置时是 O(1)", "内存连续", "不需要指针"], a: 1, e: "链表通过指针连接，已知节点位置时插入删除只改指针。" },
  { q: "BFS 最适合解决哪类问题？", o: ["无权图最短路", "负权最短路", "求最大公约数", "字符串排序"], a: 0, e: "BFS 按层扩展，第一次到达终点的路径最短。" },
  { q: "在网格寻路中（每步代价 1），DFS 与 BFS 相比通常？", o: ["DFS 一定能找到最短路径", "BFS 一定能找到最短路径", "两者都不能", "DFS 更快且更短"], a: 1, e: "BFS 逐层搜索，保证步数最少；DFS 找到的不一定最短。" },
  { q: "0/1 背包问题的状态转移 dp[j] = max(dp[j], dp[j-w]+v) 中，为什么 j 要倒序？", o: ["防止数组越界", "保证每件物品只选一次", "提高运行速度", "C 语言规定"], a: 1, e: "正序会让 dp[j-w] 可能包含当前物品，导致重复选取。" },
  { q: "用动态规划求最长公共子序列，dp[i][j] 表示？", o: ["s 前 i 个字符的 LIS", "s 前 i 个与 t 前 j 个的 LCS 长度", "s[i] 与 t[j] 是否相等", "字符串长度"], a: 1, e: "这是标准的二维状态定义。" },
  { q: "表达式 1 << 10 的值是？", o: ["10", "100", "1024", "2048"], a: 2, e: "左移 10 位相当于乘以 2^10 = 1024。" },
  { q: "以下哪个头文件用于动态内存分配？", o: ["<stdio.h>", "<string.h>", "<stdlib.h>", "<math.h>"], a: 2, e: "malloc/free/calloc/realloc 声明在 stdlib.h。" },
  { q: "关于 scanf(\"%d\", &x) 中的 &，说法正确的是？", o: ["可以省略", "表示取 x 的地址", "表示按位与", "只有 int 需要，double 不需要"], a: 1, e: "scanf 需要写入变量的地址，&x 取地址。" },
  { q: "递归函数如果缺少终止条件，最可能发生？", o: ["编译错误", "无限递归导致栈溢出", "返回 0", "自动停止"], a: 1, e: "每次调用占用栈空间，最终栈溢出崩溃。" }
];

CALGO.tutorKB = [
  {
    keys: ["指针", "pointer", "野指针", "空指针", "解引用"],
    a: "**指针 = 保存地址的变量**\n\n```c\nint x = 42;\nint *p = &x;   // & 取地址\nprintf(\"%d\", *p); // * 解引用\n```\n\n**要点**\n- `p` 的类型决定解引用读几个字节、指针运算的步长\n- 未初始化的指针是**野指针**，使用会崩溃；先赋 `NULL` 或有效地址\n- 指向结构体用 `p->member`，普通结构体变量用 `s.member`\n- `int *p = &x;` 与 `int *p; p = &x;` 等价，注意 `int *p, q;` 里只有 p 是指针\n\n**指针与数组**\n`a[i]` 等价于 `*(a+i)`；数组名大部分时候退化为首元素地址，但 `sizeof(a)` 在同一个作用域里仍是整个数组大小。"
  },
  {
    keys: ["数组", "越界", "下标", "多维"],
    a: "**数组要点**\n\n- 下标从 **0** 开始，长度 n 的合法下标是 `0 ~ n-1`\n- 数组大小在编译时确定（C99 变长数组除外），初始化可用 `int a[5] = {1,2};`（其余补 0）\n- **C 不检查越界**！写到 `a[n]` 会破坏相邻内存，可能引发段错误或难以发现的 bug\n- 二维数组 `int m[3][4];` 用 `m[i][j]` 访问，内存中连续存放\n- 函数参数写 `int a[]` 等于 `int *a`，丢失长度信息，必须另传 n\n\n**大数组**：函数内 `int a[1000000]` 会栈溢出，放全局变量或 `malloc`。"
  },
  {
    keys: ["字符串", "char", "strlen", "strcpy", "fgets", "结束符"],
    a: "**C 字符串 = 以 `\\0` 结尾的字符数组**\n\n`\"hello\"` 占 6 字节：`h e l l o \\0`。\n\n**常用函数**（`#include <string.h>`）\n| 函数 | 作用 |\n| --- | --- |\n| `strlen(s)` | 长度，不含 `\\0` |\n| `strcpy(d, s)` | 复制，d 要足够大 |\n| `strcat(d, s)` | 拼接 |\n| `strcmp(a, b)` | 相等返回 0 |\n\n**读入**\n- `scanf(\"%s\", s)` 遇空格停止\n- 读一行（含空格）用 `fgets(s, sizeof(s), stdin)`，会保留换行，可按需去掉\n- **绝对不要用 `gets`**，已移除，且容易溢出\n\n**安全写法**：`scanf(\"%99s\", s)` 限制宽度，为 `\\0` 留位置。"
  },
  {
    keys: ["malloc", "free", "动态内存", "内存泄漏", "realloc", "堆"],
    a: "**动态内存（stdlib.h）**\n\n```c\nint *a = (int *)malloc(n * sizeof(int));\nif (a == NULL) { /* 失败处理 */ }\n// 使用...\nfree(a);\na = NULL;\n```\n\n| 函数 | 作用 |\n| --- | --- |\n| `malloc(n)` | 申请 n 字节，不初始化 |\n| `calloc(cnt, size)` | 申请并清零 |\n| `realloc(p, n)` | 调整大小，可能搬迁地址 |\n| `free(p)` | 释放 |\n\n**三个经典错误**\n1. 忘记 `free` → 内存泄漏\n2. `free` 后继续使用 → use-after-free\n3. 重复 `free` 或 `free` 非 malloc 的指针 → 崩溃\n\n调试工具：`-fsanitize=address`、Valgrind。"
  },
  {
    keys: ["递归", "栈溢出", "汉诺塔", "调用栈"],
    a: "**递归两要素**：终止条件 + 递归关系。\n\n```c\nlong long fact(int n) {\n    if (n <= 1) return 1;      // 终止\n    return n * fact(n - 1);   // 递归\n}\n```\n\n**调用栈**：每次调用压入一个栈帧，返回时弹出。递归层数太深（或函数里大数组）会栈溢出。\n\n**优化思路**\n- 循环改写（斐波那契）\n- 记忆化：用数组/哈希保存已算过的结果（动态规划雏形）\n- 尾递归优化需编译器支持，不要依赖\n\n**常见错误**：忘记 `return`、终止条件写错（如 `n == 1` 但 n 可能为 0）、把递归变量改坏。"
  },
  {
    keys: ["复杂度", "时间复杂度", "空间复杂度", "大O", "O("],
    a: "**大 O 表示增长趋势**，忽略常数和低阶项。\n\n| 复杂度 | 例子 | n=10^5 时大致 |\n| --- | --- | --- |\n| O(1) | 下标访问 | 极快 |\n| O(log n) | 二分查找 | 17 次 |\n| O(n) | 遍历 | 10^5 |\n| O(n log n) | 归并/快排 | 约 1.7×10^6 |\n| O(n²) | 双重循环 | 10^10（超时） |\n\n**经验**：1 秒约 10^7~10^8 次运算。\n- n ≤ 10^5 → 目标 O(n log n)\n- n ≤ 20 → 2^n 状态压缩可考虑\n- 递归复杂度写递推式，如 T(n)=2T(n/2)+O(n) → O(n log n)\n\n空间复杂度只算**额外**内存：开了长度 n 的数组是 O(n)，递归还要算栈深度。"
  },
  {
    keys: ["二分", "二分答案", "lower_bound", "边界"],
    a: "**二分查找**（有序数组）\n\n```c\nint l = 0, r = n - 1;\nwhile (l <= r) {\n    int mid = l + (r - l) / 2;\n    if (a[mid] == target) return mid;\n    else if (a[mid] < target) l = mid + 1;\n    else r = mid - 1;\n}\n```\n\n**lower_bound**（第一个 ≥ target）更通用：\n```c\nint l = 0, r = n;            // [l, r)\nwhile (l < r) {\n    int mid = l + (r - l) / 2;\n    if (a[mid] >= target) r = mid;\n    else l = mid + 1;\n}\nreturn l; // 可能是 n\n```\n\n**二分答案**：答案满足单调性时，写 `check(x)`，二分找最小/最大的可行 x。求最大值时 `mid` 向上取整，否则相邻时死循环。\n\n**避坑**：`mid=(l+r)/2` 当 l+r 很大可能溢出，用 `l+(r-l)/2`。"
  },
  {
    keys: ["排序", "冒泡", "选择排序", "插入排序", "归并", "快排", "堆排序", "稳定"],
    a: "**排序对比**\n\n| 算法 | 平均 | 最坏 | 空间 | 稳定 |\n| --- | --- | --- | --- | --- |\n| 冒泡 | O(n²) | O(n²) | O(1) | 是 |\n| 选择 | O(n²) | O(n²) | O(1) | 否 |\n| 插入 | O(n²) | O(n²) | O(1) | 是 |\n| 归并 | O(n log n) | O(n log n) | O(n) | 是 |\n| 快排 | O(n log n) | O(n²) | O(log n) | 否 |\n| 堆排 | O(n log n) | O(n log n) | O(1) | 否 |\n\n**要点**\n- 快排：选基准→划分→递归；数据有序且基准选端点会退化\n- 归并：递归排两半再合并，稳定但额外 O(n)\n- 实际编程中常用 `qsort`（stdlib.h），需要比较函数\n- **稳定性**：相等元素排序后相对顺序是否保持"
  },
  {
    keys: ["动态规划", "dp", "背包", "lis", "lcs", "状态转移"],
    a: "**动态规划四步**\n1. **状态**：dp[i] 表示什么？\n2. **转移**：dp[i] 由哪些更小的状态推出？\n3. **初始化**：边界值\n4. **遍历顺序**：保证用到的状态已经算好\n\n**典型例子**\n- 0/1 背包：`dp[j]=max(dp[j],dp[j-w]+v)`，j **倒序**\n- 完全背包：同样转移，j **正序**\n- LIS：`dp[i]=max(dp[j])+1`（a[j]<a[i]），O(n²)，可用 tail 数组优化到 O(n log n)\n- LCS：`dp[i][j]`，字符相同 `dp[i-1][j-1]+1`，否则 `max(上,左)`\n\n**常见问题**：状态定义不清、边界没初始化、二维数组太大栈溢出（用 static/全局）、遍历顺序错。\n\n**判断能否用 DP**：有重叠子问题 + 最优子结构。"
  },
  {
    keys: ["图", "bfs", "dfs", "最短路", "dijkstra", "拓扑", "floyd", "邻接表"],
    a: "**图的存储**\n- 邻接矩阵 `g[u][v]`：O(n²) 空间，适合稠密图、Floyd\n- 邻接表：数组模拟链表 `head/to/nxt`，空间 O(n+m)\n\n**遍历**\n- DFS：递归/栈，一条路走到底，适合连通块、拓扑、回溯\n- BFS：队列，按层搜索，**无权图最短路**\n\n**最短路算法选择**\n| 场景 | 算法 | 复杂度 |\n| --- | --- | --- |\n| 无权 | BFS | O(n+m) |\n| 非负权，单源 | Dijkstra（堆优化） | O((n+m)log n) |\n| 多源 | Floyd | O(n³) |\n| 负权 | Bellman-Ford/SPFA | 视情况 |\n\n**拓扑排序**：Kahn 算法（入度为 0 入队），若最终计数 < n 说明有环。"
  },
  {
    keys: ["链表", "节点", "单向链表", "反转链表"],
    a: "**单链表节点**\n```c\nstruct Node {\n    int val;\n    struct Node *next;\n};\n```\n\n**基本操作**\n- 建表：`malloc` 新节点，头插法或尾插法\n- 遍历：`for (p = head; p; p = p->next)`\n- 插入：找到前驱，改 `next` 指针\n- 删除：`prev->next = cur->next; free(cur);`\n\n**反转（三指针）**\n```c\nNode *prev = NULL, *cur = head;\nwhile (cur) {\n    Node *nxt = cur->next;\n    cur->next = prev;\n    prev = cur;\n    cur = nxt;\n}\n// prev 就是新头\n```\n\n**注意**：修改指针前先保存 `next`；删除时释放内存；用哨兵节点可以简化头部的插入删除。"
  },
  {
    keys: ["scanf", "输入", "getchar", "换行", "缓冲区", "printf"],
    a: "**输入输出常见问题**\n\n- `scanf` 读数字时自动跳过空白；读 `%c` 会把上一步留下的换行符读进去\n- 解决：`getchar()` 吃掉换行，或 `scanf(\" %c\", &c)` 前面加一个空格\n- 格式符：`%d` int、`%lld` long long、`%f` float、`%lf` double、`%c` char、`%s` 字符串\n- 读 double 用 `%lf`（printf 里也能用 `%f`）\n- 读字符串不要用 `gets`，用 `fgets(buf, sizeof(buf), stdin)` 或限制宽度的 `scanf(\"%99s\", s)`\n- `printf` 不会自动换行，加 `\\n`；`%5d` 宽度对齐，`%-5d` 左对齐，`%.2f` 两位小数\n\n**scanf 的返回值**是成功读入的项数，可用来判断是否读到数据。"
  },
  {
    keys: ["学习", "路线", "怎么学", "刷题", "顺序", "计划"],
    a: "**推荐学习路线**\n\n1. **C 语言基础**：变量/分支/循环 → 函数/数组/字符串 → 指针 → 结构体 → 动态内存/文件（本站第 1~9 章）\n2. **基础算法**：复杂度 → 排序/二分 → 递归/分治 → 栈/队列/哈希 → 前缀和/双指针\n3. **数据结构**：链表、栈、队列、堆、树、图\n4. **进阶算法**：动态规划 → 搜索剪枝 → 图论最短路/拓扑 → 树状数组/线段树\n\n**刷题节奏**\n- 每学完一章，做 5~10 道对应题\n- 一道题独立想 20 分钟再看题解，看完**关掉题解重写一遍**\n- 维护错题本：记录错误类型（边界、溢出、初始化、思路）\n\n**计划建议**：每天 30~60 分钟，一节课 + 一道练习；周末复盘本周错题。坚持 8~12 周，能系统覆盖四级编程/蓝桥杯入门。"
  }
];


/* ===== assets/js/core.js ===== */
/* ============================================================
   C/Algo Lab · 核心框架
   状态 / 路由 / 课程进度 / 代码高亮 / 编译接口 / AI 接口
   ============================================================ */
window.App = (function () {
  "use strict";

  const KEY = "calgo.v1";

  function pad2(n) { return String(n).padStart(2, "0"); }
  function todayKey(d) {
    const t = d || new Date();
    return `${t.getFullYear()}-${pad2(t.getMonth() + 1)}-${pad2(t.getDate())}`;
  }
  function relTime(ts) {
    const diff = Date.now() - ts;
    const m = Math.floor(diff / 60000);
    if (m < 1) return "刚刚";
    if (m < 60) return m + " 分钟前";
    const h = Math.floor(m / 60);
    if (h < 24) return h + " 小时前";
    const d = Math.floor(h / 24);
    if (d < 30) return d + " 天前";
    return new Date(ts).toLocaleDateString("zh-CN");
  }

  const DEFAULTS = () => ({
    version: 1,
    profile: { name: "", dailyLessons: 1, dailyProblems: 1, dailyQuiz: 10 },
    xp: 0,
    streak: { days: 0, last: null, best: 0 },
    progress: { lessons: {}, quizRight: 0, quizTotal: 0 },
    daily: { date: "", lessons: 0, problems: 0, quiz: 0 },
    dailyLog: {},
    solved: {},
    mistakes: [],
    history: { quiz: [] },
    settings: {
      theme: "dark",
      judge: { base: "https://judge0-ce.p.rapidapi.com", key: "", host: "judge0-ce.p.rapidapi.com", lang: 50 },
      api: { enabled: false, base: "https://api.openai.com/v1", key: "", model: "gpt-4o-mini" }
    }
  });

  function deepMerge(base, extra) {
    if (!extra || typeof extra !== "object") return base;
    const out = Array.isArray(base) ? base.slice() : { ...base };
    for (const k of Object.keys(extra)) {
      const v = extra[k];
      if (v && typeof v === "object" && !Array.isArray(v) && base && typeof base[k] === "object" && !Array.isArray(base[k])) {
        out[k] = deepMerge(base[k], v);
      } else if (v !== undefined) out[k] = v;
    }
    return out;
  }

  let state = DEFAULTS();

  function loadState() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) state = deepMerge(DEFAULTS(), JSON.parse(raw));
    } catch (e) { console.warn("[state] load failed", e); }
    const tk = todayKey();
    if (!state.daily || state.daily.date !== tk) {
      state.daily = { date: tk, lessons: 0, problems: 0, quiz: 0 };
    }
    return state;
  }

  let saveTimer = null;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      try { localStorage.setItem(KEY, JSON.stringify(state)); }
      catch (e) { console.warn("[state] save failed", e); }
    }, 100);
  }

  /* ---------------- 工具 ---------------- */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));

  /* ---------------- 课程数据访问 ---------------- */
  const TRACKS = {
    c: { key: "c", name: "C 语言", en: "C Programming", desc: "从第一个程序到指针、内存、链表与工程实践", icon: "book" },
    algo: { key: "algo", name: "算法", en: "Algorithms", desc: "复杂度、排序、二分、图论与动态规划", icon: "algo" }
  };
  function chapters(track) {
    return track === "algo" ? (window.CALGO.aChapters || []) : (window.CALGO.cChapters || []);
  }
  function allLessons(track) {
    const out = [];
    chapters(track).forEach(ch => ch.lessons.forEach(l => out.push({ ...l, chapterId: ch.id, chapterTitle: ch.title, track })));
    return out;
  }
  function findLesson(id) {
    for (const track of ["c", "algo"]) {
      chapters(track).forEach(ch => ch.lessons.forEach(l => {
        if (l.id === id) {
          const hit = { ...l, chapterId: ch.id, chapterTitle: ch.title, track };
          return hit;
        }
      }));
    }
    for (const track of ["c", "algo"]) {
      for (const ch of chapters(track)) {
        const l = ch.lessons.find(x => x.id === id);
        if (l) return { ...l, chapterId: ch.id, chapterTitle: ch.title, track };
      }
    }
    return null;
  }
  function courseStats(track) {
    const ls = allLessons(track);
    const done = ls.filter(l => state.progress.lessons[l.id]).length;
    return { total: ls.length, done, pct: ls.length ? Math.round(done / ls.length * 100) : 0 };
  }
  function nextLesson(track) {
    const ls = allLessons(track);
    return ls.find(l => !state.progress.lessons[l.id]) || null;
  }
  function markLessonDone(id, minutes) {
    if (state.progress.lessons[id]) return;
    state.progress.lessons[id] = { at: Date.now() };
    bumpDaily("lessons", 1);
    if (minutes) bumpDaily("minutes", minutes);
    addXP(10);
    save();
  }
  function isLessonDone(id) { return !!state.progress.lessons[id]; }

  /* ---------------- 奖励 / 打卡 ---------------- */
  function levelOf(xp) {
    const level = Math.floor(Math.sqrt(xp / 80)) + 1;
    const cur = 80 * Math.pow(level - 1, 2);
    const next = 80 * Math.pow(level, 2);
    return { level, cur, next, pct: clamp(((xp - cur) / Math.max(1, next - cur)) * 100, 0, 100) };
  }
  function addXP(n) {
    state.xp += n;
    save();
    updateTopbar();
  }
  function touchStreak() {
    const tk = todayKey();
    if (state.streak.last === tk) return;
    const y = new Date(); y.setDate(y.getDate() - 1);
    state.streak.days = state.streak.last === todayKey(y) ? state.streak.days + 1 : 1;
    state.streak.last = tk;
    state.streak.best = Math.max(state.streak.best || 0, state.streak.days);
    save();
  }
  function bumpDaily(type, n) {
    const tk = todayKey();
    if (state.daily.date !== tk) state.daily = { date: tk, lessons: 0, problems: 0, quiz: 0 };
    if (type in state.daily) state.daily[type] += (n || 1);
    state.dailyLog[tk] = state.dailyLog[tk] || { lessons: 0, problems: 0, quiz: 0, minutes: 0 };
    if (type in state.dailyLog[tk]) state.dailyLog[tk][type] += (n || 1);
    touchStreak();
    save();
    updateTopbar();
  }
  function dailyTasks() {
    const g = state.profile;
    return [
      { id: "lessons", label: "完成课程", target: Math.max(1, g.dailyLessons || 1), done: state.daily.lessons || 0, unit: "节", route: "#/c" },
      { id: "problems", label: "编程练习", target: Math.max(1, g.dailyProblems || 1), done: state.daily.problems || 0, unit: "题", route: "#/practice" },
      { id: "quiz", label: "答题测验", target: Math.max(1, g.dailyQuiz || 10), done: state.daily.quiz || 0, unit: "题", route: "#/quiz" }
    ];
  }

  /* ---------------- 错题 ---------------- */
  function addMistake(m) {
    if (!m || !m.q) return;
    const exists = state.mistakes.find(x => x.q === m.q);
    if (exists) {
      exists.count = (exists.count || 1) + 1;
      exists.at = Date.now();
      exists.your = m.your;
    } else {
      state.mistakes.unshift({ ...m, count: 1, at: Date.now() });
      state.mistakes = state.mistakes.slice(0, 300);
    }
    save();
    updateNavBadges();
  }

  /* ---------------- 代码高亮（C） ---------------- */
  const C_KW = new Set(("auto break case char const continue default do double else enum extern float for goto if inline int long register restrict return short signed sizeof static struct switch typedef union unsigned void volatile while bool true false NULL").split(" "));
  function highlightC(src) {
    src = String(src || "");
    let out = "", i = 0;
    const esc = escapeHtml;
    while (i < src.length) {
      const c = src[i], n = src[i + 1];
      if (c === "/" && n === "/") {
        let j = src.indexOf("\n", i); if (j < 0) j = src.length;
        out += `<span class="tk-com">${esc(src.slice(i, j))}</span>`; i = j; continue;
      }
      if (c === "/" && n === "*") {
        let j = src.indexOf("*/", i + 2); j = j < 0 ? src.length : j + 2;
        out += `<span class="tk-com">${esc(src.slice(i, j))}</span>`; i = j; continue;
      }
      if (c === '"' || c === "'") {
        let j = i + 1;
        while (j < src.length) {
          if (src[j] === "\\") { j += 2; continue; }
          if (src[j] === c) { j++; break; }
          j++;
        }
        out += `<span class="tk-str">${esc(src.slice(i, j))}</span>`; i = j; continue;
      }
      if (c === "#" && (i === 0 || src[i - 1] === "\n")) {
        let j = src.indexOf("\n", i); if (j < 0) j = src.length;
        out += `<span class="tk-pre">${esc(src.slice(i, j))}</span>`; i = j; continue;
      }
      if (/[0-9]/.test(c)) {
        let j = i + 1;
        while (j < src.length && /[0-9a-fA-FxXuUlL.]/.test(src[j])) j++;
        out += `<span class="tk-num">${esc(src.slice(i, j))}</span>`; i = j; continue;
      }
      if (/[A-Za-z_]/.test(c)) {
        let j = i + 1;
        while (j < src.length && /[A-Za-z0-9_]/.test(src[j])) j++;
        const w = src.slice(i, j);
        out += C_KW.has(w) ? `<span class="tk-kw">${w}</span>` : esc(w);
        i = j; continue;
      }
      out += esc(c); i++;
    }
    return out;
  }

  /* ---------------- Markdown（助教回答） ---------------- */
  function md(src) {
    const esc = escapeHtml(src || "");
    const lines = esc.split("\n");
    const out = [];
    let i = 0, inUl = false, inOl = false, inCode = false, codeBuf = [];
    const closeList = () => { if (inUl) { out.push("</ul>"); inUl = false; } if (inOl) { out.push("</ol>"); inOl = false; } };
    const inline = s => s
      .replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    while (i < lines.length) {
      let line = lines[i];
      if (/^```/.test(line)) {
        if (!inCode) { closeList(); inCode = true; codeBuf = []; }
        else { inCode = false; out.push(`<pre class="md-code">${codeBuf.join("\n")}</pre>`); }
        i++; continue;
      }
      if (inCode) { codeBuf.push(line); i++; continue; }
      if (/^\s*\|.*\|\s*$/.test(line) && i + 1 < lines.length && /^\s*\|[\s:|-]+\|\s*$/.test(lines[i + 1])) {
        closeList();
        const header = line.trim().replace(/^\||\|$/g, "").split("|").map(s => s.trim());
        i += 2;
        const rows = [];
        while (i < lines.length && /^\s*\|.*\|\s*$/.test(lines[i])) {
          rows.push(lines[i].trim().replace(/^\||\|$/g, "").split("|").map(s => s.trim()));
          i++;
        }
        out.push(`<div class="md-table-wrap"><table class="md-table"><thead><tr>${header.map(c => `<th>${inline(c)}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);
        continue;
      }
      if (/^###\s+/.test(line)) { closeList(); out.push(`<h4>${inline(line.replace(/^###\s+/, ""))}</h4>`); i++; continue; }
      if (/^\s*[-*]\s+/.test(line)) {
        if (!inUl) { closeList(); out.push("<ul>"); inUl = true; }
        out.push(`<li>${inline(line.replace(/^\s*[-*]\s+/, ""))}</li>`); i++; continue;
      }
      if (/^\s*\d+\.\s+/.test(line)) {
        if (!inOl) { closeList(); out.push("<ol>"); inOl = true; }
        out.push(`<li>${inline(line.replace(/^\s*\d+\.\s+/, ""))}</li>`); i++; continue;
      }
      if (!line.trim()) { closeList(); i++; continue; }
      closeList();
      out.push(`<p>${inline(line)}</p>`);
      i++;
    }
    closeList();
    if (inCode) out.push(`<pre class="md-code">${codeBuf.join("\n")}</pre>`);
    return out.join("");
  }

  /* ---------------- AI / 编译 ---------------- */
  async function remoteChat(messages, opts) {
    const api = state.settings.api;
    if (!api.enabled || !api.key) throw new Error("offline");
    const res = await fetch(api.base.replace(/\/+$/, "") + "/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + api.key },
      body: JSON.stringify({
        model: api.model || "gpt-4o-mini",
        messages,
        temperature: (opts && opts.temperature) || 0.5,
        max_tokens: (opts && opts.maxTokens) || 800
      })
    });
    if (!res.ok) throw new Error("API 请求失败：" + res.status);
    const j = await res.json();
    return (j.choices && j.choices[0] && j.choices[0].message.content) || "";
  }

  function tutorReply(q) {
    const low = String(q || "").toLowerCase();
    let best = null, score = 0;
    for (const item of (window.CALGO.tutorKB || [])) {
      let s = 0;
      for (const k of item.keys) if (low.includes(k.toLowerCase())) s += k.length;
      if (s > score) { score = s; best = item; }
    }
    return best && score >= 2 ? best.a : null;
  }

  async function runC(source, stdin) {
    const j = state.settings.judge;
    if (!j.base) throw new Error("未配置在线编译服务");
    const url = j.base.replace(/\/+$/, "") + "/submissions?base64_encoded=false&wait=true";
    const headers = { "Content-Type": "application/json" };
    if (j.key) headers["X-RapidAPI-Key"] = j.key;
    if (j.host) headers["X-RapidAPI-Host"] = j.host;
    const res = await fetch(url, {
      method: "POST", headers,
      body: JSON.stringify({ language_id: Number(j.lang) || 50, source_code: source, stdin: stdin || "" })
    });
    if (!res.ok) throw new Error("编译服务返回 " + res.status);
    return res.json();
  }

  /* ---------------- 图标 ---------------- */
  const ICONS = {
    home: '<path d="M3 10.4 12 3l9 7.4"/><path d="M5.5 9.2V21h13V9.2"/><path d="M9.8 21v-6.2h4.4V21"/>',
    book: '<path d="M4 5.2A2.2 2.2 0 0 1 6.2 3H20v15.6H6.2A2.2 2.2 0 0 0 4 20.8V5.2Z"/><path d="M8 7.5h8M8 11h5"/>',
    algo: '<circle cx="6" cy="6" r="2.2"/><circle cx="18" cy="6" r="2.2"/><circle cx="12" cy="18" r="2.2"/><path d="M6 8.2 12 15.8M18 8.2 12 15.8"/>',
    visual: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    practice: '<path d="M8 6 3 12l5 6M16 6l5 6-5 6"/><path d="m13.5 4-3 16"/>',
    quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.2a2.6 2.6 0 1 1 3.8 2.2c-.9.6-1.3 1-1.3 2.1"/><path d="M12 17.2h.01"/>',
    mistakes: '<path d="M12 3 2.5 20h19L12 3Z"/><path d="M12 9v4.5M12 17h.01"/>',
    tutor: '<path d="M12 3a7.5 7.5 0 0 0-7.5 7.5c0 1.9.7 3.6 1.9 4.9L5 21l4.2-1.4c.9.3 1.8.4 2.8.4A7.5 7.5 0 0 0 19.5 10.5 7.5 7.5 0 0 0 12 3Z"/><path d="M9 10.5h.01M12 10.5h.01M15 10.5h.01"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H9a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V9a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1Z"/>',
    play: '<path d="M7 4.5v15l13-7.5-13-7.5Z"/>',
    pause: '<path d="M7 4.5h4v15H7zM13 4.5h4v15h-4z"/>',
    refresh: '<path d="M20 11a8 8 0 1 0-.6 4"/><path d="M20 5v6h-6"/>',
    check: '<path d="M4 12.5 9.5 18 20 6.5"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5.2l3.4 2"/>',
    spark: '<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M16.5 16.5 21 21"/>',
    flame: '<path d="M12 22c3.9 0 7-2.9 7-6.6 0-4.6-4.4-6.4-4.4-10.4 0-1.2.3-2 .3-2S9.5 5 9.5 9.4c0 1.5.6 2.4.6 2.4s-2-1.3-2-4.3C5.4 9.6 5 11.9 5 15.4 5 19.1 8.1 22 12 22Z"/>',
    star: '<path d="m12 3.5 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17.5l-5.4 2.9 1-6.1L3.2 10l6.1-.9L12 3.5Z"/>',
    terminal: '<path d="M4 17l6-5-6-5M12 19h8"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'
  };
  function icon(name, cls) {
    return `<svg class="${cls || ""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ""}</svg>`;
  }

  /* ---------------- Toast / Modal ---------------- */
  function toast(msg, type) {
    const root = document.getElementById("toasts");
    if (!root) return;
    const el = document.createElement("div");
    el.className = "toast " + (type || "");
    el.innerHTML = `<span class="t-ico">${type === "bad" ? "⚠️" : type === "ok" ? "✅" : "💡"}</span><span>${escapeHtml(msg)}</span>`;
    while (root.children.length >= 3) root.firstElementChild.remove();
    root.appendChild(el);
    setTimeout(() => { el.classList.add("out"); setTimeout(() => el.remove(), 260); }, 2600);
  }
  function modal(opts) {
    const root = document.getElementById("modal-root");
    const wrap = document.createElement("div");
    wrap.className = "modal-backdrop";
    wrap.innerHTML = `
      <div class="modal" role="dialog" aria-modal="true">
        ${opts.title ? `<h3>${escapeHtml(opts.title)}</h3>` : ""}
        ${opts.sub ? `<p class="modal-sub">${escapeHtml(opts.sub)}</p>` : ""}
        <div class="modal-body">${opts.body || ""}</div>
        <div class="modal-foot">
          ${(opts.actions || [{ label: "关闭" }]).map((a, i) =>
            `<button class="btn ${a.kind === "primary" ? "btn-primary" : "btn-ghost"}" data-act="${i}">${escapeHtml(a.label)}</button>`).join("")}
        </div>
      </div>`;
    root.appendChild(wrap);
    const close = () => { wrap.remove(); document.removeEventListener("keydown", onKey); };
    const onKey = e => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", onKey);
    wrap.addEventListener("click", e => { if (e.target === wrap) close(); });
    $$(".modal-foot .btn", wrap).forEach((btn, i) => {
      btn.addEventListener("click", () => {
        const action = (opts.actions || [])[i];
        if (action && action.onclick) {
          const keep = action.onclick(wrap, close);
          if (keep !== false) close();
        } else close();
      });
    });
    if (opts.onMount) opts.onMount(wrap, close);
    return { el: wrap, close };
  }
  function confirmDialog(title, sub, okLabel) {
    return new Promise(resolve => {
      modal({
        title, sub,
        actions: [
          { label: "取消", onclick: () => { resolve(false); } },
          { label: okLabel || "确定", kind: "primary", onclick: () => { resolve(true); } }
        ]
      });
    });
  }

  /* ---------------- 导航 ---------------- */
  const NAV = [
    { group: "学习", items: [
      { id: "home", label: "学习总览", icon: "home" },
      { id: "c", label: "C 语言", icon: "book" },
      { id: "algo", label: "算法", icon: "algo" },
      { id: "visualizer", label: "可视化", icon: "visual" }
    ] },
    { group: "练习", items: [
      { id: "practice", label: "编程练习", icon: "practice" },
      { id: "quiz", label: "知识测验", icon: "quiz" },
      { id: "mistakes", label: "错题本", icon: "mistakes" }
    ] },
    { group: "工具", items: [
      { id: "tutor", label: "AI 助教", icon: "tutor" },
      { id: "settings", label: "设置", icon: "settings" }
    ] }
  ];
  const TITLES = {
    home: ["学习总览", "Overview"],
    c: ["C 语言", "C Programming"],
    algo: ["算法", "Algorithms"],
    visualizer: ["算法可视化", "Visualizer"],
    practice: ["编程练习", "Practice"],
    quiz: ["知识测验", "Quiz"],
    mistakes: ["错题本", "Mistakes"],
    tutor: ["AI 助教", "AI Tutor"],
    settings: ["设置", "Settings"]
  };

  function buildSidebar() {
    const nav = $("#nav");
    if (!nav) return;
    nav.innerHTML = NAV.map(g => `
      <div class="nav-label">${g.group}</div>
      ${g.items.map(it => `
        <a class="nav-item" href="#/${it.id}" data-route="${it.id}">
          ${icon(it.icon)}<span>${it.label}</span>
          ${it.id === "mistakes" ? `<span class="nav-badge" style="display:none">0</span>` : ""}
        </a>`).join("")}`).join("");
  }
  function updateNavBadges() {
    const el = $('.nav-item[data-route="mistakes"] .nav-badge');
    if (el) { el.textContent = state.mistakes.length; el.style.display = state.mistakes.length ? "" : "none"; }
  }
  function updateTopbar() {
    const lv = levelOf(state.xp);
    const el = $("#xpbar");
    if (el) el.innerHTML = `<span class="xp-level">L${lv.level}</span><span class="xp-bar"><i style="width:${lv.pct}%"></i></span><span class="mono">${state.xp} XP</span>`;
    const sd = $("#streakDays"), sb = $("#streakBest");
    if (sd) sd.textContent = state.streak.days;
    if (sb) sb.textContent = state.streak.best || state.streak.days;
    const cr = $("#streakBest2");
    if (cr) cr.textContent = state.streak.best || state.streak.days;
  }

  /* ---------------- 路由 ---------------- */
  let disposers = [];
  function onLeave(fn) { disposers.push(fn); }
  function cleanup() {
    disposers.forEach(fn => { try { fn(); } catch (e) { console.warn(e); } });
    disposers = [];
  }
  function parseHash() {
    const raw = (location.hash || "#/home").replace(/^#\/?/, "");
    const parts = raw.split("/");
    return { route: parts[0] || "home", params: parts.slice(1) };
  }
  function go(path) {
    if (location.hash === "#/" + path) render();
    else location.hash = "#/" + path;
  }
  function render() {
    cleanup();
    const { route, params } = parseHash();
    const view = App.views[route] || App.views.home;
    const main = $("#view");
    const t = TITLES[route] || TITLES.home;
    document.title = `C/Algo Lab · ${t[0]}`;
    $$(".nav-item").forEach(n => n.classList.toggle("active", n.dataset.route === route));
    const crumb = $("#crumb");
    if (crumb) crumb.innerHTML = `<b>${t[0]}</b><span class="sep">/</span><span>${t[1]}</span>`;
    if (main) {
      main.innerHTML = "";
      try { view.render(main, params, route); }
      catch (err) {
        console.error(err);
        main.innerHTML = `<div class="card"><h3>页面渲染出错</h3><p class="muted">${escapeHtml(err.message)}</p></div>`;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    updateTopbar();
    updateNavBadges();
  }

  function applyTheme() {
    document.documentElement.dataset.theme = state.settings.theme || "dark";
    const btn = $("#themeBtn");
    if (btn) btn.textContent = state.settings.theme === "dark" ? "🌙" : "☀️";
  }
  function toggleTheme() {
    state.settings.theme = state.settings.theme === "dark" ? "light" : "dark";
    save(); applyTheme();
  }

  function init() {
    loadState();
    buildSidebar();
    applyTheme();
    updateTopbar();
    updateNavBadges();
    window.addEventListener("hashchange", render);
    const tb = $("#themeBtn");
    if (tb) tb.addEventListener("click", toggleTheme);
    render();
  }

  const App = {
    views: {},
    init, render, go, onLeave, cleanup,
    $, $$, icon, toast, modal, confirmDialog, escapeHtml, shuffle, clamp,
    todayKey, relTime, pad2,
    TRACKS, chapters, allLessons, findLesson, courseStats, nextLesson,
    markLessonDone, isLessonDone,
    levelOf, addXP, touchStreak, bumpDaily, dailyTasks,
    addMistake,
    highlightC, md, tunnel: null,
    tutorReply, remoteChat, runC,
    buildSidebar, updateNavBadges, updateTopbar, applyTheme, toggleTheme, save
  };
  Object.defineProperty(App, "state", { get: () => state, enumerable: true });
  return App;
})();


/* ===== assets/js/views/home.js ===== */
/* 学习总览 */
(function () {
  const App = window.App;
  const { $, $$, icon, escapeHtml: h } = App;

  App.views.home = {
    render(root) {
      const s = App.state;
      const hour = new Date().getHours();
      const greet = hour < 6 ? "夜深了" : hour < 11 ? "早上好" : hour < 14 ? "中午好" : hour < 18 ? "下午好" : "晚上好";
      const cStats = App.courseStats("c");
      const aStats = App.courseStats("algo");
      const solved = Object.keys(s.solved).filter(k => s.solved[k].done).length;
      const totalProb = (window.CALGO.problems || []).length;
      const quizRate = s.progress.quizTotal ? Math.round(s.progress.quizRight / s.progress.quizTotal * 100) : 0;
      const tasks = App.dailyTasks();
      const dailyDone = tasks.filter(t => t.done >= t.target).length;

      // 推荐继续
      let next = App.nextLesson("c");
      let nextTrack = "c";
      if (!next) { next = App.nextLesson("algo"); nextTrack = "algo"; }

      // 近 7 天
      const days = [];
      for (let i = 6; i >= 0; i--) {
        const d = new Date(); d.setDate(d.getDate() - i);
        const k = App.todayKey(d);
        const rec = s.dailyLog[k] || { lessons: 0, problems: 0, quiz: 0 };
        days.push({ label: "日一二三四五六"[d.getDay()], lessons: rec.lessons || 0, problems: rec.problems || 0, quiz: rec.quiz || 0 });
      }
      const maxScore = Math.max(4, ...days.map(d => d.lessons * 3 + d.problems * 2 + d.quiz * 0.2));

      const trackCard = (key, st, iconName, tagline) => {
        const meta = App.TRACKS[key];
        const nl = App.nextLesson(key);
        return `
        <div class="card track-card ${key}">
          <div class="track-top">
            <span class="track-ico">${icon(iconName)}</span>
            <div>
              <h3>${meta.name}</h3>
              <p class="muted small">${tagline}</p>
            </div>
            <span class="spacer"></span>
            <span class="chip">${st.done}/${st.total} 节</span>
          </div>
          <div class="bar"><i style="width:${st.pct}%"></i></div>
          <div class="track-foot">
            <span class="muted small">${st.pct}% 完成${nl ? ` · 下一节：${h(nl.title)}` : " · 全部完成 🎉"}</span>
            <a class="btn btn-ghost btn-sm" href="${nl ? `#/${key}/${nl.chapterId}/${nl.id}` : `#/${key}`}">${nl ? "继续学习" : "回顾课程"} ${icon("arrow")}</a>
          </div>
        </div>`;
      };

      root.innerHTML = `
      <section class="page home">
        <div class="hero card">
          <div class="hero-main">
            <p class="eyebrow">C / ALGORITHM LAB</p>
            <h1>${greet}${s.profile.name ? "，" + h(s.profile.name) : ""} 👋</h1>
            <p class="hero-sub">从 <b>C 语言基础</b> 到 <b>算法与数据结构</b>，按章节推进、配合可视化与练习，把知识真正用起来。</p>
            <div class="hero-actions">
              ${next
                ? `<a class="btn btn-primary btn-lg" href="#/${nextTrack}/${next.chapterId}/${next.id}">${icon("play")} 继续学习：${h(next.title)}</a>`
                : `<a class="btn btn-primary btn-lg" href="#/practice">${icon("practice")} 去刷题巩固</a>`}
              <a class="btn btn-ghost btn-lg" href="#/visualizer">${icon("visual")} 算法可视化</a>
            </div>
            <div class="hero-tags">
              <span class="chip">${icon("flame")} 连续 ${s.streak.days} 天</span>
              <span class="chip">Lv.${App.levelOf(s.xp).level} · ${s.xp} XP</span>
              <span class="chip">今日任务 ${dailyDone}/${tasks.length}</span>
            </div>
          </div>
          <div class="hero-side">
            <div class="progress-ring" style="--p:${Math.round((cStats.pct + aStats.pct) / 2)}">
              <div class="ring-inner"><b>${Math.round((cStats.pct + aStats.pct) / 2)}%</b><span>课程总进度</span></div>
            </div>
            <div class="ring-legend">
              <div><i class="dot dot-teal"></i>C 语言 ${cStats.pct}%</div>
              <div><i class="dot dot-amber"></i>算法 ${aStats.pct}%</div>
            </div>
          </div>
        </div>

        <div class="grid grid-4 stat-grid">
          <div class="card stat">
            <span class="stat-ico teal">${icon("book")}</span>
            <div class="stat-num">${cStats.done + aStats.done}<span class="stat-sub">/${cStats.total + aStats.total}</span></div>
            <div class="stat-lab">已完成课程</div>
            <div class="bar"><i style="width:${((cStats.done + aStats.done) / Math.max(1, cStats.total + aStats.total) * 100).toFixed(1)}%"></i></div>
          </div>
          <div class="card stat">
            <span class="stat-ico amber">${icon("practice")}</span>
            <div class="stat-num">${solved}<span class="stat-sub">/${totalProb}</span></div>
            <div class="stat-lab">已解决练习题</div>
            <div class="bar"><i style="width:${(solved / Math.max(1, totalProb) * 100).toFixed(1)}%"></i></div>
          </div>
          <div class="card stat">
            <span class="stat-ico blue">${icon("quiz")}</span>
            <div class="stat-num">${quizRate}<span class="stat-sub">%</span></div>
            <div class="stat-lab">测验正确率</div>
            <div class="bar bar-ok"><i style="width:${quizRate}%"></i></div>
          </div>
          <div class="card stat">
            <span class="stat-ico pink">${icon("flame")}</span>
            <div class="stat-num">${s.streak.days}<span class="stat-sub">天</span></div>
            <div class="stat-lab">连续学习</div>
            <div class="bar bar-warn"><i style="width:${Math.min(100, s.streak.days * 8)}%"></i></div>
          </div>
        </div>

        <div class="two-col wide-left">
          <div class="stack">
            <h2 class="section-title">学习路径</h2>
            ${trackCard("c", cStats, "book", "变量 · 指针 · 内存 · 数据结构")}
            ${trackCard("algo", aStats, "algo", "复杂度 · 排序 · 图论 · 动态规划")}
          </div>

          <div class="stack">
            <div class="card">
              <div class="card-head">
                <h3>今日任务</h3>
                <span class="spacer"></span>
                <span class="chip ${dailyDone === tasks.length ? "chip-ok" : "chip-accent"}">${dailyDone}/${tasks.length}</span>
              </div>
              <div class="task-list">
                ${tasks.map(t => {
                  const pct = Math.min(100, Math.round(t.done / t.target * 100));
                  const done = pct >= 100;
                  return `<a class="task-item ${done ? "done" : ""}" href="${t.route}">
                    <span class="task-check">${done ? icon("check") : ""}</span>
                    <span class="task-main"><span class="task-title">${t.label}</span><span class="task-bar"><i style="width:${pct}%"></i></span></span>
                    <span class="task-count mono">${t.done}/${t.target} ${t.unit}</span>
                  </a>`;
                }).join("")}
              </div>
              <div class="notice soft">${icon("clock")} 每天坚持 30 分钟：1 节课 + 1 道练习，一个月就能打下扎实基础。</div>
            </div>

            <div class="card">
              <div class="card-head"><h3>近 7 天学习活跃度</h3><span class="card-sub">课程 / 练习 / 测验</span></div>
              <div class="chart">
                ${days.map(d => `
                  <div class="chart-col">
                    <div class="chart-bars">
                      <i class="bar-a" style="height:${Math.max(4, (d.lessons * 3) / maxScore * 100)}%" title="课程 ${d.lessons} 节"></i>
                      <i class="bar-b" style="height:${Math.max(3, (d.problems * 2) / maxScore * 100)}%" title="练习 ${d.problems} 题"></i>
                      <i class="bar-c" style="height:${Math.max(3, (d.quiz * 0.2) / maxScore * 100)}%" title="测验 ${d.quiz} 题"></i>
                    </div>
                    <span class="chart-lab">${d.label}</span>
                  </div>`).join("")}
              </div>
              <div class="chart-legend"><span><i class="dot dot-teal"></i>课程</span><span><i class="dot dot-amber"></i>练习</span><span><i class="dot dot-blue"></i>测验</span></div>
            </div>
          </div>
        </div>

        <div class="card quick-zone">
          <div class="card-head"><h3>快速入口</h3></div>
          <div class="quick-grid">
            ${[
              { id: "c", t: "C 语言课程", s: `${cStats.total} 节课`, i: "book" },
              { id: "algo", t: "算法课程", s: `${aStats.total} 节课`, i: "algo" },
              { id: "visualizer", t: "算法可视化", s: "排序 / 二分 / BFS / DP", i: "visual" },
              { id: "practice", t: "编程练习", s: `${totalProb} 道题`, i: "practice" },
              { id: "quiz", t: "知识测验", s: "随堂检验", i: "quiz" },
              { id: "tutor", t: "AI 助教", s: "随时答疑", i: "tutor" }
            ].map(q => `<a class="quick-item" href="#/${q.id}"><span class="quick-ico">${icon(q.i)}</span><span><b>${q.t}</b><small>${q.s}</small></span></a>`).join("")}
          </div>
        </div>
      </section>`;
    }
  };
})();


/* ===== assets/js/views/course.js ===== */
/* 课程视图：C 语言与算法共用 */
(function () {
  const App = window.App;
  const { $, $$, icon, escapeHtml: h } = App;

  function levelClass(lv) { return lv === "简单" ? "chip-ok" : lv === "中等" ? "chip-warn" : "chip-bad"; }

  App.views.c = { render(root, params, route) { renderCourse(root, params, "c"); } };
  App.views.algo = { render(root, params, route) { renderCourse(root, params, "algo"); } };

  function renderCourse(root, params, track) {
    const meta = App.TRACKS[track];
    const chs = App.chapters(track);
    if (!params || !params.length) return overview(root, track, meta, chs);
    const chId = params[0];
    const lessonId = params[1];
    const ch = chs.find(c => c.id === chId);
    if (!ch) return overview(root, track, meta, chs);
    if (lessonId) {
      const lesson = ch.lessons.find(l => l.id === lessonId);
      if (!lesson) return chapter(root, track, meta, ch);
      return lessonView(root, track, meta, ch, lesson);
    }
    return chapter(root, track, meta, ch);
  }

  /* ---------- 课程总览 ---------- */
  function overview(root, track, meta, chs) {
    const st = App.courseStats(track);
    const next = App.nextLesson(track);
    root.innerHTML = `
      <section class="page course-overview">
        <div class="head-banner card ${track}">
          <div class="head-banner-main">
            <p class="eyebrow">${track === "c" ? "C PROGRAMMING · 9 章" : "ALGORITHMS · 8 章"}</p>
            <h1>${meta.name} 系统课程</h1>
            <p class="muted">${meta.desc}</p>
            <div class="head-banner-actions">
              ${next ? `<a class="btn btn-primary" href="#/${track}/${next.chapterId}/${next.id}">${icon("play")} 从下一节继续：${h(next.title)}</a>` : `<span class="chip chip-ok">全部学完了 🎉</span>`}
              ${track === "c" ? `<a class="btn btn-ghost" href="#/visualizer">去可视化看看</a>` : `<a class="btn btn-ghost" href="#/practice">刷题巩固</a>`}
            </div>
          </div>
          <div class="head-banner-side">
            <div class="progress-ring small" style="--p:${st.pct}">
              <div class="ring-inner"><b>${st.pct}%</b><span>${st.done}/${st.total} 节</span></div>
            </div>
          </div>
        </div>
        <div class="chapter-grid">
          ${chs.map((ch, ci) => {
            const done = ch.lessons.filter(l => App.isLessonDone(l.id)).length;
            const pct = Math.round(done / ch.lessons.length * 100);
            return `
            <a class="card chapter-card hover-lift" href="#/${track}/${ch.id}">
              <div class="chapter-top">
                <span class="chapter-no mono">${String(ci + 1).padStart(2, "0")}</span>
                <span class="spacer"></span>
                <span class="chip ${done === ch.lessons.length ? "chip-ok" : ""}">${done}/${ch.lessons.length} 节</span>
              </div>
              <h3>${h(ch.title.replace(/^第 \d+ 章 /, ""))}</h3>
              <p class="muted small">${h(ch.summary)}</p>
              <div class="bar"><i style="width:${pct}%"></i></div>
              <div class="chapter-lessons">
                ${ch.lessons.map(l => `<span class="mini-lesson ${App.isLessonDone(l.id) ? "done" : ""}">${App.isLessonDone(l.id) ? "✓" : "•"} ${h(l.title)}</span>`).join("")}
              </div>
            </a>`;
          }).join("")}
        </div>
      </section>`;
  }

  /* ---------- 章节页 ---------- */
  function chapter(root, track, meta, ch) {
    const done = ch.lessons.filter(l => App.isLessonDone(l.id)).length;
    root.innerHTML = `
      <section class="page chapter-page">
        <div class="detail-top">
          <a class="btn btn-ghost btn-sm" href="#/${track}">${icon("arrow")} 返回 ${meta.name}</a>
          <span class="spacer"></span>
          <span class="chip">${done}/${ch.lessons.length} 节已完成</span>
        </div>
        <div class="card chapter-head">
          <p class="eyebrow">${track === "c" ? "C PROGRAMMING" : "ALGORITHMS"}</p>
          <h1>${h(ch.title)}</h1>
          <p class="muted">${h(ch.summary)}</p>
          <div class="bar"><i style="width:${Math.round(done / ch.lessons.length * 100)}%"></i></div>
        </div>
        <div class="lesson-cards">
          ${ch.lessons.map((l, i) => `
            <a class="card lesson-card hover-lift ${App.isLessonDone(l.id) ? "done" : ""}" href="#/${track}/${ch.id}/${l.id}">
              <span class="lesson-index mono">${String(i + 1).padStart(2, "0")}</span>
              <div class="lesson-card-main">
                <b>${h(l.title)}</b>
                <small class="muted">${l.time} 分钟 · ${l.quiz ? l.quiz.length + " 道随堂题" : "阅读 + 代码"}</small>
              </div>
              <span class="lesson-status">${App.isLessonDone(l.id) ? icon("check") : icon("arrow")}</span>
            </a>`).join("")}
        </div>
      </section>`;
  }

  /* ---------- 课时页 ---------- */
  function lessonView(root, track, meta, ch, lesson) {
    const all = App.allLessons(track);
    const idx = all.findIndex(l => l.id === lesson.id);
    const prev = idx > 0 ? all[idx - 1] : null;
    const next = idx < all.length - 1 ? all[idx + 1] : null;
    const S = { answered: {} };

    root.innerHTML = `
      <section class="page lesson-page">
        <div class="detail-top">
          <a class="btn btn-ghost btn-sm" href="#/${track}/${ch.id}">${icon("arrow")} ${h(ch.title)}</a>
          <span class="spacer"></span>
          <span class="chip">${lesson.time} 分钟</span>
          <span class="chip ${App.isLessonDone(lesson.id) ? "chip-ok" : ""}">${App.isLessonDone(lesson.id) ? "已完成" : "学习中"}</span>
        </div>
        <div class="lesson-layout">
          <article class="card lesson-content" id="lessonContent">
            <p class="eyebrow">${track === "c" ? "C PROGRAMMING" : "ALGORITHMS"} · ${h(ch.title.replace(/^第 \d+ 章 /, ""))}</p>
            <h1>${h(lesson.title)}</h1>
            <div class="blocks">
              ${(lesson.blocks || []).map(b => renderBlock(b)).join("")}
            </div>
            ${lesson.quiz && lesson.quiz.length ? `
              <div class="quiz-box" id="lessonQuiz">
                <h2 class="content-h">随堂小测</h2>
                ${lesson.quiz.map((q, qi) => quizHTML(q, qi)).join("")}
              </div>` : ""}
            <div class="lesson-foot">
              ${prev ? `<a class="btn btn-ghost" href="#/${track}/${prev.chapterId}/${prev.id}">${icon("arrow")} 上一节</a>` : `<span></span>`}
              <span class="spacer"></span>
              <button class="btn btn-primary" id="markDone">${App.isLessonDone(lesson.id) ? "✓ 已完成" : "标记完成 +10 XP"}</button>
              ${next ? `<a class="btn btn-ghost" href="#/${track}/${next.chapterId}/${next.id}">下一节 ${icon("arrow")}</a>` : `<a class="btn btn-ghost" href="#/${track}">回到课程目录</a>`}
            </div>
          </article>

          <aside class="lesson-side card">
            <div class="card-head"><h3>本章目录</h3></div>
            <div class="side-lessons">
              ${ch.lessons.map(l => `
                <a class="side-lesson ${l.id === lesson.id ? "active" : ""} ${App.isLessonDone(l.id) ? "done" : ""}" href="#/${track}/${ch.id}/${l.id}">
                  <span>${App.isLessonDone(l.id) ? "✓" : "•"}</span><span>${h(l.title)}</span>
                </a>`).join("")}
            </div>
            <div class="side-tip">${icon("spark")} 读完一节，记得做对应练习巩固。</div>
          </aside>
        </div>
      </section>`;

    // 复制代码
    $$(".copy-code", root).forEach(btn => btn.addEventListener("click", () => {
      const pre = btn.closest(".code-card").querySelector("code");
      const text = pre.getAttribute("data-raw") || pre.textContent;
      navigator.clipboard.writeText(text).then(() => App.toast("已复制代码", "ok")).catch(() => App.toast("复制失败，请手动选择", "bad"));
    }));

    // 随堂题
    $$(".quiz-item", root).forEach(item => {
      const qi = Number(item.dataset.qi);
      const q = lesson.quiz[qi];
      $$(".opt", item).forEach(btn => btn.addEventListener("click", () => {
        if (S.answered[qi]) return;
        const oi = Number(btn.dataset.o);
        S.answered[qi] = oi;
        const ok = oi === q.a;
        $$(".opt", item).forEach(o => {
          o.disabled = true;
          const k = Number(o.dataset.o);
          if (k === q.a) o.classList.add("right");
          else if (k === oi) o.classList.add("wrong");
        });
        const fb = $(".quiz-feedback", item);
        fb.innerHTML = `<div class="quiz-feedback ${ok ? "ok" : "bad"}">${ok ? "✅ 回答正确" : "❌ 正确答案：" + h(q.o[q.a])}<br><span class="muted">${h(q.e)}</span></div>`;
        App.state.progress.quizTotal++;
        if (ok) { App.state.progress.quizRight++; App.addXP(2); App.bumpDaily("quiz", 1); }
        else {
          App.addMistake({ type: "quiz", q: q.q, your: q.o[oi], answer: q.o[q.a], explain: q.e, src: `${meta.name} · ${lesson.title}` });
          App.bumpDaily("quiz", 1);
        }
        App.save();
      }));
    });

    // 标记完成
    const doneBtn = $("#markDone", root);
    if (doneBtn) doneBtn.addEventListener("click", () => {
      if (App.isLessonDone(lesson.id)) { App.toast("这一节已经完成啦"); return; }
      App.markLessonDone(lesson.id, lesson.time);
      App.toast("完成！+10 XP", "ok");
      lessonView(root, track, meta, ch, lesson);
      App.updateTopbar();
    });
  }

  /* ---------- 内容块 ---------- */
  function renderBlock(b) {
    if (!b) return "";
    switch (b.t) {
      case "p": return `<p class="blk-p">${b.h || ""}</p>`;
      case "h": return `<h2 class="content-h">${b.h || ""}</h2>`;
      case "list": return `<ul class="lesson-list">${(b.items || []).map(i => `<li>${i}</li>`).join("")}</ul>`;
      case "table": return `<div class="table-wrap"><table class="lesson-table">
        <thead><tr>${(b.head || []).map(x => `<th>${x}</th>`).join("")}</tr></thead>
        <tbody>${(b.rows || []).map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody>
      </table></div>`;
      case "tip": return `<div class="callout tip"><span class="callout-ico">${icon("spark")}</span><div><b>提示</b><div>${b.h || ""}</div></div></div>`;
      case "warn": return `<div class="callout warn"><span class="callout-ico">⚠️</span><div><b>注意</b><div>${b.h || ""}</div></div></div>`;
      case "code": {
        return `<div class="code-card">
          <div class="code-head">
            <span class="code-dots"><i></i><i></i><i></i></span>
            <span class="code-title">${h(b.title || "C 代码")}</span>
            <span class="spacer"></span>
            <button class="copy-code" title="复制代码">${icon("copy")} 复制</button>
          </div>
          <pre class="code-body"><code data-raw="${h(b.code)}">${App.highlightC(b.code)}</code></pre>
          ${b.out ? `<div class="code-out"><span class="code-out-lab">运行输出</span><pre>${h(b.out)}</pre></div>` : ""}
        </div>`;
      }
      default: return "";
    }
  }

  function quizHTML(q, qi) {
    return `<div class="quiz-item" data-qi="${qi}">
      <p class="q-title"><span class="q-no">${qi + 1}</span>${h(q.q).replace(/\n/g, "<br>")}</p>
      <div class="opts">
        ${q.o.map((o, oi) => `<button class="opt" data-o="${oi}"><span class="opt-key">${"ABCD"[oi]}</span><span>${h(o)}</span></button>`).join("")}
      </div>
      <div class="quiz-feedback"></div>
    </div>`;
  }
})();


/* ===== assets/js/views/visualizer.js ===== */
/* 算法可视化：排序 / 二分 / 网格寻路 / LCS */
(function () {
  const App = window.App;
  const { $, $$, icon, escapeHtml: h } = App;
  const sleep = ms => new Promise(r => setTimeout(r, ms));

  const S = {
    tab: "sort",
    sort: null,
    binary: null,
    grid: null,
    lcs: null
  };

  App.views.visualizer = {
    render(root) {
      root.innerHTML = `
        <section class="page visualizer">
          <div class="page-head">
            <h1>算法可视化</h1>
            <p>一步步看懂算法在做什么：排序、二分查找、网格寻路、LCS 动态规划</p>
            <div class="head-row">
              <div class="segmented" id="vizTabs">
                <button data-tab="sort" class="active">排序</button>
                <button data-tab="binary">二分查找</button>
                <button data-tab="grid">网格寻路</button>
                <button data-tab="lcs">LCS 动态规划</button>
              </div>
            </div>
          </div>
          <div id="vizBody"></div>
        </section>`;
      const body = $("#vizBody", root);
      $$("#vizTabs button", root).forEach(b => b.addEventListener("click", () => {
        $$("#vizTabs button", root).forEach(x => x.classList.toggle("active", x === b));
        S.tab = b.dataset.tab;
        renderTab(body);
      }));
      App.onLeave(() => {
        ["sort", "binary", "grid", "lcs"].forEach(k => {
          if (S[k]) {
            S[k].playing = false;
            if (S[k].token) S[k].token.cancelled = true;
          }
        });
      });
      renderTab(body);
    }
  };

  function renderTab(body) {
    ["sort", "binary", "grid", "lcs"].forEach(k => { if (S[k]) { S[k].playing = false; if (S[k].token) S[k].token.cancelled = true; } });
    if (S.tab === "sort") renderSort(body);
    else if (S.tab === "binary") renderBinary(body);
    else if (S.tab === "grid") renderGrid(body);
    else renderLcs(body);
  }

  /* ================= 排序 ================= */
  function newArray(n) { return Array.from({ length: n || 20 }, () => 8 + Math.floor(Math.random() * 85)); }

  function genSortSteps(algo, input) {
    const a = input.slice();
    const steps = [];
    let comps = 0, swaps = 0;
    const sorted = new Set();
    const push = (desc, o) => {
      o = o || {};
      steps.push({
        arr: a.slice(), desc, comps, swaps,
        sorted: Array.from(sorted),
        compare: o.compare || [], swap: o.swap || [], pivot: o.pivot
      });
    };
    const swap = (i, j) => { const t = a[i]; a[i] = a[j]; a[j] = t; swaps++; };
    const n = a.length;
    push("准备开始：" + algoLabel(algo));
    if (algo === "bubble") {
      for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - 1 - i; j++) {
          comps++;
          push(`比较 a[${j}]=${a[j]} 和 a[${j + 1}]=${a[j + 1]}`, { compare: [j, j + 1] });
          if (a[j] > a[j + 1]) {
            swap(j, j + 1);
            push(`交换 a[${j}] 和 a[${j + 1}] → ${a[j]} ↔ ${a[j + 1]}`, { swap: [j, j + 1] });
          }
        }
        sorted.add(n - 1 - i);
        push(`第 ${i + 1} 轮结束：a[${n - 1 - i}]=${a[n - 1 - i]} 归位`);
      }
    } else if (algo === "selection") {
      for (let i = 0; i < n - 1; i++) {
        let mi = i;
        for (let j = i + 1; j < n; j++) {
          comps++;
          push(`在未排序区找最小值：a[${j}]=${a[j]} 与 a[${mi}]=${a[mi]} 比较`, { compare: [j, mi] });
          if (a[j] < a[mi]) mi = j;
        }
        if (mi !== i) {
          swap(i, mi);
          push(`把最小值 ${a[i]} 放到位置 ${i}`, { swap: [i, mi] });
        }
        sorted.add(i);
        push(`a[${i}]=${a[i]} 归位`);
      }
    } else if (algo === "insertion") {
      for (let i = 1; i < n; i++) {
        const key = a[i];
        let j = i - 1;
        while (j >= 0) {
          comps++;
          push(`拿 key=${key} 与 a[${j}]=${a[j]} 比较`, { compare: [j] });
          if (a[j] > key) { a[j + 1] = a[j]; j--; push(`a[${j + 2}] 后移，空出位置`, { swap: [j + 1, j + 2] }); }
          else break;
        }
        a[j + 1] = key;
        for (let k = 0; k <= i; k++) sorted.add(k);
        push(`插入 key=${key} 到位置 ${j + 1}`, { swap: [j + 1] });
      }
    } else if (algo === "merge") {
      const tmp = new Array(n);
      const merge = (l, m, r) => {
        let i = l, j = m + 1, k = l;
        while (i <= m && j <= r) {
          comps++;
          push(`合并 [${l}..${m}] 与 [${m + 1}..${r}]：比较 ${a[i]} 和 ${a[j]}`, { compare: [i, j] });
          tmp[k++] = a[i] <= a[j] ? a[i++] : a[j++];
        }
        while (i <= m) tmp[k++] = a[i++];
        while (j <= r) tmp[k++] = a[j++];
        for (let t = l; t <= r; t++) a[t] = tmp[t];
        swaps++;
        for (let t = l; t <= r; t++) sorted.add(t);
        push(`合并完成：[${l}..${r}] 已有序`);
      };
      const sort = (l, r) => {
        if (l >= r) return;
        const m = (l + r) >> 1;
        sort(l, m); sort(m + 1, r); merge(l, m, r);
      };
      sort(0, n - 1);
    } else if (algo === "quick") {
      const qsort = (l, r) => {
        if (l >= r) {
          if (l === r) { sorted.add(l); push(`区间只剩 a[${l}]，归位`); }
          return;
        }
        const p = a[(l + r) >> 1];
        let i = l, j = r;
        push(`选基准 pivot=${p}，划分区间 [${l}..${r}]`, { pivot: (l + r) >> 1 });
        while (i <= j) {
          while (i <= j) { comps++; push(`a[${i}]=${a[i]} 与基准 ${p} 比较`, { compare: [i] }); if (a[i] < p) i++; else break; }
          while (i <= j) { comps++; push(`a[${j}]=${a[j]} 与基准 ${p} 比较`, { compare: [j] }); if (a[j] > p) j--; else break; }
          if (i <= j) { swap(i, j); push(`交换 a[${i}]=${a[i]} 与 a[${j}]=${a[j]}`, { swap: [i, j] }); i++; j--; }
        }
        qsort(l, j);
        qsort(i, r);
      };
      qsort(0, n - 1);
    }
    for (let k = 0; k < n; k++) sorted.add(k);
    push("排序完成 🎉");
    return steps;
  }
  function algoLabel(a) {
    return { bubble: "冒泡排序", selection: "选择排序", insertion: "插入排序", merge: "归并排序", quick: "快速排序" }[a] || a;
  }
  const algoComplexity = {
    bubble: "O(n²) 平均/最坏 · O(n) 最好 · 稳定",
    selection: "O(n²) · 不稳定",
    insertion: "O(n²) 平均/最坏 · O(n) 最好 · 稳定",
    merge: "O(n log n) · 稳定 · 额外 O(n) 空间",
    quick: "O(n log n) 平均 · O(n²) 最坏 · 不稳定"
  };

  function renderSort(root) {
    if (!S.sort) S.sort = { algo: "bubble", arr: newArray(20), steps: null, idx: 0, playing: false, speed: 140, token: null };
    const st = S.sort;
    if (!st.steps) st.steps = genSortSteps(st.algo, st.arr);
    root.innerHTML = `
      <div class="card viz-toolbar">
        <div class="row-wrap">
          <div class="segmented" id="sortAlgos">
            ${["bubble", "selection", "insertion", "merge", "quick"].map(a => `<button data-a="${a}" class="${st.algo === a ? "active" : ""}">${algoLabel(a)}</button>`).join("")}
          </div>
          <span class="spacer"></span>
          <label class="viz-speed">速度
            <select class="select" id="sortSpeed">
              <option value="400" ${st.speed === 400 ? "selected" : ""}>慢</option>
              <option value="200" ${st.speed === 200 ? "selected" : ""}>中</option>
              <option value="90" ${st.speed === 90 ? "selected" : ""}>快</option>
              <option value="35" ${st.speed === 35 ? "selected" : ""}>极快</option>
            </select>
          </label>
          <button class="btn btn-ghost btn-sm" id="sortNew">${icon("refresh")} 新数组</button>
          <button class="btn btn-primary btn-sm" id="sortPlay">${icon("play")} 播放</button>
          <button class="btn btn-ghost btn-sm" id="sortStep">下一步</button>
          <button class="btn btn-ghost btn-sm" id="sortReset">重置</button>
        </div>
      </div>
      <div class="card viz-stage">
        <div class="viz-status">
          <span id="sortDesc"></span>
          <span class="spacer"></span>
          <span class="chip">比较 <b id="sortComp">0</b></span>
          <span class="chip">交换 <b id="sortSwap">0</b></span>
          <span class="chip">步骤 <b id="sortStepNo">0</b>/<b id="sortStepTotal">0</b></span>
        </div>
        <div class="bars" id="sortBars"></div>
        <div class="viz-legend">
          <span><i class="swatch s-teal"></i>未排序</span>
          <span><i class="swatch s-amber"></i>比较中</span>
          <span><i class="swatch s-pink"></i>交换中</span>
          <span><i class="swatch s-purple"></i>基准</span>
          <span><i class="swatch s-ok"></i>已排序</span>
        </div>
        <p class="muted small" id="sortComplex"></p>
      </div>`;
    $("#sortComplex", root).textContent = algoComplexity[st.algo] + " · 点击柱子可修改数值（演示）";

    function paint() {
      const step = st.steps[st.idx];
      const bars = $("#sortBars", root);
      if (!bars) return;
      const n = step.arr.length;
      bars.innerHTML = step.arr.map((v, i) => {
        let cls = "vbar";
        if (step.sorted.includes(i)) cls += " sorted";
        if (step.compare.includes(i)) cls += " cmp";
        if (step.swap.includes(i)) cls += " swap";
        if (step.pivot === i) cls += " pivot";
        return `<div class="vbar-wrap"><div class="${cls}" style="height:${Math.max(6, v)}%" title="a[${i}]=${v}"></div><span class="vbar-val">${n <= 24 ? v : ""}</span></div>`;
      }).join("");
      $("#sortDesc", root).textContent = step.desc;
      $("#sortComp", root).textContent = step.comps;
      $("#sortSwap", root).textContent = step.swaps;
      $("#sortStepNo", root).textContent = st.idx + 1;
      $("#sortStepTotal", root).textContent = st.steps.length;
      const play = $("#sortPlay", root);
      if (play) play.innerHTML = (st.playing ? icon("pause") + " 暂停" : icon("play") + " 播放");
      // 点击柱子修改数值
      $$(".vbar-wrap", bars).forEach((w, i) => w.addEventListener("click", () => {
        if (st.playing) return;
        const nv = parseInt(prompt("输入新的数值（1–100）：", step.arr[i]), 10);
        if (!Number.isFinite(nv) || nv < 1 || nv > 100) return;
        st.arr = step.arr.slice(); st.arr[i] = nv;
        st.steps = genSortSteps(st.algo, st.arr); st.idx = 0; paint();
      }));
    }
    function reset(algo) {
      st.algo = algo || st.algo;
      st.arr = newArray(20);
      st.steps = genSortSteps(st.algo, st.arr);
      st.idx = 0; st.playing = false; if (st.token) st.token.cancelled = true;
      $$("#sortAlgos button", root).forEach(b => b.classList.toggle("active", b.dataset.a === st.algo));
      $("#sortComplex", root).textContent = algoComplexity[st.algo] + " · 点击柱子可修改数值（演示）";
      paint();
    }
    $$("#sortAlgos button", root).forEach(b => b.addEventListener("click", () => {
      if (st.algo === b.dataset.a && !st.steps) return;
      reset(b.dataset.a);
    }));
    $("#sortSpeed", root).addEventListener("change", e => { st.speed = Number(e.target.value); });
    $("#sortNew", root).addEventListener("click", () => reset(st.algo));
    $("#sortReset", root).addEventListener("click", () => {
      st.idx = 0; st.playing = false; if (st.token) st.token.cancelled = true; paint();
    });
    $("#sortStep", root).addEventListener("click", () => {
      st.playing = false; if (st.token) st.token.cancelled = true;
      if (st.idx < st.steps.length - 1) st.idx++;
      paint();
    });
    $("#sortPlay", root).addEventListener("click", async () => {
      if (st.playing) { st.playing = false; if (st.token) st.token.cancelled = true; paint(); return; }
      if (st.idx >= st.steps.length - 1) st.idx = 0;
      st.playing = true;
      const token = { cancelled: false }; st.token = token;
      paint();
      while (st.playing && !token.cancelled && st.idx < st.steps.length - 1) {
        await sleep(st.speed);
        if (token.cancelled) break;
        st.idx++;
        paint();
      }
      if (st.token === token) { st.playing = false; paint(); }
    });
    paint();
  }

  /* ================= 二分查找 ================= */
  function newSortedArray() {
    const set = new Set();
    while (set.size < 15) set.add(2 + Math.floor(Math.random() * 48));
    return Array.from(set).sort((a, b) => a - b);
  }
  function genBinarySteps(arr, target) {
    const steps = [];
    let l = 0, r = arr.length - 1, found = -1;
    steps.push({ l, r, mid: -1, range: [l, r], desc: `初始化：在 [0, ${arr.length - 1}] 中查找 ${target}` });
    while (l <= r) {
      const mid = (l + r) >> 1;
      steps.push({ l, r, mid, range: [l, r], desc: `取中点 mid=${mid}，a[${mid}]=${arr[mid]}，与目标 ${target} 比较` });
      if (arr[mid] === target) { found = mid; steps.push({ l, r, mid, range: [0, arr.length - 1], found, desc: `找到目标 ${target}，下标为 ${mid} 🎉` }); break; }
      if (arr[mid] < target) { l = mid + 1; steps.push({ l, r, mid: -1, range: [l, r], desc: `a[${mid}] < ${target}，目标在右半区间，l = ${l}` }); }
      else { r = mid - 1; steps.push({ l, r, mid: -1, range: [l, r], desc: `a[${mid}] > ${target}，目标在左半区间，r = ${r}` }); }
    }
    if (l > r) steps.push({ l, r, mid: -1, range: [l, r], found: -1, desc: `区间为空，${target} 不在数组中` });
    return steps;
  }
  function renderBinary(root) {
    if (!S.binary) {
      const arr = newSortedArray();
      const target = arr[Math.floor(Math.random() * arr.length)];
      S.binary = { arr, target, steps: genBinarySteps(arr, target), idx: 0, playing: false, token: null, speed: 650 };
    }
    const st = S.binary;
    root.innerHTML = `
      <div class="card viz-toolbar">
        <div class="row-wrap">
          <button class="btn btn-ghost btn-sm" id="bsNew">${icon("refresh")} 新数组</button>
          <label class="viz-speed">目标值
            <input class="input input-sm" id="bsTarget" type="number" value="${st.target}" style="width:90px">
          </label>
          <button class="btn btn-ghost btn-sm" id="bsSearch">设置目标</button>
          <span class="spacer"></span>
          <button class="btn btn-primary btn-sm" id="bsPlay">${icon("play")} 播放</button>
          <button class="btn btn-ghost btn-sm" id="bsPrev">上一步</button>
          <button class="btn btn-ghost btn-sm" id="bsNext">下一步</button>
          <button class="btn btn-ghost btn-sm" id="bsReset">重置</button>
        </div>
      </div>
      <div class="card viz-stage">
        <div class="viz-status">
          <span id="bsDesc"></span>
          <span class="spacer"></span>
          <span class="chip">步骤 <b id="bsNo">0</b>/<b id="bsTotal">0</b></span>
        </div>
        <div class="bs-wrap">
          <div class="bs-array" id="bsArray"></div>
          <div class="bs-pointer-row" id="bsPointers"></div>
        </div>
        <div class="viz-legend">
          <span><i class="swatch s-teal"></i>当前搜索区间</span>
          <span><i class="swatch s-amber"></i>中点 mid</span>
          <span><i class="swatch s-ok"></i>找到目标</span>
        </div>
      </div>`;
    function paint() {
      const step = st.steps[st.idx];
      const arr = st.arr;
      $("#bsArray", root).innerHTML = arr.map((v, i) => {
        let cls = "bs-cell";
        if (i >= step.l && i <= step.r) cls += " range";
        if (i === step.mid) cls += " mid";
        if (step.found === i) cls += " found";
        return `<div class="bs-cell-wrap"><div class="${cls}">${v}</div><span class="bs-idx mono">${i}</span></div>`;
      }).join("");
      const l = Math.max(0, Math.min(arr.length - 1, step.l));
      const r = Math.max(0, Math.min(arr.length - 1, step.r));
      $("#bsPointers", root).innerHTML = `<span>L = ${step.l}</span><span>R = ${step.r}</span>${step.mid >= 0 ? `<span>M = ${step.mid}</span>` : ""}`;
      $("#bsDesc", root).textContent = step.desc;
      $("#bsNo", root).textContent = st.idx + 1;
      $("#bsTotal", root).textContent = st.steps.length;
      $("#bsPlay", root).innerHTML = st.playing ? icon("pause") + " 暂停" : icon("play") + " 播放";
    }
    function rebuild(target) {
      st.target = target;
      st.steps = genBinarySteps(st.arr, st.target);
      st.idx = 0; st.playing = false; if (st.token) st.token.cancelled = true;
      paint();
    }
    $("#bsNew", root).addEventListener("click", () => {
      st.arr = newSortedArray();
      st.target = st.arr[Math.floor(Math.random() * st.arr.length)];
      $("#bsTarget", root).value = st.target;
      rebuild(st.target);
    });
    $("#bsSearch", root).addEventListener("click", () => {
      const t = parseInt($("#bsTarget", root).value, 10);
      if (!Number.isFinite(t)) { App.toast("请输入整数目标值"); return; }
      rebuild(t);
    });
    $("#bsReset", root).addEventListener("click", () => { st.idx = 0; st.playing = false; if (st.token) st.token.cancelled = true; paint(); });
    $("#bsPrev", root).addEventListener("click", () => { st.playing = false; if (st.token) st.token.cancelled = true; if (st.idx > 0) st.idx--; paint(); });
    $("#bsNext", root).addEventListener("click", () => { st.playing = false; if (st.token) st.token.cancelled = true; if (st.idx < st.steps.length - 1) st.idx++; paint(); });
    $("#bsPlay", root).addEventListener("click", async () => {
      if (st.playing) { st.playing = false; if (st.token) st.token.cancelled = true; paint(); return; }
      if (st.idx >= st.steps.length - 1) st.idx = 0;
      st.playing = true;
      const token = { cancelled: false }; st.token = token;
      paint();
      while (st.playing && !token.cancelled && st.idx < st.steps.length - 1) {
        await sleep(st.speed);
        if (token.cancelled) break;
        st.idx++; paint();
      }
      if (st.token === token) { st.playing = false; paint(); }
    });
    paint();
  }

  /* ================= 网格寻路 ================= */
  const GR = 9, GC = 13;
  const GKEY = (r, c) => r + "," + c;
  function newGrid() {
    return {
      walls: new Set(),
      start: { r: 1, c: 1 },
      end: { r: GR - 2, c: GC - 2 },
      visited: new Map(),   // key -> order
      path: new Map(),      // key -> order
      order: [],
      result: null,
      playing: false,
      token: null,
      current: null
    };
  }

  function solveGrid(grid, algo) {
    const start = grid.start, end = grid.end;
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    const ok = (r, c) => r >= 0 && r < GR && c >= 0 && c < GC && !grid.walls.has(GKEY(r, c));
    const prev = new Map();
    const order = [];
    let found = false;
    if (algo === "bfs") {
      const q = [start];
      prev.set(GKEY(start.r, start.c), null);
      const seen = new Set([GKEY(start.r, start.c)]);
      let h = 0;
      while (h < q.length) {
        const cur = q[h++];
        order.push(GKEY(cur.r, cur.c));
        if (cur.r === end.r && cur.c === end.c) { found = true; break; }
        for (const [dr, dc] of dirs) {
          const nr = cur.r + dr, nc = cur.c + dc, k = GKEY(nr, nc);
          if (!ok(nr, nc) || seen.has(k)) continue;
          seen.add(k); prev.set(k, cur); q.push({ r: nr, c: nc });
        }
      }
    } else {
      const stack = [start];
      const seen = new Set([GKEY(start.r, start.c)]);
      prev.set(GKEY(start.r, start.c), null);
      while (stack.length) {
        const cur = stack.pop();
        order.push(GKEY(cur.r, cur.c));
        if (cur.r === end.r && cur.c === end.c) { found = true; break; }
        for (const [dr, dc] of dirs) {
          const nr = cur.r + dr, nc = cur.c + dc, k = GKEY(nr, nc);
          if (!ok(nr, nc) || seen.has(k)) continue;
          seen.add(k); prev.set(k, cur); stack.push({ r: nr, c: nc });
        }
      }
    }
    let path = [];
    if (found) {
      let cur = end;
      while (cur) { path.unshift(GKEY(cur.r, cur.c)); cur = prev.get(GKEY(cur.r, cur.c)); }
    }
    return { order, path, found, algo };
  }

  function renderGrid(root) {
    if (!S.grid) {
      const g = newGrid();
      // 初始放几块墙
      [[2, 2], [2, 3], [2, 4], [4, 5], [4, 6], [6, 3], [6, 4], [6, 5], [3, 9], [4, 9], [5, 9]].forEach(([r, c]) => g.walls.add(GKEY(r, c)));
      S.grid = g;
    }
    const st = S.grid;
    // 清理旧的运行状态
    st.visited.clear(); st.path.clear(); st.order = []; st.result = null; st.current = null;

    root.innerHTML = `
      <div class="card viz-toolbar">
        <div class="row-wrap">
          <button class="btn btn-primary btn-sm" id="grBfs">${icon("play")} BFS 最短路径</button>
          <button class="btn btn-ghost btn-sm" id="grDfs">${icon("play")} DFS 搜索</button>
          <button class="btn btn-ghost btn-sm" id="grClear">清除墙</button>
          <button class="btn btn-ghost btn-sm" id="grRandom">随机墙</button>
          <span class="spacer"></span>
          <span class="chip">点击格子切换墙</span>
        </div>
      </div>
      <div class="card viz-stage">
        <div class="viz-status">
          <span id="grDesc">选择 BFS 或 DFS 开始寻路</span>
          <span class="spacer"></span>
          <span class="chip">访问 <b id="grVisited">0</b></span>
          <span class="chip">路径 <b id="grLen">0</b></span>
        </div>
        <div class="viz-grid" id="grGrid" style="grid-template-columns:repeat(${GC}, 1fr)"></div>
        <div class="viz-legend">
          <span><i class="swatch s-teal"></i>已访问</span>
          <span><i class="swatch s-amber"></i>路径</span>
          <span><i class="swatch s-pink"></i>起点/终点</span>
          <span><i class="swatch s-wall"></i>墙</span>
        </div>
        <p class="muted small">BFS 按层扩展，保证最短；DFS 一条路走到底，找到的不一定最短。</p>
      </div>`;
    const gridEl = $("#grGrid", root);

    function paint() {
      if (st.token && st.token.cancelled) return;
      gridEl.innerHTML = "";
      for (let r = 0; r < GR; r++) {
        for (let c = 0; c < GC; c++) {
          const el = document.createElement("button");
          const k = GKEY(r, c);
          el.className = "gcell";
          el.dataset.r = r; el.dataset.c = c;
          if (r === st.start.r && c === st.start.c) { el.classList.add("start"); el.textContent = "S"; }
          if (r === st.end.r && c === st.end.c) { el.classList.add("end"); el.textContent = "E"; }
          if (st.walls.has(k)) el.classList.add("wall");
          if (st.visited.has(k)) { el.classList.add("visited"); el.dataset.order = st.visited.get(k); }
          if (st.path.has(k)) el.classList.add("path");
          if (st.current === k) el.classList.add("current");
          el.addEventListener("click", () => {
            if (st.playing) return;
            if ((r === st.start.r && c === st.start.c) || (r === st.end.r && c === st.end.c)) return;
            if (st.walls.has(k)) st.walls.delete(k); else st.walls.add(k);
            st.visited.clear(); st.path.clear(); st.result = null; st.current = null;
            $("#grDesc", root).textContent = "选择 BFS 或 DFS 开始寻路";
            $("#grVisited", root).textContent = 0; $("#grLen", root).textContent = 0;
            paint();
          });
          gridEl.appendChild(el);
        }
      }
    }
    paint();

    async function run(algo) {
      if (st.playing) { st.token.cancelled = true; }
      st.playing = true;
      const token = { cancelled: false }; st.token = token;
      st.visited.clear(); st.path.clear(); st.order = []; st.pathArr = null;
      const res = solveGrid(st, algo);
      const desc = $("#grDesc", root);
      let count = 0;
      for (const k of res.order) {
        if (token.cancelled) return;
        st.visited.set(k, count++);
        if (count % 3 === 0 || count === res.order.length) paint();
        await sleep(18);
        if (token.cancelled) return;
      }
      if (token.cancelled) return;
      st.visited = new Map(res.order.map((k, i) => [k, i]));
      if (res.found) {
        for (let i = 0; i < res.path.length; i++) {
          if (token.cancelled) return;
          st.path.set(res.path[i], i);
          if (i % 2 === 0 || i === res.path.length - 1) paint();
          await sleep(45);
        }
      }
      st.playing = false;
      $("#grVisited", root).textContent = res.order.length;
      $("#grLen", root).textContent = res.found ? (res.path.length - 1) : 0;
      desc.textContent = res.found ? `找到了！共访问 ${res.order.length} 个格子，路径长度 ${res.path.length - 1} 步` : `没有路径：访问了 ${res.order.length} 个格子后搜索结束`;
      paint();
    }

    $("#grBfs", root).addEventListener("click", () => run("bfs"));
    $("#grDfs", root).addEventListener("click", () => run("dfs"));
    $("#grClear", root).addEventListener("click", () => {
      if (st.playing) { st.token.cancelled = true; st.playing = false; }
      st.walls.clear(); st.visited.clear(); st.path.clear(); st.result = null;
      $("#grDesc", root).textContent = "墙已清除";
      $("#grVisited", root).textContent = 0; $("#grLen", root).textContent = 0;
      paint();
    });
    $("#grRandom", root).addEventListener("click", () => {
      if (st.playing) { st.token.cancelled = true; st.playing = false; }
      for (let r = 0; r < GR; r++) for (let c = 0; c < GC; c++) {
        if ((r === 0 && c === 0) || (r === GR - 1 && c === GC - 1) || (r === st.start.r && c === st.start.c) || (r === st.end.r && c === st.end.c)) continue;
        const k = GKEY(r, c);
        if (Math.random() < 0.22) st.walls.add(k); else st.walls.delete(k);
      }
      st.visited.clear(); st.path.clear();
      $("#grDesc", root).textContent = "随机墙已生成";
      $("#grVisited", root).textContent = 0; $("#grLen", root).textContent = 0;
      paint();
    });
  }

  /* ================= LCS 动态规划 ================= */
  function computeLCS(s1, s2) {
    const n = s1.length, m = s2.length;
    const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    const order = [];
    for (let i = 1; i <= n; i++) {
      for (let j = 1; j <= m; j++) {
        let type;
        if (s1[i - 1] === s2[j - 1]) { dp[i][j] = dp[i - 1][j - 1] + 1; type = "match"; }
        else { dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]); type = dp[i - 1][j] >= dp[i][j - 1] ? "up" : "left"; }
        order.push({ i, j, val: dp[i][j], type });
      }
    }
    // 回溯 LCS 字符串
    let lcs = "";
    let i = n, j = m;
    while (i > 0 && j > 0) {
      if (s1[i - 1] === s2[j - 1]) { lcs = s1[i - 1] + lcs; i--; j--; }
      else if (dp[i - 1][j] >= dp[i][j - 1]) i--;
      else j--;
    }
    return { dp, order, lcs, n, m };
  }
  function renderLcs(root) {
    if (!S.lcs) S.lcs = { s1: "ABCBDAB", s2: "BDCABA", data: computeLCS("ABCBDAB", "BDCABA"), k: 0, playing: false, token: null, speed: 220 };
    const st = S.lcs;
    root.innerHTML = `
      <div class="card viz-toolbar">
        <div class="row-wrap">
          <label class="viz-input">字符串 1
            <input class="input" id="lcsS1" value="${h(st.s1)}" maxlength="12" style="width:150px">
          </label>
          <label class="viz-input">字符串 2
            <input class="input" id="lcsS2" value="${h(st.s2)}" maxlength="12" style="width:150px">
          </label>
          <button class="btn btn-ghost btn-sm" id="lcsGen">重新计算</button>
          <span class="spacer"></span>
          <button class="btn btn-primary btn-sm" id="lcsPlay">${icon("play")} 播放</button>
          <button class="btn btn-ghost btn-sm" id="lcsPrev">上一步</button>
          <button class="btn btn-ghost btn-sm" id="lcsNext">下一步</button>
          <button class="btn btn-ghost btn-sm" id="lcsReset">重置</button>
        </div>
      </div>
      <div class="card viz-stage">
        <div class="viz-status">
          <span id="lcsDesc"></span>
          <span class="spacer"></span>
          <span class="chip">步骤 <b id="lcsNo">0</b>/<b id="lcsTotal">0</b></span>
        </div>
        <div class="lcs-table-wrap" id="lcsTable"></div>
        <div class="lcs-result" id="lcsResult"></div>
        <div class="viz-legend">
          <span><i class="swatch s-teal"></i>当前填表</span>
          <span><i class="swatch s-ok"></i>字符匹配</span>
        </div>
      </div>`;
    function paint() {
      const d = st.data;
      const done = st.k; // 已填格数量
      const cur = d.order[Math.min(st.k, d.order.length - 1)];
      const filled = new Set();
      for (let t = 0; t < done; t++) filled.add(d.order[t].i + "," + d.order[t].j);
      let html = `<table class="lcs-table"><thead><tr><th></th><th></th>`;
      for (let j = 0; j < d.m; j++) html += `<th class="lcs-char">${h(st.s2[j])}</th>`;
      html += `</tr></thead><tbody>`;
      for (let i = 0; i <= d.n; i++) {
        html += `<tr><th class="lcs-char">${i === 0 ? "" : h(st.s1[i - 1])}</th>`;
        for (let j = 0; j <= d.m; j++) {
          let cls = "lcs-cell";
          let val = "";
          if (i === 0 || j === 0) val = 0;
          else if (filled.has(i + "," + j)) val = d.dp[i][j];
          if (i > 0 && j > 0 && done > 0 && cur && cur.i === i && cur.j === j && st.k < d.order.length) cls += " current";
          if (filled.has(i + "," + j) && i > 0 && j > 0) {
            const step = d.order.find(o => o.i === i && o.j === j);
            if (step && step.type === "match") cls += " match";
          }
          html += `<td class="${cls}">${val === "" ? "" : val}</td>`;
        }
        html += "</tr>";
      }
      html += "</tbody></table>";
      $("#lcsTable", root).innerHTML = html;
      if (done === 0) $("#lcsDesc", root).textContent = "点击“播放”或“下一步”，观察 DP 表逐格填满";
      else if (done >= d.order.length) $("#lcsDesc", root).textContent = `填表完成！LCS 长度为 ${d.dp[d.n][d.m]}，一个最长公共子序列是：${d.lcs}`;
      else {
        const c = cur;
        $("#lcsDesc", root).textContent = `填 dp[${c.i}][${c.j}]：${st.s1[c.i - 1]} 与 ${st.s2[c.j - 1]} ${c.type === "match" ? "相同 → 取左上角 + 1" : "不同 → 取上/左较大值"}，结果 = ${c.val}`;
      }
      $("#lcsNo", root).textContent = Math.min(done, d.order.length);
      $("#lcsTotal", root).textContent = d.order.length;
      $("#lcsResult", root).innerHTML = done >= d.order.length
        ? `<span class="chip chip-ok">LCS 长度 ${d.dp[d.n][d.m]}</span> <span class="chip chip-accent">LCS = ${h(d.lcs)}</span>`
        : "";
      $("#lcsPlay", root).innerHTML = st.playing ? icon("pause") + " 暂停" : icon("play") + " 播放";
    }
    function rebuild() {
      st.s1 = $("#lcsS1", root).value.trim() || "ABCBDAB";
      st.s2 = $("#lcsS2", root).value.trim() || "BDCABA";
      st.data = computeLCS(st.s1, st.s2);
      st.k = 0; st.playing = false; if (st.token) st.token.cancelled = true;
      paint();
    }
    $("#lcsGen", root).addEventListener("click", rebuild);
    $("#lcsReset", root).addEventListener("click", () => { st.k = 0; st.playing = false; if (st.token) st.token.cancelled = true; paint(); });
    $("#lcsPrev", root).addEventListener("click", () => { st.playing = false; if (st.token) st.token.cancelled = true; if (st.k > 0) st.k--; paint(); });
    $("#lcsNext", root).addEventListener("click", () => { st.playing = false; if (st.token) st.token.cancelled = true; if (st.k < st.data.order.length) st.k++; paint(); });
    $("#lcsPlay", root).addEventListener("click", async () => {
      if (st.playing) { st.playing = false; if (st.token) st.token.cancelled = true; paint(); return; }
      if (st.k >= st.data.order.length) st.k = 0;
      st.playing = true;
      const token = { cancelled: false }; st.token = token;
      paint();
      while (st.playing && !token.cancelled && st.k < st.data.order.length) {
        await sleep(st.speed);
        if (token.cancelled) break;
        st.k++; paint();
      }
      if (st.token === token) { st.playing = false; paint(); }
    });
    paint();
  }
})();


/* ===== assets/js/views/practice.js ===== */
/* 编程练习 */
(function () {
  const App = window.App;
  const { $, $$, icon, escapeHtml: h } = App;
  const DRAFT_KEY = "calgo.drafts";

  function loadDrafts() {
    try { return JSON.parse(localStorage.getItem(DRAFT_KEY) || "{}"); } catch (e) { return {}; }
  }
  function saveDrafts(d) {
    try { localStorage.setItem(DRAFT_KEY, JSON.stringify(d)); } catch (e) {}
  }
  const STARTER = String.raw`#include <stdio.h>

int main(void) {
    // 在这里写你的代码
    
    return 0;
}`;

  App.views.practice = {
    render(root, params) {
      if (params && params[0]) {
        const p = (window.CALGO.problems || []).find(x => x.id === params[0]);
        if (p) return detail(root, p);
      }
      list(root);
    }
  };

  function list(root) {
    const S = { diff: "all", q: "" };
    const problems = window.CALGO.problems || [];
    const solvedCount = problems.filter(p => App.state.solved[p.id] && App.state.solved[p.id].done).length;

    root.innerHTML = `
      <section class="page practice">
        <div class="page-head">
          <h1>编程练习</h1>
          <p>按 C 语言与算法课程配套：先自己想，再看提示与题解</p>
          <div class="head-row">
            <div class="segmented" id="pDiff">
              ${[["all", "全部"], ["入门", "入门"], ["简单", "简单"], ["中等", "中等"], ["较难", "较难"]].map(([k, l]) => `<button data-d="${k}" class="${k === "all" ? "active" : ""}">${l}</button>`).join("")}
            </div>
            <div class="search-box">${icon("search")}<input class="input" id="pSearch" placeholder="搜索题目或标签…"></div>
            <span class="spacer"></span>
            <span class="chip chip-ok">已解决 ${solvedCount}/${problems.length}</span>
          </div>
        </div>
        <div class="problem-list" id="pList"></div>
      </section>`;
    const listEl = $("#pList", root);
    function paint() {
      let arr = problems.slice();
      if (S.diff !== "all") arr = arr.filter(p => p.difficulty === S.diff);
      if (S.q) {
        const q = S.q.toLowerCase();
        arr = arr.filter(p => p.title.toLowerCase().includes(q) || p.tags.some(t => t.toLowerCase().includes(q)));
      }
      if (!arr.length) { listEl.innerHTML = `<div class="card empty-state"><div class="empty-emoji">🔎</div><h3>没有找到题目</h3><p class="muted">换个关键词或分类试试</p></div>`; return; }
      listEl.innerHTML = arr.map(p => {
        const done = App.state.solved[p.id] && App.state.solved[p.id].done;
        return `<a class="card problem-card hover-lift ${done ? "done" : ""}" href="#/practice/${p.id}">
          <div class="problem-top">
            <span class="problem-id mono">${p.id.toUpperCase()}</span>
            <span class="chip ${p.difficulty === "入门" ? "chip-ok" : p.difficulty === "简单" ? "chip-accent" : p.difficulty === "中等" ? "chip-warn" : "chip-bad"}">${p.difficulty}</span>
            <span class="spacer"></span>
            ${done ? `<span class="problem-done">${icon("check")} 已解决</span>` : `<span class="problem-solved-mark">去做题 ${icon("arrow")}</span>`}
          </div>
          <h3>${h(p.title)}</h3>
          <p class="muted small">${h(p.desc)}</p>
          <div class="row-wrap">${p.tags.map(t => `<span class="chip">${h(t)}</span>`).join("")}</div>
        </a>`;
      }).join("");
    }
    $$("#pDiff button", root).forEach(b => b.addEventListener("click", () => {
      $$("#pDiff button", root).forEach(x => x.classList.toggle("active", x === b));
      S.diff = b.dataset.d; paint();
    }));
    $("#pSearch", root).addEventListener("input", e => { S.q = e.target.value.trim(); paint(); });
    paint();
  }

  function detail(root, p) {
    const drafts = loadDrafts();
    const S = { code: drafts[p.id] || p.starter || STARTER, out: null, running: false, showHint: false, showSol: false };

    root.innerHTML = `
      <section class="page practice-detail">
        <div class="detail-top">
          <a class="btn btn-ghost btn-sm" href="#/practice">${icon("arrow")} 返回题库</a>
          <span class="chip ${p.difficulty === "入门" ? "chip-ok" : p.difficulty === "简单" ? "chip-accent" : p.difficulty === "中等" ? "chip-warn" : "chip-bad"}">${p.difficulty}</span>
          <span class="spacer"></span>
          <span class="problem-id mono">${p.id.toUpperCase()}</span>
          <span class="chip ${App.state.solved[p.id] && App.state.solved[p.id].done ? "chip-ok" : ""}" id="solvedChip">${App.state.solved[p.id] && App.state.solved[p.id].done ? "已解决" : "未完成"}</span>
        </div>
        <div class="practice-layout">
          <div class="stack">
            <div class="card">
              <h1 class="problem-title">${h(p.title)}</h1>
              <div class="row-wrap" style="margin:10px 0 14px">${p.tags.map(t => `<span class="chip">${h(t)}</span>`).join("")}</div>
              <p class="blk-p">${h(p.desc)}</p>
              <div class="io-block">
                <div><b>输入格式</b><p>${h(p.input)}</p></div>
                <div><b>输出格式</b><p>${h(p.output)}</p></div>
              </div>
              <h4 class="sub-title">样例</h4>
              ${p.samples.map((s, i) => `
                <div class="sample-box">
                  <div class="sample-col"><span class="muted small">输入 #${i + 1}</span><pre>${h(s.in || "（无输入）")}</pre></div>
                  <div class="sample-col"><span class="muted small">输出 #${i + 1}</span><pre>${h(s.out)}</pre></div>
                </div>`).join("")}
              <div class="row" style="margin-top:14px;flex-wrap:wrap">
                <button class="btn btn-ghost btn-sm" id="hintBtn">${icon("spark")} ${S.showHint ? "收起提示" : "查看提示"}</button>
                <button class="btn btn-ghost btn-sm" id="solBtn">${icon("book")} ${S.showSol ? "收起题解" : "查看题解"}</button>
              </div>
              <div id="hintBox" class="${S.showHint ? "" : "hidden"} hint-box">
                <ul class="lesson-list">${p.hints.map(x => `<li>${h(x)}</li>`).join("")}</ul>
              </div>
              <div id="solBox" class="${S.showSol ? "" : "hidden"} sol-box">
                <div class="code-card">
                  <div class="code-head"><span class="code-dots"><i></i><i></i><i></i></span><span class="code-title">参考题解</span></div>
                  <pre class="code-body"><code>${App.highlightC(p.solution)}</code></pre>
                </div>
              </div>
            </div>
          </div>

          <div class="stack">
            <div class="card editor-card">
              <div class="card-head">
                <h3>代码编辑器</h3>
                <span class="spacer"></span>
                <span class="chip ${App.state.settings.judge.key ? "chip-ok" : ""}">${App.state.settings.judge.key ? "在线编译可用" : "未配置编译服务"}</span>
              </div>
              <textarea class="textarea code-input" id="codeInput" spellcheck="false">${h(S.code)}</textarea>
              <div class="row" style="margin-top:12px;flex-wrap:wrap">
                <button class="btn btn-primary" id="runBtn">${icon("play")} 运行样例</button>
                <button class="btn btn-ghost" id="resetBtn">重置代码</button>
                <span class="spacer"></span>
                <button class="btn btn-ghost" id="doneBtn">${icon("check")} 标记已解决</button>
              </div>
              <p class="muted small" style="margin-top:10px">运行需要在线编译服务（设置中配置 Judge0 API，首次运行会编译）。也可以复制代码到本地 Dev-C++ / VS Code 编译测试。</p>
              <div id="runResult"></div>
            </div>
            <div class="card">
              <div class="card-head"><h3>运行结果</h3></div>
              <div id="runOutput" class="muted small">还没有运行结果。点击「运行样例」使用第一组输入测试。</div>
            </div>
          </div>
        </div>
      </section>`;

    const ta = $("#codeInput", root);
    ta.addEventListener("input", () => { S.code = ta.value; drafts[p.id] = ta.value; saveDrafts(drafts); });
    $("#resetBtn", root).addEventListener("click", async () => {
      const ok = await App.confirmDialog("重置代码？", "将恢复为初始模板，当前代码会丢失。", "重置");
      if (!ok) return;
      ta.value = STARTER; S.code = STARTER; drafts[p.id] = STARTER; saveDrafts(drafts);
      $("#runOutput", root).innerHTML = `<span class="muted small">已重置代码。</span>`;
    });
    $("#hintBtn", root).addEventListener("click", () => {
      S.showHint = !S.showHint;
      $("#hintBox", root).classList.toggle("hidden", !S.showHint);
      $("#hintBtn", root).innerHTML = `${icon("spark")} ${S.showHint ? "收起提示" : "查看提示"}`;
    });
    $("#solBtn", root).addEventListener("click", () => {
      S.showSol = !S.showSol;
      $("#solBox", root).classList.toggle("hidden", !S.showSol);
      $("#solBtn", root).innerHTML = `${icon("book")} ${S.showSol ? "收起题解" : "查看题解"}`;
    });
    $("#doneBtn", root).addEventListener("click", () => {
      if (App.state.solved[p.id] && App.state.solved[p.id].done) { App.toast("这道题已经标记过了"); return; }
      App.state.solved[p.id] = { done: true, at: Date.now() };
      App.addXP(15);
      App.bumpDaily("problems", 1);
      App.save();
      $("#solvedChip", root).textContent = "已解决";
      $("#solvedChip", root).classList.add("chip-ok");
      App.toast("已标记为已解决，+15 XP", "ok");
    });

    $("#runBtn", root).addEventListener("click", async () => {
      if (S.running) return;
      const out = $("#runOutput", root);
      const sample = p.samples[0];
      const code = ta.value;
      S.code = code;
      if (!App.state.settings.judge.key) {
        out.innerHTML = `<div class="callout warn"><span class="callout-ico">⚠️</span><div><b>未配置在线编译服务</b><div>请到 <a href="#/settings">设置</a> 填写 Judge0 API（RapidAPI Key），或把代码复制到本地编译器运行，然后对照上方样例输出。</div></div></div>`;
        return;
      }
      S.running = true;
      const btn = $("#runBtn", root);
      btn.disabled = true; btn.innerHTML = `<span class="spin"></span> 编译运行中…`;
      out.innerHTML = `<span class="muted">正在提交到编译服务…</span>`;
      try {
        const res = await App.runC(code, sample.in || "");
        const status = res.status ? res.status.description : "未知状态";
        const ok = (res.status && res.status.id === 3) || (res.status && res.status.id === 4);
        const stdout = res.stdout || "";
        const expected = (sample.out || "").trim();
        const actual = stdout.trim();
        const pass = actual === expected;
        let html = `<div class="run-result">
          <div class="row" style="margin-bottom:10px">
            <span class="chip ${pass ? "chip-ok" : "chip-warn"}">${pass ? "✅ 与样例输出一致" : "⚠️ 输出与样例不一致"}</span>
            <span class="chip">${h(status)}</span>
            <span class="chip">${res.time ? res.time + "s" : ""}</span>
            <span class="chip">${res.memory ? Math.round(res.memory / 1024) + "KB" : ""}</span>
          </div>
          <div class="res-block"><b>你的输出</b><pre>${h(stdout || "（无输出）")}</pre></div>
          <div class="res-block"><b>期望输出</b><pre>${h(expected)}</pre></div>
          ${res.compile_output ? `<div class="res-block bad"><b>编译信息</b><pre>${h(res.compile_output)}</pre></div>` : ""}
          ${res.stderr ? `<div class="res-block bad"><b>错误输出</b><pre>${h(res.stderr)}</pre></div>` : ""}
        </div>`;
        out.innerHTML = html;
        if (pass && !(App.state.solved[p.id] && App.state.solved[p.id].done)) {
          App.toast("样例通过，可以点「标记已解决」", "ok");
        }
      } catch (e) {
        out.innerHTML = `<div class="callout warn"><span class="callout-ico">⚠️</span><div><b>运行失败</b><div>${h(e.message)}</div></div></div>`;
      } finally {
        S.running = false;
        btn.disabled = false;
        if ($("#runBtn", root)) $("#runBtn", root).innerHTML = `${icon("play")} 运行样例`;
      }
    });
  }
})();


/* ===== assets/js/views/quiz.js ===== */
/* 知识测验 */
(function () {
  const App = window.App;
  const { $, $$, icon, escapeHtml: h, shuffle } = App;

  function buildBank(mode) {
    const bank = [];
    const pushLesson = (track, chapters) => {
      chapters.forEach(ch => ch.lessons.forEach(l => (l.quiz || []).forEach(q => bank.push({
        q: q.q, o: q.o, a: q.a, e: q.e, src: `${App.TRACKS[track].name} · ${l.title}`
      }))));
    };
    if (mode === "c") pushLesson("c", window.CALGO.cChapters || []);
    else if (mode === "algo") pushLesson("algo", window.CALGO.aChapters || []);
    else {
      pushLesson("c", window.CALGO.cChapters || []);
      pushLesson("algo", window.CALGO.aChapters || []);
    }
    if (mode === "mixed") {
      (window.CALGO.extraQuiz || []).forEach(q => bank.push({ q: q.q, o: q.o, a: q.a, e: q.e, src: "综合测验" }));
    }
    return bank;
  }

  App.views.quiz = {
    render(root) {
      const S = { mode: "mixed", quiz: [], idx: 0, answered: false, picked: -1, right: 0, wrong: 0, started: false, results: [] };

      function intro() {
        S.started = false;
        const counts = { c: buildBank("c").length, algo: buildBank("algo").length, mixed: buildBank("mixed").length };
        root.innerHTML = `
          <section class="page quiz-page">
            <div class="page-head">
              <h1>知识测验</h1>
              <p>从课程随堂题与综合题中抽取，答错自动进入错题本</p>
            </div>
            <div class="card quiz-cover">
              <span class="eyebrow">QUIZ</span>
              <h2>选择测验范围</h2>
              <div class="quiz-modes">
                ${[["mixed", "综合测验", counts.mixed, "C 语言 + 算法全部题目"], ["c", "C 语言专项", counts.c, "变量、指针、内存、字符串等"], ["algo", "算法专项", counts.algo, "复杂度、排序、图论、DP 等"]].map(([k, t, n, d]) => `
                  <button class="quiz-mode ${S.mode === k ? "active" : ""}" data-m="${k}">
                    <b>${t}</b><small>${n} 道题 · ${d}</small>
                  </button>`).join("")}
              </div>
              <div class="row" style="margin-top:18px;flex-wrap:wrap">
                <label class="viz-input">题目数量
                  <select class="select" id="quizCount" style="width:110px">
                    <option value="10">10 题</option>
                    <option value="15">15 题</option>
                    <option value="20">20 题</option>
                  </select>
                </label>
              </div>
              <button class="btn btn-primary btn-lg" id="startQuiz" style="margin-top:18px">${icon("play")} 开始测验</button>
            </div>
            <div class="two-col">
              <div class="card">
                <div class="card-head"><h3>答题规则</h3></div>
                <ul class="lesson-list">
                  <li>每题四个选项，选完立刻显示对错与解析</li>
                  <li>答错的题会自动进入「错题本」，方便二刷</li>
                  <li>每答对一题 +2 XP，计入今日测验任务</li>
                </ul>
              </div>
              <div class="card">
                <div class="card-head"><h3>为什么先学再做</h3></div>
                <p class="muted small">测验用于检验理解，不适合代替学习。建议一节课程学完马上做本节的随堂题，再用这里做章节综合测试。</p>
              </div>
            </div>
          </section>`;
        $$(".quiz-mode", root).forEach(b => b.addEventListener("click", () => {
          $$(".quiz-mode", root).forEach(x => x.classList.toggle("active", x === b));
          S.mode = b.dataset.m;
        }));
        $("#startQuiz", root).addEventListener("click", () => {
          const n = Number($("#quizCount", root).value) || 10;
          const bank = buildBank(S.mode);
          S.quiz = shuffle(bank).slice(0, Math.min(n, bank.length));
          S.idx = 0; S.right = 0; S.wrong = 0; S.results = [];
          S.started = true;
          paintQuestion();
        });
      }

      function paintQuestion() {
        const q = S.quiz[S.idx];
        if (!q) return finish();
        S.answered = false; S.picked = -1;
        root.innerHTML = `
          <section class="page quiz-page">
            <div class="quiz-bar">
              <a class="btn btn-ghost btn-sm" href="#/quiz" id="quitQuiz">退出</a>
              <span class="bar"><i style="width:${(S.idx / S.quiz.length * 100).toFixed(1)}%"></i></span>
              <span class="mono">${S.idx + 1} / ${S.quiz.length}</span>
              <span class="chip chip-ok">✓ ${S.right}</span>
              <span class="chip chip-bad">✗ ${S.wrong}</span>
            </div>
            <div class="card quiz-card">
              <div class="quiz-src"><span class="chip">${h(q.src)}</span></div>
              <h2 class="quiz-q">${h(q.q).replace(/\n/g, "<br>")}</h2>
              <div class="opts quiz-opts">
                ${q.o.map((o, oi) => `<button class="opt" data-o="${oi}"><span class="opt-key">${"ABCD"[oi]}</span><span>${h(o)}</span></button>`).join("")}
              </div>
              <div id="quizFb"></div>
              <div class="quiz-foot" id="quizFoot"></div>
            </div>
          </section>`;
        $("#quitQuiz", root).addEventListener("click", () => intro());
        $$(".opt", root).forEach(btn => btn.addEventListener("click", () => answer(Number(btn.dataset.o))));
      }

      function answer(oi) {
        if (S.answered) return;
        S.answered = true; S.picked = oi;
        const q = S.quiz[S.idx];
        const ok = oi === q.a;
        if (ok) S.right++; else S.wrong++;
        S.results.push({ q: q.q, ok, your: q.o[oi], answer: q.o[q.a], explain: q.e, src: q.src });
        App.state.progress.quizTotal++;
        if (ok) { App.state.progress.quizRight++; App.addXP(2); }
        else App.addMistake({ type: "quiz", q: q.q, your: q.o[oi], answer: q.o[q.a], explain: q.e, src: q.src });
        App.bumpDaily("quiz", 1);
        App.save();
        $$(".opt", root).forEach(btn => {
          btn.disabled = true;
          const k = Number(btn.dataset.o);
          if (k === q.a) btn.classList.add("right");
          else if (k === oi) btn.classList.add("wrong");
        });
        $("#quizFb", root).innerHTML = `
          <div class="quiz-feedback ${ok ? "ok" : "bad"}">
            <b>${ok ? "✅ 回答正确" : "❌ 正确答案：" + h(q.o[q.a])}</b>
            <p>${h(q.e)}</p>
          </div>`;
        const last = S.idx === S.quiz.length - 1;
        $("#quizFoot", root).innerHTML = `<button class="btn btn-primary" id="nextQuiz">${last ? "查看结果" : "下一题"} ${icon("arrow")}</button>`;
        $("#nextQuiz", root).addEventListener("click", () => {
          if (last) finish(); else { S.idx++; paintQuestion(); }
        });
        // 更新顶部计数
        const chips = $$(".quiz-bar .chip", root);
        if (chips.length >= 2) { chips[0].textContent = "✓ " + S.right; chips[1].textContent = "✗ " + S.wrong; }
      }

      function finish() {
        const total = S.quiz.length;
        const pct = Math.round(S.right / Math.max(1, total) * 100);
        const wrongs = S.results.filter(r => !r.ok);
        App.state.history.quiz.unshift({ at: Date.now(), mode: S.mode, right: S.right, total });
        App.state.history.quiz = App.state.history.quiz.slice(0, 30);
        App.save();
        root.innerHTML = `
          <section class="page quiz-page">
            <div class="card quiz-result">
              <p class="eyebrow">QUIZ RESULT</p>
              <h1>测验完成</h1>
              <div class="quiz-score ${pct >= 80 ? "good" : pct >= 60 ? "mid" : "bad"}">
                <b>${S.right}</b><span>/ ${total}</span><small>正确率 ${pct}%</small>
              </div>
              <p class="muted">${pct >= 90 ? "非常棒！可以试试下一章或者去刷题。" : pct >= 70 ? "掌握得不错，把错题整理一下会更稳。" : "建议回看对应课程，然后重做错的题目。"}</p>
              ${wrongs.length ? `<div class="wrong-list">
                <h3>错题回顾（${wrongs.length}）</h3>
                ${wrongs.map(w => `<div class="wrong-item">
                  <p class="q-title">${h(w.q)}</p>
                  <div class="mi-answers">
                    <span class="mi-wrong"><b>你的答案</b>${h(w.your)}</span>
                    <span class="mi-right"><b>正确答案</b>${h(w.answer)}</span>
                  </div>
                  <div class="explain"><b>解析</b>${h(w.explain)}</div>
                </div>`).join("")}
              </div>` : `<div class="callout tip"><span class="callout-ico">🎉</span><div><b>全对！</b><div>没有错题，继续保持。</div></div></div>`}
              <div class="q-foot">
                <button class="btn btn-ghost" id="againQuiz">${icon("refresh")} 再来一组</button>
                <a class="btn btn-ghost" href="#/mistakes">查看错题本</a>
                <a class="btn btn-primary" href="#/home">返回总览 ${icon("arrow")}</a>
              </div>
            </div>
          </section>`;
        $("#againQuiz", root).addEventListener("click", intro);
      }

      intro();
    }
  };
})();


/* ===== assets/js/views/mistakes.js ===== */
/* 错题本 */
(function () {
  const App = window.App;
  const { $, $$, icon, escapeHtml: h } = App;

  App.views.mistakes = {
    render(root) {
      const S = { filter: "all" };

      root.innerHTML = `
        <section class="page mistakes">
          <div class="page-head">
            <h1>错题本 <span class="chip chip-bad" id="mCount">${App.state.mistakes.length}</span></h1>
            <p>所有做错的题自动收集到这里，复习一遍再移除，比刷新题更有用</p>
          </div>
          <div class="card toolbar">
            <div class="segmented" id="mfilter">
              <button data-f="all" class="active">全部</button>
              <button data-f="c">C 语言</button>
              <button data-f="algo">算法</button>
              <button data-f="extra">综合</button>
            </div>
            <span class="spacer"></span>
            <button class="btn btn-ghost btn-sm" id="clearAll">清空错题本</button>
          </div>
          <div id="mlist"></div>
        </section>`;

      const list = $("#mlist", root);
      function match(m) {
        if (S.filter === "all") return true;
        if (S.filter === "c") return (m.src || "").includes("C 语言");
        if (S.filter === "algo") return (m.src || "").includes("算法");
        return (m.src || "").includes("综合");
      }
      function paint() {
        const arr = App.state.mistakes.filter(match);
        $("#mCount", root).textContent = App.state.mistakes.length;
        if (!arr.length) {
          list.innerHTML = `<div class="card empty-state"><div class="empty-emoji">📕</div><h3>还没有错题</h3><p class="muted">去做几道随堂题或测验，做错的会自动收进来</p><a class="btn btn-primary" href="#/quiz" style="margin-top:14px">去测验</a></div>`;
          return;
        }
        list.innerHTML = `<div class="list-meta">共 ${arr.length} 道错题</div>
          <div class="mistake-list">
            ${arr.map(m => `
              <div class="card mistake-item">
                <div class="mi-head">
                  <span class="chip chip-warn">${h(m.type || "题目")}</span>
                  ${m.src ? `<span class="muted small">${h(m.src)}</span>` : ""}
                  <span class="spacer"></span>
                  ${m.count > 1 ? `<span class="chip chip-bad">错 ${m.count} 次</span>` : ""}
                  <span class="muted small">${App.relTime(m.at)}</span>
                </div>
                <p class="mi-q">${h(m.q).replace(/\n/g, "<br>")}</p>
                <div class="mi-answers">
                  <span class="mi-wrong"><b>你的答案</b>${h(m.your || "未作答")}</span>
                  <span class="mi-right"><b>正确答案</b>${h(m.answer || "")}</span>
                </div>
                ${m.explain ? `<div class="explain"><b>解析</b>${h(m.explain)}</div>` : ""}
                <div class="mi-foot">
                  <button class="btn btn-ghost btn-sm" data-act="review">${icon("refresh")} 自测</button>
                  <button class="btn btn-ghost btn-sm" data-act="remove">移除</button>
                </div>
              </div>`).join("")}
          </div>`;
        $$(".mistake-item", list).forEach((card, i) => {
          const item = arr[i];
          $('[data-act="review"]', card).addEventListener("click", () => {
            App.modal({
              title: "回想这道题",
              sub: item.src || "",
              body: `<p style="font-size:15px;line-height:1.8">${h(item.q)}</p>
                <div class="reveal-box hidden" id="rv">
                  <div class="mi-right" style="margin-top:14px"><b>正确答案</b>${h(item.answer)}</div>
                  ${item.explain ? `<div class="explain"><b>解析</b>${h(item.explain)}</div>` : ""}
                </div>`,
              actions: [
                { label: "显示答案", onclick: wrap => { $("#rv", wrap).classList.remove("hidden"); return false; } },
                { label: "已掌握，移除", kind: "primary", onclick: () => remove(item) }
              ]
            });
          });
          $('[data-act="remove"]', card).addEventListener("click", () => remove(item));
        });
      }
      function remove(item) {
        App.state.mistakes = App.state.mistakes.filter(x => x !== item);
        App.save();
        paint();
        App.updateNavBadges();
        App.toast("已从错题本移除", "ok");
      }
      $$("#mfilter button", root).forEach(b => b.addEventListener("click", () => {
        $$("#mfilter button", root).forEach(x => x.classList.toggle("active", x === b));
        S.filter = b.dataset.f; paint();
      }));
      $("#clearAll", root).addEventListener("click", async () => {
        if (!App.state.mistakes.length) return;
        const ok = await App.confirmDialog("清空错题本？", "所有错题记录将被删除。", "清空");
        if (!ok) return;
        App.state.mistakes = [];
        App.save();
        paint();
        App.updateNavBadges();
        App.toast("已清空", "ok");
      });
      paint();
    }
  };
})();


/* ===== assets/js/views/tutor.js ===== */
/* AI 助教 */
(function () {
  const App = window.App;
  const { $, $$, icon, escapeHtml: h } = App;

  const SUGGESTIONS = [
    "指针和数组有什么区别？",
    "为什么数组越界会崩溃？",
    "动态规划怎么入门？",
    "二分查找怎么写？",
    "链表怎么反转？",
    "给我一个学习路线"
  ];

  App.views.tutor = {
    render(root) {
      const S = { messages: [], typing: false };
      const remoteOn = App.state.settings.api.enabled && App.state.settings.api.key;

      root.innerHTML = `
        <section class="page tutor">
          <div class="page-head">
            <h1>AI 助教</h1>
            <p>编程概念、语法疑难、算法思路、学习规划，随时提问</p>
            <div class="head-row">
              <span class="chip ${remoteOn ? "chip-ok" : ""}">${remoteOn ? "已接入大模型" : "本地知识库模式"}</span>
              ${remoteOn ? "" : `<span class="muted small">在设置中填入 API Key 可获得更自由的对话</span>`}
              <span class="spacer"></span>
              <button class="btn btn-ghost btn-sm" id="clearChat">清空对话</button>
            </div>
          </div>
          <div class="card chat-card">
            <div class="chat-body" id="chatBody"></div>
            <div class="chat-suggest" id="suggest">
              ${SUGGESTIONS.map(s => `<button class="chip chip-btn">${s}</button>`).join("")}
            </div>
            <div class="chat-input">
              <textarea class="textarea" id="chatInput" rows="1" placeholder="输入你的问题，例如：指针为什么要初始化？"></textarea>
              <button class="btn btn-primary" id="sendBtn">${icon("arrow")}</button>
            </div>
            <p class="chat-foot">助教回答基于内置知识库与你的提问；接入大模型后可进行更自由的对话</p>
          </div>
        </section>`;

      const body = $("#chatBody", root);
      const input = $("#chatInput", root);

      function paint() {
        if (!S.messages.length) {
          body.innerHTML = `<div class="chat-welcome">
            <div class="cw-ico">${icon("tutor")}</div>
            <h3>你好，我是你的编程助教</h3>
            <p class="muted">可以问我 C 语言语法、指针与内存、数据结构、算法思路，或者直接让我给学习建议。</p>
          </div>`;
        } else {
          body.innerHTML = S.messages.map(m => `
            <div class="msg ${m.role}">
              ${m.role === "bot" ? `<div class="avatar bot-av">${icon("tutor")}</div>` : ""}
              <div class="bubble ${m.role === "bot" ? "md" : ""}">${m.role === "bot" ? App.md(m.text) : h(m.text).replace(/\n/g, "<br>")}</div>
            </div>`).join("");
        }
        if (S.typing) body.insertAdjacentHTML("beforeend", `<div class="msg bot"><div class="avatar bot-av">${icon("tutor")}</div><div class="bubble typing"><i></i><i></i><i></i></div></div>`);
        body.scrollTop = body.scrollHeight;
      }

      async function send(text) {
        const q = String(text || "").trim();
        if (!q || S.typing) return;
        S.messages.push({ role: "user", text: q });
        S.typing = true;
        input.value = "";
        autoGrow();
        paint();
        let replyText = "";
        try {
          if (remoteOn) {
            const hist = S.messages.slice(-8).map(m => ({ role: m.role === "user" ? "user" : "assistant", content: m.text }));
            replyText = await App.remoteChat([
              { role: "system", content: "你是中国学生学习 C 语言与算法的编程助教。用简体中文回答，条理清晰、给可执行建议，代码用 C 语言并加简短注释。回答控制在 400 字以内，可使用 Markdown 和代码块。" },
              ...hist
            ], { maxTokens: 900 });
          } else {
            await new Promise(r => setTimeout(r, 380));
            replyText = App.tutorReply(q) || "";
          }
        } catch (e) {
          replyText = "调用大模型失败：" + e.message + "\n\n已切回本地知识库，可以继续问我 C 语言或算法问题。";
        }
        if (!replyText) {
          replyText = "这个问题我暂时还没有收录 😅\n\n你可以试试问我：\n- **指针和数组有什么区别？**\n- **动态规划怎么入门？**\n- **二分查找怎么写？**\n- **链表怎么反转？**\n\n或者先看对应的课程章节，再来提问会更具体。";
        }
        S.typing = false;
        S.messages.push({ role: "bot", text: replyText });
        paint();
      }

      function autoGrow() { input.style.height = "auto"; input.style.height = Math.min(140, input.scrollHeight) + "px"; }
      input.addEventListener("input", autoGrow);
      input.addEventListener("keydown", e => {
        if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input.value); }
      });
      $("#sendBtn", root).addEventListener("click", () => send(input.value));
      $$("#suggest .chip-btn", root).forEach(b => b.addEventListener("click", () => send(b.textContent)));
      $("#clearChat", root).addEventListener("click", () => { S.messages = []; paint(); });
      paint();
      setTimeout(() => input.focus(), 100);
    }
  };
})();


/* ===== assets/js/views/settings.js ===== */
/* 设置 */
(function () {
  const App = window.App;
  const { $, $$, icon, escapeHtml: h } = App;

  App.views.settings = {
    render(root) {
      const s = App.state;
      root.innerHTML = `
        <section class="page settings">
          <div class="page-head">
            <h1>设置</h1>
            <p>所有数据保存在浏览器本地（localStorage），不会上传到任何服务器</p>
          </div>
          <div class="settings-grid">
            <div class="card">
              <div class="card-head"><h3>${icon("home")} 个人资料</h3></div>
              <div class="field">
                <label>昵称</label>
                <input class="input" id="sName" placeholder="怎么称呼你？" value="${h(s.profile.name)}">
              </div>
              <div class="grid grid-3" style="margin-top:14px">
                <div class="field">
                  <label>每日课程（节）</label>
                  <input class="input" type="number" min="1" max="10" id="sLessons" value="${s.profile.dailyLessons}">
                </div>
                <div class="field">
                  <label>每日练习（题）</label>
                  <input class="input" type="number" min="1" max="20" id="sProblems" value="${s.profile.dailyProblems}">
                </div>
                <div class="field">
                  <label>每日测验（题）</label>
                  <input class="input" type="number" min="1" max="100" id="sQuiz" value="${s.profile.dailyQuiz}">
                </div>
              </div>
            </div>

            <div class="card">
              <div class="card-head"><h3>${icon("visual")} 外观</h3></div>
              <div class="between">
                <div><b>主题</b><p class="muted small">深色更适合写代码</p></div>
                <div class="segmented" id="sTheme">
                  <button data-t="dark" class="${s.settings.theme === "dark" ? "active" : ""}">深色</button>
                  <button data-t="light" class="${s.settings.theme === "light" ? "active" : ""}">浅色</button>
                </div>
              </div>
              <p class="muted small" style="margin-top:16px">课程、代码与数据全部存储在你的浏览器里，换设备或清缓存会丢失，建议定期导出备份。</p>
            </div>

            <div class="card span-2">
              <div class="card-head">
                <h3>${icon("terminal")} 在线编译服务（Judge0，可选）</h3>
                <span class="spacer"></span>
                <span class="chip ${s.settings.judge.key ? "chip-ok" : ""}">${s.settings.judge.key ? "已配置" : "未配置"}</span>
              </div>
              <p class="muted small" style="margin-bottom:14px">
                「编程练习」的「运行样例」通过 Judge0 编译你的 C 代码。推荐在 RapidAPI 订阅免费 Judge0 CE 套餐，把 Key 填进来即可。
                不配置也能学习、看题解，只是不能在线运行代码。
              </p>
              <div class="grid grid-2">
                <div class="field">
                  <label>Judge0 Base URL</label>
                  <input class="input" id="jBase" value="${h(s.settings.judge.base)}" placeholder="https://judge0-ce.p.rapidapi.com">
                </div>
                <div class="field">
                  <label>RapidAPI Host</label>
                  <input class="input" id="jHost" value="${h(s.settings.judge.host)}" placeholder="judge0-ce.p.rapidapi.com">
                </div>
              </div>
              <div class="grid grid-2" style="margin-top:14px">
                <div class="field">
                  <label>RapidAPI Key</label>
                  <input class="input" id="jKey" type="password" value="${h(s.settings.judge.key)}" placeholder="在 RapidAPI 后台获取">
                </div>
                <div class="field">
                  <label>语言 ID（C GCC 默认 50）</label>
                  <input class="input" id="jLang" type="number" value="${s.settings.judge.lang}">
                </div>
              </div>
              <div class="row" style="margin-top:14px;flex-wrap:wrap">
                <button class="btn btn-primary btn-sm" id="saveJudge">保存编译配置</button>
                <button class="btn btn-ghost btn-sm" id="testJudge">测试编译</button>
                <span class="muted small">测试会编译一个 Hello 程序，首次可能较慢</span>
              </div>
              <div id="judgeResult" class="api-result"></div>
            </div>

            <div class="card span-2">
              <div class="card-head">
                <h3>${icon("tutor")} AI 接口（可选）</h3>
                <span class="spacer"></span>
                <span class="chip ${s.settings.api.enabled && s.settings.api.key ? "chip-ok" : ""}">${s.settings.api.enabled && s.settings.api.key ? "已启用" : "未启用"}</span>
              </div>
              <p class="muted small" style="margin-bottom:14px">不填也能用：助教内置知识库、课程内容、评分与练习全部本地可用。填入任意 OpenAI 兼容接口后，助教对话更自由。</p>
              <div class="grid grid-2">
                <div class="field">
                  <label>Base URL</label>
                  <input class="input" id="aBase" value="${h(s.settings.api.base)}" placeholder="https://api.openai.com/v1">
                </div>
                <div class="field">
                  <label>模型</label>
                  <input class="input" id="aModel" value="${h(s.settings.api.model)}" placeholder="gpt-4o-mini">
                </div>
              </div>
              <div class="field" style="margin-top:14px">
                <label>API Key</label>
                <input class="input" id="aKey" type="password" value="${h(s.settings.api.key)}" placeholder="sk-...">
              </div>
              <div class="row" style="margin-top:14px;flex-wrap:wrap">
                <label class="switch"><input type="checkbox" id="aEnable" ${s.settings.api.enabled ? "checked" : ""}><span></span>启用大模型</label>
                <span class="spacer"></span>
                <button class="btn btn-ghost btn-sm" id="testApi">测试连接</button>
                <button class="btn btn-primary btn-sm" id="saveApi">保存</button>
              </div>
              <div id="apiResult" class="api-result"></div>
            </div>

            <div class="card">
              <div class="card-head"><h3>${icon("book")} 数据管理</h3></div>
              <div class="stat-line"><span>已完成课程</span><b>${Object.keys(s.progress.lessons).length}</b></div>
              <div class="stat-line"><span>已解决练习</span><b>${Object.keys(s.solved).filter(k => s.solved[k].done).length}</b></div>
              <div class="stat-line"><span>错题数量</span><b>${s.mistakes.length}</b></div>
              <div class="stat-line"><span>测验历史</span><b>${s.history.quiz.length}</b></div>
              <div class="row" style="margin-top:16px;flex-wrap:wrap">
                <button class="btn btn-ghost btn-sm" id="exportData">导出备份</button>
                <button class="btn btn-ghost btn-sm" id="importData">导入备份</button>
                <input type="file" id="importFile" accept="application/json" class="hidden">
              </div>
              <div style="margin-top:12px">
                <button class="btn btn-danger btn-sm" id="resetData">重置全部数据</button>
              </div>
            </div>

            <div class="card">
              <div class="card-head"><h3>${icon("clock")} 关于</h3></div>
              <p class="muted small">
                C/Algo Lab · C 语言与算法系统学习站<br>
                纯前端本地应用，零依赖，可离线使用（在线编译与 AI 接口除外）。<br>
                内容：C 语言 9 章 26 节、算法 8 章 20 节、16 道编程练习、80+ 道测验题。<br>
                所有学习数据仅保存在本机浏览器。
              </p>
              <div class="row" style="margin-top:12px">
                <span class="chip">v1.0</span><span class="chip">离线可用</span><span class="chip">无账号</span>
              </div>
            </div>
          </div>
        </section>`;

      $("#sName", root).addEventListener("input", e => { s.profile.name = e.target.value; App.save(); });
      const bindNum = (id, key, min, max) => $(id, root).addEventListener("change", e => {
        s.profile[key] = App.clamp(Number(e.target.value) || min, min, max);
        App.save(); App.toast("已保存", "ok");
      });
      bindNum("#sLessons", "dailyLessons", 1, 10);
      bindNum("#sProblems", "dailyProblems", 1, 20);
      bindNum("#sQuiz", "dailyQuiz", 1, 100);

      $$("#sTheme button", root).forEach(b => b.addEventListener("click", () => {
        $$("#sTheme button", root).forEach(x => x.classList.toggle("active", x === b));
        s.settings.theme = b.dataset.t; App.save(); App.applyTheme();
      }));

      // Judge0
      function readJudge() {
        s.settings.judge.base = $("#jBase", root).value.trim() || "https://judge0-ce.p.rapidapi.com";
        s.settings.judge.host = $("#jHost", root).value.trim() || "judge0-ce.p.rapidapi.com";
        s.settings.judge.key = $("#jKey", root).value.trim();
        s.settings.judge.lang = Number($("#jLang", root).value) || 50;
        App.save();
      }
      $("#saveJudge", root).addEventListener("click", () => { readJudge(); App.toast("编译配置已保存", "ok"); });
      $("#testJudge", root).addEventListener("click", async () => {
        readJudge();
        const box = $("#judgeResult", root);
        if (!s.settings.judge.key) { box.innerHTML = `<span class="bad-text">请先填写 RapidAPI Key</span>`; return; }
        box.innerHTML = `<span class="muted">正在编译测试…</span>`;
        try {
          const res = await App.runC('#include <stdio.h>\nint main(void){printf("Hello C!\\n");return 0;}', "");
          const out = (res.stdout || "").trim();
          const err = res.compile_output || res.stderr || "";
          box.innerHTML = `<span class="${out === "Hello C!" ? "ok-text" : "bad-text"}">${out === "Hello C!" ? "连接成功，输出：" + h(out) : "返回结果：" + h(out || (res.status ? res.status.description : "未知"))}</span>${err ? `<pre class="inline-pre">${h(err)}</pre>` : ""}`;
        } catch (e) {
          box.innerHTML = `<span class="bad-text">测试失败：${h(e.message)}</span>`;
        }
      });

      // AI
      $("#saveApi", root).addEventListener("click", () => {
        s.settings.api.base = $("#aBase", root).value.trim() || "https://api.openai.com/v1";
        s.settings.api.model = $("#aModel", root).value.trim() || "gpt-4o-mini";
        s.settings.api.key = $("#aKey", root).value.trim();
        s.settings.api.enabled = $("#aEnable", root).checked;
        App.save(); App.toast("已保存", "ok");
      });
      $("#testApi", root).addEventListener("click", async () => {
        const box = $("#apiResult", root);
        s.settings.api.base = $("#aBase", root).value.trim();
        s.settings.api.model = $("#aModel", root).value.trim();
        s.settings.api.key = $("#aKey", root).value.trim();
        s.settings.api.enabled = true;
        App.save();
        if (!s.settings.api.key) { box.innerHTML = `<span class="bad-text">请先填写 API Key</span>`; return; }
        box.innerHTML = `<span class="muted">正在连接…</span>`;
        try {
          const r = await App.remoteChat([{ role: "user", content: "回复 OK 两个字母即可" }], { maxTokens: 10 });
          box.innerHTML = `<span class="ok-text">连接成功：${h((r || "").slice(0, 40))}</span>`;
        } catch (e) {
          box.innerHTML = `<span class="bad-text">连接失败：${h(e.message)}</span>`;
        }
      });

      // 数据
      $("#exportData", root).addEventListener("click", () => {
        const blob = new Blob([JSON.stringify(App.state, null, 2)], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `calgo-backup-${App.todayKey()}.json`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 3000);
      });
      $("#importData", root).addEventListener("click", () => $("#importFile", root).click());
      $("#importFile", root).addEventListener("change", e => {
        const f = e.target.files[0];
        if (!f) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const data = JSON.parse(reader.result);
            if (!data || typeof data !== "object") throw new Error("格式不对");
            localStorage.setItem("calgo.v1", JSON.stringify(data));
            App.toast("导入成功，即将刷新", "ok");
            setTimeout(() => location.reload(), 700);
          } catch (err) { App.toast("导入失败：" + err.message, "bad"); }
        };
        reader.readAsText(f);
      });
      $("#resetData", root).addEventListener("click", async () => {
        const ok = await App.confirmDialog("重置全部数据？", "学习记录、错题、历史都会清空，且无法恢复。", "确认重置");
        if (!ok) return;
        localStorage.removeItem("calgo.v1");
        location.reload();
      });
    }
  };
})();


/* ===== assets/js/main.js ===== */
/* 启动：错误捕获 · 演示数据 · 初始化 */
(function () {
  const KEY = "calgo.v1";
  const params = new URLSearchParams(location.search);

  window.__ERRS__ = [];
  function showError(msg) {
    window.__ERRS__.push(msg);
    let bar = document.getElementById("js-error-bar");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "js-error-bar";
      bar.style.cssText = "position:fixed;left:0;right:0;top:0;z-index:9999;background:#b91c1c;color:#fff;font:12px/1.5 monospace;padding:8px 14px;white-space:pre-wrap";
      document.body.appendChild(bar);
    }
    bar.textContent += "JS ERROR: " + msg + "\n";
  }
  window.addEventListener("error", e => {
    if (e && e.message) showError(e.message + (e.filename ? ` (${e.filename.split("/").pop()}:${e.lineno})` : ""));
    else if (e && e.target && e.target.tagName) showError("资源加载失败: " + (e.target.src || e.target.href || e.target.tagName));
  }, true);
  window.addEventListener("unhandledrejection", e => {
    showError("Promise: " + ((e.reason && e.reason.message) || e.reason));
  });

  function localKey(d) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }

  function seedDemo() {
    const now = Date.now(), day = 86400000;
    const today = new Date();
    const log = {};
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today); d.setDate(d.getDate() - i);
      log[localKey(d)] = {
        lessons: [2, 1, 2, 0, 1, 2, 1][6 - i],
        problems: [1, 1, 0, 0, 1, 1, 1][6 - i],
        quiz: [6, 4, 8, 0, 5, 7, 3][6 - i],
        minutes: [40, 30, 45, 0, 25, 50, 30][6 - i]
      };
    }
    const lessons = {};
    ["c1-1", "c1-2", "c1-3", "c2-1", "c2-2", "a1-1", "a2-1", "a3-1"].forEach((id, i) => {
      lessons[id] = { at: now - (8 - i) * day };
    });
    const solved = {};
    ["p1", "p2", "p3", "p4", "p6"].forEach((id, i) => { solved[id] = { done: true, at: now - (5 - i) * day }; });
    const demo = {
      version: 1,
      profile: { name: "小明", dailyLessons: 1, dailyProblems: 1, dailyQuiz: 10 },
      xp: 560,
      streak: { days: 6, last: localKey(today), best: 9 },
      progress: { lessons, quizRight: 23, quizTotal: 30 },
      daily: { date: localKey(today), lessons: 1, problems: 1, quiz: 3 },
      dailyLog: log,
      solved,
      mistakes: [
        { type: "quiz", q: "以下哪个变量名是合法的？", your: "2nd_value", answer: "max_score", explain: "不能以数字开头、不能含空格、不能使用关键字；max_score 合法。", src: "C 语言 · 变量与基本数据类型", count: 2, at: now - day },
        { type: "quiz", q: "表达式 (0 && x++) 执行后，x 的值会怎样变化？", your: "加 1", answer: "不变", explain: "&& 左边为 0（假），短路求值使右边不执行，所以 x 不变。", src: "C 语言 · 关系、逻辑与短路求值", count: 1, at: now - 2 * day },
        { type: "quiz", q: "0/1 背包使用一维数组时，内层循环 j 应该？", your: "从小到大正序", answer: "从大到小倒序", explain: "倒序保证计算 dp[j] 时 dp[j-w] 还是上一轮的值，避免物品重复选择。", src: "算法 · 动态规划入门：0/1 背包", count: 1, at: now - 3 * day }
      ],
      history: { quiz: [{ at: now - day, mode: "mixed", right: 8, total: 10 }] },
      settings: {
        theme: "dark",
        judge: { base: "https://judge0-ce.p.rapidapi.com", key: "", host: "judge0-ce.p.rapidapi.com", lang: 50 },
        api: { enabled: false, base: "https://api.openai.com/v1", key: "", model: "gpt-4o-mini" }
      }
    };
    localStorage.setItem(KEY, JSON.stringify(demo));
  }

  if (params.get("demo") === "1" && !localStorage.getItem(KEY)) {
    try { seedDemo(); } catch (e) { console.warn("demo seed failed", e); }
  }

  if (window.App && typeof App.init === "function") {
    App.init();
    if (params.get("demo") === "1") setTimeout(() => App.toast("演示数据已加载，可在设置中重置", "ok"), 600);
  } else {
    showError("App 初始化失败：core.js 未正确加载");
  }
})();
