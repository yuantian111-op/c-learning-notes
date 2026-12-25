#include <stdio.h>
int main(){ int a[5]={1,2,3,4,5}; int *p=a+1; printf("%d %d\n",*p,p[2]); return 0; }