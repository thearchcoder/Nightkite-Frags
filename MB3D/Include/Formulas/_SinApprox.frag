#donotrun
// _SinApprox
// M3Formulas/_SinApprox.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Integer  Index     default 1
//   Single   Offset 1  default 0
//   Single   Scale 1   default 1
//   Single   Scale 2   default 1
//   Single   Offset 2  default 0
// Constants: double const0 = 0.1591549430918953, double const1 = 1.5707963267948966, double const2 = 0.1481481481481481
// Reads memory at a computed index (turned into a select over 4 entries)
// Writes memory at a computed index (turned into selects over 4 entries)
//
// A faster sine approximation.
//
// Index:
// Do this function on vectorpart:
//
// 0: x
// 1: y
// 2: z
// 3: w
//
//
// The function itself:
//
// a = SinApprox((a - offset1) * scale1) * scale2 + offset2
// roundEven(x) rounds to nearest, ties to even (x87 default)

#group _SinApprox
// Index
uniform int Index; slider[0,1,10]
// Offset 1
uniform float Offset_1; slider[-2,0,2]
// Scale 1
uniform float Scale_1; slider[-2,1,2]
// Scale 2
uniform float Scale_2; slider[-2,1,2]
// Offset 2
uniform float Offset_2; slider[-2,0,2]
#group default

const float mb3d_sinapprox_PI = 3.141592653589793;
const float mb3d_sinapprox_HALF_PI = 1.5707963267948966;

void mb3d_sinapprox_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	int t1 = Index & 3;
	bool t2 = t1 == 0;
	bool t3 = t1 == 1;
	bool t4 = t1 == 2;
	float t5 = 0.1591549430918953 * (((t2 ? x : t3 ? y : t4 ? z : w) - Offset_1) * Scale_1);
	float t6 = t5 - roundEven(t5 - 0.5);
	float t7 = t6 + t6;
	bool t8 = t7 <= 1.0;
	float t9 = mb3d_sinapprox_PI * (t8 ? t7 : 2.0 - t7);
	bool t10 = t9 >= mb3d_sinapprox_HALF_PI;
	int t11 = t8 ? 0 : 0x80000000;
	float t12 = t10 ? t9 - mb3d_sinapprox_PI : t9;
	float t13 = 0.1481481481481481 * (t12 * t12 * t12);
	float t14 = (((!t10 ? t11 : t11 ^ 0x80000000) & 0x80000000) < 0 ? t13 - t12 : t12 - t13) * Scale_2 + Offset_2;
	x = t2 ? t14 : x;
	y = t3 ? t14 : y;
	z = t4 ? t14 : z;
	w = t1 == 3 ? t14 : w;
}
