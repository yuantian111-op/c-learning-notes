#include <stdio.h>

int main() {
    int n;

    while (scanf("%d", &n) == 1) {
        long long product = 1;

        for (int i = 1; i <= n; i++) {
            int x;
            scanf("%d", &x);

            if (x % 2 != 0) {
                product = product * x;
            }
        }

        printf("%lld\n", product);
    }

    return 0;
}
