#donotrun
// Msltoe_Sym
// M3Formulas/Msltoe_Sym.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DESCALE=1, SIPOWER=2
// Constants: double const0 = 0.39269908169872414, double const1 = 0.7853981633974483, double const2 = 1, double const3 = 2, double const4 = 6.283185307179586
// Has a loop

#group Msltoe_Sym
#group default

const float mb3d_msltoe_sym_TWO_PI = 6.283185307179586;
const float mb3d_msltoe_sym_QUARTER_PI = 0.7853981633974483;

void mb3d_msltoe_sym_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	float xx = x * x;
	float tmp28 = 0.0;
	float tmp20 = atan(z, y) + mb3d_msltoe_sym_TWO_PI;
	for (;;) {
		if (!(tmp20 > 0.39269908169872414)) break;
		tmp28 = tmp28 - mb3d_msltoe_sym_QUARTER_PI;
		tmp20 = tmp20 - mb3d_msltoe_sym_QUARTER_PI;
	}
	float t1 = cos(tmp28);
	float t2 = sin(tmp28);
	float t3 = y * t1 - z * t2;
	float t4 = t3 * t3;
	float t5 = y * t2 + z * t1;
	float t6 = t5 * t5;
	float t7 = xx + t4;
	float t8 = 1.0 - t6 / (t7 + t6);
	float t9 = 2.0 * x * t3 * t8;
	float t10 = sqrt(t7) * (2.0 * t5);
	x = (xx - t4) * t8 + it.J1;
	y = t9 * t1 + t10 * t2 + it.J2;
	z = t10 * t1 - t9 * t2 + it.J3;
}
