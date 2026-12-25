#include <stdio.h>
#include <math.h>

int main() {
    double x1, y1, x2, y2;

    while (scanf("%lf %lf %lf %lf", &x1, &y1, &x2, &y2) == 4) {
        double dx = x1 - x2;
        double dy = y1 - y2;
        double d = sqrt(dx * dx + dy * dy);
        printf("%.2f\n", d);
    }

    return 0;
}
