#include <stdio.h>
int main(){ int s=0; for(int i=1;i<=5;i++){ if(i==3) continue; if(i==5) break; s+=i; } printf("%d\n",s); return 0; }