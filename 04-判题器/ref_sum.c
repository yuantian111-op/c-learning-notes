#include <stdio.h>

int main() {
    int T;
    scanf("%d", &T);                    // T 组测试实例

    for (int t = 1; t <= T; t++) {
        int n;
        scanf("%d", &n);                // 这组有几个数

        long long sum = 0;              // ★ 累加锅，每组开始时必须清 0！
        for (int i = 1; i <= n; i++) {
            int x;
            scanf("%d", &x);
            sum += x;                   // 读到就扔进锅
        }

        printf("%lld\n", sum);
    }
    return 0;
}
