#include <stdio.h>
void f(int *p){ *p = *p + 10; }
int main(){ int a=1; int *q=&a; f(q); printf("%d\n",a); return 0; }