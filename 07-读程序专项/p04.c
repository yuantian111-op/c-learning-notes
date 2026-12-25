#include <stdio.h>
int main(){ int a=5; int *p=&a; printf("%d ",(*p)++); printf("%d ",a); printf("%d\n",++*p); return 0; }