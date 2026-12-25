/* 空心菱形（星星图案）
   输入 4 输出：
      *
     * *
    *   *
   *     *
    *   *
     * *
      *
*/
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);   // 上半部的层数，例如输入 4

    /* ① 上半部分：从顶点一路变宽，直到最宽那行（i = n） */
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n - i; j++) {
            printf(" ");            // 每行前面的空格：越往下越少
        }

        if (i == 1) {
            printf("*");            // 顶点：只有一颗星，没有肚子
        } else {
            printf("*");            // 左墙
            for (int j = 1; j <= 2 * i - 3; j++) {
                printf(" ");        // 空心肚子：2*i-3 个空格
            }
            printf("*");            // 右墙
        }

        printf("\n");
    }

    /* ② 下半部分：把上半部分倒过来再走一遍（最宽那行不重复） */
    for (int i = n - 1; i >= 1; i--) {
        for (int j = 1; j <= n - i; j++) {
            printf(" ");
        }

        if (i == 1) {
            printf("*");            // 底尖
        } else {
            printf("*");
            for (int j = 1; j <= 2 * i - 3; j++) {
                printf(" ");
            }
            printf("*");
        }

        printf("\n");
    }

    return 0;
}
