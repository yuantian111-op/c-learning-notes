#include <stdio.h>

int main() {
    int t;
    scanf("%d", &t);

    for (int i = 1; i <= t; i++) {
        int n;
        scanf("%d", &n);

        for (int x = 1; x <= n; x++) {
            if (x % 7 == 0) {
                printf("%d ", x);
            } else if (x % 10 == 7 || x / 10 % 10 == 7 || x / 100 % 10 == 7 ||
                       x / 1000 % 10 == 7 || x / 10000 % 10 == 7) {
                printf("%d ", x);
            }
        }

        printf("\n");
    }

    return 0;
}
