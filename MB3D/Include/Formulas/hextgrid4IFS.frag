#donotrun
// hextgrid4IFS
// M3Formulas/hextgrid4IFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double         RadiusMod        default 0.2
//   2doubles       Scale            default 2
//   2doubles       Z add            default 0
//   Double         Y add            default 0
//   Double         X add            default 0
//   Double         Styling1         default 1
//   Integer        Apply scale+add  default 1
//   3singleangles  PlaneRot         default 0
//   Double         Styling2         default 0.5
//   Double         Styling3         default -0.333333333333
// Constants: double const0 = 0.5, double const1 = 3.4641016, double const2 = 0.866025
//
// Iso-surface made of a hexagonal grid of tubes, styled to show the illusion of a cube pattern.
// Code by me, it's much more complicated than Knighty's but also more flexible!
//
// Luca GN 2012
// roundEven(x) rounds to nearest, ties to even (x87 default)
// int(x) x87 conversion, 0x80000000 for NaN or out of range

#group hextgrid4IFS
// RadiusMod
uniform float RadiusMod; slider[-2,0.2,2]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-2,0,2]
// Styling1
uniform float Styling1; slider[-2,1,2]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// PlaneRot X
uniform float PlaneRot_X; slider[-180,0,180]
// PlaneRot Y
uniform float PlaneRot_Y; slider[-180,0,180]
// PlaneRot Z
uniform float PlaneRot_Z; slider[-180,0,180]
// Styling2
uniform float Styling2; slider[-2,0.5,2]
// Styling3
uniform float Styling3; slider[-2,-0.333333333333,2]
#group default

mat3 mb3d_hextgrid4ifs_m0;

void mb3d_hextgrid4ifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = abs(t2 * mb3d_hextgrid4ifs_m0[0][0] + t3 * mb3d_hextgrid4ifs_m0[0][1] + t4 * mb3d_hextgrid4ifs_m0[0][2]);
	float t6 = float(int(roundEven(t5)));
	float t7 = 3.4641016 * Styling1;
	float t8 = t7 * Styling2;
	float t9 = t2 * mb3d_hextgrid4ifs_m0[1][0] + t3 * mb3d_hextgrid4ifs_m0[1][1] + t4 * mb3d_hextgrid4ifs_m0[1][2];
	float t10 = abs(t6 * t8 - t9);
	float t11 = t7 * Styling3;
	float t12 = abs(t10 - roundEven(t10 / t7) * t7) + t11;
	float t13 = abs(t5 - t6);
	float t14 = t12 <= t13 ? t13 : t12;
	float t15 = 0.5 * t5;
	float t16 = 0.866025 * t9;
	float t17 = abs(t15 - t16);
	float t18 = float(int(roundEven(t17)));
	float t19 = 0.5 * t9;
	float t20 = 0.866025 * t5;
	float t21 = abs(t18 * t8 + (t19 + t20));
	float t22 = abs(t21 - roundEven(t21 / t7) * t7) + t11;
	float t23 = abs(t17 - t18);
	float t24 = t22 <= t23 ? t23 : t22;
	float t25 = abs(t15 + t16);
	float t26 = float(int(roundEven(t25)));
	float t27 = abs(t26 * t8 + (t19 - t20));
	float t28 = abs(t27 - roundEven(t27 / t7) * t7) + t11;
	float t29 = abs(t25 - t26);
	float t30 = t28 <= t29 ? t29 : t28;
	float t31 = t24 <= t30 ? t24 : t30;
	float t32 = t14 <= t31 ? t14 : t31;
	float t33 = t2 * mb3d_hextgrid4ifs_m0[2][0] + t3 * mb3d_hextgrid4ifs_m0[2][1] + t4 * mb3d_hextgrid4ifs_m0[2][2];
	float t34 = sqrt(t32 * t32 + t33 * t33) - RadiusMod;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t34 / Scale : t34;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}

void mb3d_hextgrid4ifs_prepare() {
	mb3d_hextgrid4ifs_m0 = m3_rot3(PlaneRot_X, PlaneRot_Y, PlaneRot_Z);
}
