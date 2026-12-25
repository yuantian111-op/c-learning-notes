#include <stdio.h>
int main() {
    int score;
    printf("请输入你的成绩:");
    scanf("%d", &score);

    if (score >= 60) {
        printf("及格啦!好棒!🎉\n");
    } else {
        printf("没及格,没关系,下次一定行!💪\n");
    }
    return 0;
}
