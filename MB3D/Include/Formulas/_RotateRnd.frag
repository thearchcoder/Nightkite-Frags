#donotrun
// _RotateRnd
// M3Formulas/_RotateRnd.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=2, DEOPTION=-1
// Parameters
//   Double   XY Rot Range (-2 ... 2)  default 0.2
//   Double   XZ Rot Range             default 0.2
//   Double   YZ Rot Range             default 0.2
//   Integer  XY Rand. Seed            default -84371888
//   Integer  XZ Rand. Seed            default -84375168
//   Integer  YZ Rand. Seed            default -84321698
// Constants: double const0 = 2, double const1 = 0.000122078, double const2 = 1
// Pops an empty x87 stack. Harmless on the CPU.
// Reads an empty x87 register. The CPU gives NaN there.
// Writes an empty x87 register
//
// Note 1; This transform may be a bit slow (more fast if you disable some rotations,
// use values out of range like 3)
// Note 2; A rotation range of '0' (or '-0') is NOT reccomended because it involves in
// no rotation; the calculus are way faster if you set a value out of range (and the
// result is identical).
//
// This special transform generates a pseudorandom vector that depends on the iteration
// count, and a random seed that you can choose for each axis.
// Then it rotates x,y,z "randomly".
// The fractals that you will get will not be exactly self similar, that is fun!
// Try to use this with Menger to see a fractal that changes when you zoom...
//
// Luca GN 2012
// umulhi(a, b) = high 32 bits of unsigned a * b

#group _RotateRnd
// XY Rot Range (-2 ... 2)
uniform float XY_Rot_Range_2_2; slider[-2,0.2,2]
// XZ Rot Range
uniform float XZ_Rot_Range; slider[-2,0.2,2]
// YZ Rot Range
uniform float YZ_Rot_Range; slider[-2,0.2,2]
// XY Rand. Seed
uniform int XY_Rand_Seed; slider[-168743776,-84371888,10]
// XZ Rand. Seed
uniform int XZ_Rand_Seed; slider[-168750336,-84375168,10]
// YZ Rand. Seed
uniform int YZ_Rand_Seed; slider[-168643396,-84321698,10]
#group default

void mb3d_rotaternd_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = abs(XZ_Rot_Range) <= 2.0;
	bool t2 = abs(XY_Rot_Range_2_2) <= 2.0;
	int t3 = it.bFirstIt + 1;
	int t4 = (t3 & 0xFFFF0000) | (((t3 & 65535) - 15623) & 65535);
	int t5 = (t4 * t4) & 65535;
	int t6 = (XY_Rand_Seed & 65535) * t5;
	float t7 = (0.000122078 * float(((XY_Rand_Seed & 0xFFFF0000) | (t6 & 65535)) & 16383) - 1.0) * XY_Rot_Range_2_2;
	bool t8 = t7 <= 1.0;
	int t9 = (XZ_Rand_Seed & 65535) * t5;
	int t10 = (YZ_Rand_Seed & 65535) * t5;
	int t11 = (((((m3_umulhi(t4, t4) & 0xFFFF0000) | (int(uint(t6) >> 16) & 65535)) & 0xFFFF0000) | (int(uint(t9) >> 16) & 65535)) & 0xFFFF0000) | (int(uint(t10) >> 16) & 65535);
	int t12 = t11 & 0xFFFF0000;
	int t13 = t12 | 1;
	bool t14 = t7 <= -1.0;
	float t15 = t8 ? (t14 ? -(t7 + 2.0) : t7) : 2.0 - t7;
	float t16 = sqrt(1.0 - t15 * t15);
	float t17 = ((!t8 ? t13 : !t14 ? t12 : t13) & 65535) == 0 ? t16 : -t16;
	float t18 = t2 ? x * t17 + y * t15 : x;
	float t19 = (0.000122078 * float(((XZ_Rand_Seed & 0xFFFF0000) | (t9 & 65535)) & 16383) - 1.0) * XZ_Rot_Range;
	bool t20 = t19 <= 1.0;
	int t21 = !t2 ? t12 : 0x00600000;
	int t22 = t21 | 1;
	bool t23 = t19 <= -1.0;
	int t24 = !t20 ? t22 : !t23 ? t21 : t22;
	float t25 = t20 ? (t23 ? -(t19 + 2.0) : t19) : 2.0 - t19;
	float t26 = sqrt(1.0 - t25 * t25);
	float t27 = (t24 & 65535) == 0 ? t26 : -t26;
	bool t28 = abs(YZ_Rot_Range) <= 2.0;
	float t29 = t2 ? y * t17 - x * t15 : y;
	float t30 = (0.000122078 * float(((YZ_Rand_Seed & 0xFFFF0000) | (t10 & 65535)) & 16383) - 1.0) * YZ_Rot_Range;
	bool t31 = t30 <= 1.0;
	int t32 = (!t1 ? (!t2 ? t11 : 0x006000E8) : t24) & 0xFFFF0000;
	int t33 = t32 | 1;
	bool t34 = t30 <= -1.0;
	float t35 = t31 ? (t34 ? -(t30 + 2.0) : t30) : 2.0 - t30;
	float t36 = sqrt(1.0 - t35 * t35);
	float t37 = ((!t31 ? t33 : !t34 ? t32 : t33) & 65535) == 0 ? t36 : -t36;
	float t38 = t1 ? z * t27 - t18 * t25 : z;
	x = t1 ? t18 * t27 + z * t25 : t18;
	y = t28 ? t29 * t37 + t38 * t35 : t29;
	z = t28 ? t38 * t37 - t29 * t35 : t38;
	it.bFirstIt = t3;
}
