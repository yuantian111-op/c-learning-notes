#include <stdio.h>

int main() {
    int n;

    while (scanf("%d", &n) == 1 && n != 0) {
        int neg = 0, zero = 0, pos = 0;

        for (int i = 1; i <= n; i++) {
            double x;
            scanf("%lf", &x);

            if (x < 0) {
                neg++;
            } else if (x == 0) {
                zero++;
            } else {
                pos++;
            }
        }

        printf("%d %d %d\n", neg, zero, pos);
    }

    return 0;
}
