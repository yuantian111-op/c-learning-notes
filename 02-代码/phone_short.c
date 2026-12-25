#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);

    for (int i = 1; i <= n; i++) {
        char s[20];
        scanf("%11s", s);
        printf("6%s\n", s + 6);
    }

    return 0;
}
