#include <stdio.h>
int main()
{double a;
a=3.14159;
	int b;
	printf("请输入圆的半径:");
	scanf("%d",&b);
	double sum;
	sum=a*b*b;
	printf("圆的面积是%2f\n",sum);
	
	
	return 0;
}
