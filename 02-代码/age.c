#include <stdio.h>
int main() {int n;
    printf("请输入一个整数：");
    scanf("%d",&n);
    if(n<=6){
        printf("是儿童！\n");
    }else if(n>=7&&n<=17){printf("是少年！\n");}
    else if(n>=18&&n<=59){printf("是青年!\n");}
    else if(n>=60){printf("是老年人\n");}
    return 0;
}
