#include <stdio.h>
int main() {
    int ages[10] = {0, 6, 7, 17, 18, 30, 59, 60, 70, 100};
    int i, n;
    for (i = 0; i < 10; i++) {
        n = ages[i];
        printf("年龄 %3d:", n);
        if (n <= 6) {
            printf("儿童\n");
        } else if (n >= 7 && n <= 17) {
            printf("少年\n");
        } else if (n >= 18 && n <= 59) {
            printf("青年\n");
        } else if (n >= 60) {
            printf("老年\n");
        }
    }
    return 0;
}
