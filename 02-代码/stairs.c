#include <stdio.h>

int main() {
    long long f[41];
    f[1] = 1;
    f[2] = 2;
    for (int i = 3; i <= 40; i++) {
        f[i] = f[i - 1] + f[i - 2];
    }

    int n;
    while (scanf("%d", &n) == 1 && n != 0) {
        printf("%lld\n", f[n]);
    }

    return 0;
}
