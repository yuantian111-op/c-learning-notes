#include <stdio.h>

/* 写法一：朴素试除，从 2 试到 n-1 */
int isPrime1(int n) {
    if (n <= 1) return 0;
    for (int i = 2; i < n; i++)
        if (n % i == 0) return 0;
    return 1;
}

/* 写法二：只试到 sqrt(n)（推荐） */
int isPrime2(int n) {
    if (n <= 1) return 0;
    for (int i = 2; (long long)i * i <= n; i++)
        if (n % i == 0) return 0;
    return 1;
}

/* 写法三：埃氏筛，一次筛出 1~N 的所有素数 */
int main() {
    int bad = 0;
    for (int n = 1; n <= 10000; n++)
        if (isPrime1(n) != isPrime2(n)) { bad++; printf("不一致: %d\n", n); }
    printf("写法一 vs 写法二 在 1~10000 上：%s\n", bad == 0 ? "完全一致 ✅" : "有分歧");

    int cnt = 0;
    printf("1~100 的素数: ");
    for (int n = 1; n <= 100; n++)
        if (isPrime2(n)) { printf("%d ", n); cnt++; }
    printf("\n共 %d 个\n", cnt);

    /* 埃氏筛对照 */
    int N = 100, sieve[101] = {0}, c2 = 0;
    for (int i = 2; i <= N; i++) {
        if (!sieve[i]) {
            c2++;
            for (int j = i * 2; j <= N; j += i) sieve[j] = 1;
        }
    }
    printf("埃氏筛 1~100 共 %d 个：%s\n", c2, c2 == cnt ? "与试除法一致 ✅" : "不一致");

    printf("\n单点测试: ");
    int t[] = {1, 2, 3, 4, 9, 11, 17, 25, 97, 100, 1};
    for (int i = 0; t[i] != 1; i++) printf("%d->%s  ", t[i], isPrime2(t[i]) ? "是" : "不是");
    printf("\n");
    return 0;
}
