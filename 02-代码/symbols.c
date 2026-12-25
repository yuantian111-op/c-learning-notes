#include <stdio.h>
int main() {int n;
    printf("请输入一个整数：");
    scanf("%d",&n);
    if(n%2==0){
        printf("是偶数！\n");
    }else{printf("是奇数！\n");}
    return 0;
}
