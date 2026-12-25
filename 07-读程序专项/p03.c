#include <stdio.h>
int main(){ int x[]={10,20,30}; int *p=x; printf("%d ",*p++); printf("%d ",*p); printf("%d ",++*p); printf("%d\n",*p); return 0; }