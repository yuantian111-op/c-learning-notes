#include <stdio.h>

int isPrime(int n) {
    if (n <= 1) return 0;
    for (int i = 2; (long long)i * i <= n; i++)
        if (n % i == 0) return 0;
    return 1;
}

int main() {
    int t[] = {1, 2, 3, 4, 9, 11, 17, 25, 97, 100, 121, 169};
    int m = sizeof(t) / sizeof(t[0]);
    for (int i = 0; i < m; i++)
        printf("%d -> %s\n", t[i], isPrime(t[i]) ? "是素数" : "不是");
    return 0;
}
