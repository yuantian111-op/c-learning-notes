#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);

    for (int i = 1; i <= n; i++) {
        char s[20];
        scanf("%19s", s);
        printf("%.4s-%.2s-%.2s\n", s + 6, s + 10, s + 12);
    }

    return 0;
}
