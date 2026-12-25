#include <stdio.h>
#include <string.h>
int f(int n) { return n * 2; }
int main() {
    int a[5] = {3, 1, 4, 1, 5}, max = a[0];
    for (int i = 1; i < 5; i++) if (a[i] > max) max = a[i];
    printf("擂台法 max = %d\n", max);
    char s[] = "abc";
    printf("strlen(abc) = %d\n", (int)strlen(s));
    int m[2][3] = {{1,2,3},{4,5,6}};
    printf("m[1][2] = %d\n", m[1][2]);
    printf("f(3)+1 = %d\n", f(3) + 1);
    char ch = 'B';
    printf("ch+32 = %c, ch = %d\n", ch + 32, ch);
    return 0;
}
