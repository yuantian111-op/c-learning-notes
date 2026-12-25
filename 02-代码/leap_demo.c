#include <stdio.h>
int main() {
    int years[6] = {2000, 1900, 2024, 2023, 2100, 2400};
    int i, year;
    for (i = 0; i < 6; i++) {
        year = years[i];
        if ((year % 4 == 0 && year % 100 != 0) || year % 400 == 0) {
            printf("%d 年:闰年!2月有29天 🌸\n", year);
        } else {
            printf("%d 年:平年,2月只有28天 🍂\n", year);
        }
    }
    return 0;
}
