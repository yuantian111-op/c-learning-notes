#include <stdio.h>
int main() {
    int ages[4] = {5, 12, 30, 70};
    int i, n;
    for (i = 0; i < 4; i++) {
        n = ages[i];
        printf("年龄 %d:", n);
        if (n <= 6) {
            printf("儿童\n");
        } else if (7 <= n <= 17) {
            printf("少年\n");
        } else if (18 <= n <= 59) {
            printf("青年\n");
        } else if (n >= 60) {
            printf("老年\n");
        }
    }
    return 0;
}
