#include <stdio.h>

int main() {
    /* 埃氏筛的常见优化：内层从 i*i 开始 */
    int N = 100, comp[101] = {0}, cnt = 0;
    for (int i = 2; (long long)i * i <= N; i++)
        if (!comp[i])
            for (int j = i * i; j <= N; j += i) comp[j] = 1;

    printf("1~100 素数(筛法 i*i 版): ");
    for (int i = 2; i <= N; i++) if (!comp[i]) { printf("%d ", i); cnt++; }
    printf("\n共 %d 个\n\n", cnt);

    /* 分解质因数：90 = 2 3 3 5 */
    int x = 90;
    printf("90 的质因数: ");
    int y = x;
    for (int i = 2; (long long)i * i <= y; i++) {
        while (y % i == 0) { printf("%d ", i); y /= i; }
    }
    if (y > 1) printf("%d", y);
    printf("\n");

    int z = 97;
    printf("97 的质因数: ");
    int w = z;
    for (int i = 2; (long long)i * i <= w; i++)
        while (w % i == 0) { printf("%d ", i); w /= i; }
    if (w > 1) printf("%d", w);
    printf("\n");
    return 0;
}
