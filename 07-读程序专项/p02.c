#include <stdio.h>
int main(){ int a[4]={1,2,3,4}; int *p=a; p=p+2; printf("%d %d\n",*p,*(p-1)); return 0; }