#donotrun
// _PlusSinApp
// M3Formulas/_PlusSinApp.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Integer  Index1    default 1
//   Integer  Index2    default 2
//   Single   Offset 1  default 0
//   Single   Scale 1   default 1
//   Single   Scale 2   default 1
//   Single   Offset 2  default 0
// Constants: double const0 = 0.1591549430918953, double const1 = 1.5707963267948966, double const2 = 0.1481481481481481
// Reads memory at a computed index (turned into a select over 4 entries)
// Writes memory at a computed index (turned into selects over 4 entries)
//
// Like the _YplusSinZ formula, but with more options and a fast sine approximation.
//
// Indices gives the vectorparts:
// 0: x
// 1: y
// 2: z
// 3: w
//
// Don't use index 3 (w) with 3d analytic formulas, because w is used for the distance estimation!
//
// The formula:
// Vec[Index1] = Vec[Index1] + SineApprox((Vec[Index2] - Offset1) * Scale1) * Scale2 + Offset2
// roundEven(x) rounds to nearest, ties to even (x87 default)

#group _PlusSinApp
// Index1
uniform int Index1; slider[0,1,10]
// Index2
uniform int Index2; slider[0,2,10]
// Offset 1
uniform float Offset_1; slider[-2,0,2]
// Scale 1
uniform float Scale_1; slider[-2,1,2]
// Scale 2
uniform float Scale_2; slider[-2,1,2]
// Offset 2
uniform float Offset_2; slider[-2,0,2]
#group default

const float mb3d_plussinapp_PI = 3.141592653589793;
const float mb3d_plussinapp_HALF_PI = 1.5707963267948966;

void mb3d_plussinapp_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	int t1 = Index1 & 3;
	bool t2 = t1 == 0;
	int t3 = Index2 & 3;
	float t4 = 0.1591549430918953 * (((t3 == 0 ? x : t3 == 1 ? y : t3 == 2 ? z : w) - Offset_1) * Scale_1);
	float t5 = t4 - roundEven(t4 - 0.5);
	float t6 = t5 + t5;
	bool t7 = t6 <= 1.0;
	float t8 = mb3d_plussinapp_PI * (t7 ? t6 : 2.0 - t6);
	bool t9 = t8 >= mb3d_plussinapp_HALF_PI;
	int t10 = t7 ? 0 : 0x80000000;
	float t11 = t9 ? t8 - mb3d_plussinapp_PI : t8;
	float t12 = 0.1481481481481481 * (t11 * t11 * t11);
	bool t13 = t1 == 1;
	bool t14 = t1 == 2;
	float t15 = (((!t9 ? t10 : t10 ^ 0x80000000) & 0x80000000) < 0 ? t12 - t11 : t11 - t12) * Scale_2 + Offset_2 + (t2 ? x : t13 ? y : t14 ? z : w);
	x = t2 ? t15 : x;
	y = t13 ? t15 : y;
	z = t14 ? t15 : z;
	w = t1 == 3 ? t15 : w;
}
