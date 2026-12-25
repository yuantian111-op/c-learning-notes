#include <stdio.h>
int main(){ int a[5]={6,7,8,9,10}; int *p=a; *(p+3)+=3; printf("%d,%d\n",*p,*(p+3)); return 0; }