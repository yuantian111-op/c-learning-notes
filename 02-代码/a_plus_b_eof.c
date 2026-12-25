#include <stdio.h>

int main() {
    int a, b;

    /* EOF 型：不知道有几组，一直读到"读不出数"为止
       scanf 的返回值 = 这次成功给几个变量装上了值
         2      -> 成功读到两个数，继续
         0      -> 遇到了不是数字的东西（格式不对）
         EOF(-1)-> 后面什么都没有了（文件结束）
       所以写 == 2：读不到两个数就停下来。 */
    while (scanf("%d %d", &a, &b) == 2) {
        printf("%lld\n", (long long)a + b);
    }

    return 0;
}
