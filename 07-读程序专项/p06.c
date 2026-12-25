#include <stdio.h>
void swap(int *p,int *q){ int t=*p; *p=*q; *q=t; }
int main(){ int x=3,y=8; swap(&x,&y); printf("%d %d\n",x,y); return 0; }