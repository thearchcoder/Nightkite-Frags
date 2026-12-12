#donotrun
// PG-bulb
// M3Formulas/PG-bulb.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=5, DEOPTION=4, DESCALE=1, SIPOWER=2
// Parameters
//   Double   w add               default 0
//   Integer  IntPower (2 to 16)  default 8
//   Integer  Old angles          default 1
// Has a loop
//
// Description:
//
// This formula comes from Pseudogenius:
// http://www.fractalforums.com/3d-fractal-generation/a-different-3d-mandelbrot/
// It is a midway between Mandelbulb and "squarry" quaternions
// I generalized it for any int power as follows. (here ax = a*x and so on)
//
// a=x, b=y, c=z, d=w+wadd, i=power-1
// (if power is not in range I force i=7 to avoid loop troubles!!!)
// if oldangles = ON
// // angles never change = we will use always Cx & Cy as the reference!
// // this mode looks more interesting!
//       costheta=(Cx^2-Cy^2)/(Cx^2+Cy^2);
//       sintheta=(2*Cx*Cy)/(Cx^2+Cy^2);
// else
// // angles change at every function call
// // more fuzzy
//       costheta=(a^2-b^2)/(a^2+b^2);
//       sintheta=(2*a*b)/(a^2+b^2);
// endif
// do
//       a'=ax-by-costheta*(cz)+sintheta*(cw+zd)+costheta*(dw);
//       b'=ay+bx-sintheta*(cz)-costheta*(cw+zd)+sintheta*(dw);
//       c'=az+xc-bw-yd;
//       d'=aw+xd+bz+yc;
//       (now copy a' in a ...)
//       i=i-1;
// until i>0;
// x=a+Cx, y=b+Cy, z=c+Cz, w=d+Cw

#group PG-bulb
// w add
uniform float w_add; slider[-2,0,2]
// IntPower (2 to 16)
uniform int IntPower_2_to_16; slider[0,8,16]
// Old angles
uniform int Old_angles; slider[0,1,10]
#group default

void mb3d_pg_bulb_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float x0 = x;
	float y0 = y;
	float z0 = z;
	bool t1 = Old_angles == 0;
	float xx = x0 * x0;
	float yy = y0 * y0;
	float rxy2 = xx + yy;
	float t2 = it.J1 * it.J1;
	float t3 = it.J2 * it.J2;
	float t4 = t2 + t3;
	float t5 = t1 ? (xx - yy) / rxy2 : (t2 - t3) / t4;
	float t6 = t1 ? x0 * y0 / rxy2 : it.J1 * it.J2 / t4;
	float tmp36 = w + w_add;
	float tmp28 = z0;
	float tmp20 = y0;
	float tmp12 = x0;
	int eax = (IntPower_2_to_16 < 17 && IntPower_2_to_16 >= 1 ? IntPower_2_to_16 : 2) - 1;
	for (;;) {
		int t8 = eax - 1;
		if (t8 <= 0) break;
		float t9 = tmp28 * w + tmp36 * z0;
		float tmp36_next = tmp12 * w + tmp36 * x0 + tmp20 * z0 + tmp28 * y0;
		float tmp28_next = tmp12 * z0 + tmp28 * x0 - tmp20 * w - tmp36 * y0;
		float tmp20_next = tmp12 * y0 + tmp20 * x0 - t6 * tmp28 * z0 - t9 * t5 + t6 * tmp36 * w;
		tmp12 = tmp12 * x0 - tmp20 * y0 - t5 * tmp28 * z0 + t9 * t6 + t5 * tmp36 * w;
		eax = t8;
		tmp36 = tmp36_next;
		tmp28 = tmp28_next;
		tmp20 = tmp20_next;
	}
	float t7 = tmp28 * w + tmp36 * z0;
	x = tmp12 * x0 - tmp20 * y0 - t5 * tmp28 * z0 + t7 * t6 + t5 * tmp36 * w + it.J1;
	y = tmp12 * y0 + tmp20 * x0 - t6 * tmp28 * z0 - t7 * t5 + t6 * tmp36 * w + it.J2;
	z = tmp12 * z0 + tmp28 * x0 - tmp20 * w - tmp36 * y0 + it.J3;
	w = tmp12 * w + tmp36 * x0 + tmp20 * z0 + tmp28 * y0 + it.J4;
}
