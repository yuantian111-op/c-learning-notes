#include <stdio.h>
int main(){ int x=1,y=2,z=3; int *arr[3]={&x,&y,&z}; printf("%d %d %d\n",*arr[0],*arr[1],*arr[2]); return 0; }