#include <stdio.h>

int main() {
    int T;
    scanf("%d", &T);

    for (int t = 1; t <= T; t++) {
        int n;
        scanf("%d", &n);

        long long sum = 0;

        for (int i = 1; i <= n; i++) {
            int x;
            scanf("%d", &x);
            sum = sum + x;
        }

        printf("%lld\n", sum);
    }

    return 0;
}
