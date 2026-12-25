#include <stdio.h>
int main() {
    int a[3] = {1, -3, 25};
    printf("右对齐 %%4d : ");
    for (int i = 0; i < 3; i++) printf("[%4d]", a[i]);
    printf("\n");
    printf("左对齐 %%-4d: ");
    for (int i = 0; i < 3; i++) printf("[%-4d]", a[i]);
    printf("\n");
    return 0;
}
