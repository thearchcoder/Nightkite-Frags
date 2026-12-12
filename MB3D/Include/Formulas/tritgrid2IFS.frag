#donotrun
// tritgrid2IFS
// M3Formulas/tritgrid2IFS.m3f from github.com/thargor6/mb3d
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
//   Double         Grid styling     default 0
//   Integer        Apply scale+add  default 1
//   3singleangles  PlaneRot         default 0
// Constants: double const0 = 0.5, double const1 = 0.866025, double const2 = 1
//
// Iso-surface made of a triangular grid of tubes.
// This formula was discovered by accident fiddling with tritgrid,
// the pattern is pretty so I left it as a bonus formula.
//
// Luca GN 2012
// roundEven(x) rounds to nearest, ties to even (x87 default)
// int(x) x87 conversion, 0x80000000 for NaN or out of range
// udiv(a, b), urem(a, b): unsigned 32-bit division and remainder

#group tritgrid2IFS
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
// Grid styling
uniform float Grid_styling; slider[-2,0,2]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// PlaneRot X
uniform float PlaneRot_X; slider[-180,0,180]
// PlaneRot Y
uniform float PlaneRot_Y; slider[-180,0,180]
// PlaneRot Z
uniform float PlaneRot_Z; slider[-180,0,180]
#group default

mat3 mb3d_tritgrid2ifs_m0;

void mb3d_tritgrid2ifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = 0.866025 * (t2 * mb3d_tritgrid2ifs_m0[1][0] + t3 * mb3d_tritgrid2ifs_m0[1][1] + t4 * mb3d_tritgrid2ifs_m0[1][2]);
	float t6 = t2 * mb3d_tritgrid2ifs_m0[0][0] + t3 * mb3d_tritgrid2ifs_m0[0][1] + t4 * mb3d_tritgrid2ifs_m0[0][2];
	float t7 = 0.5 * t6;
	float t8 = t5 - t7;
	float t9 = Grid_styling - t6;
	float t10 = (m3_urem(int(roundEven(t8 + 0.5)) + 4096, 3) & 255) == 0 ? 1.0 : abs(t9 - float(int(roundEven(t9))));
	float t11 = t7 + t5;
	float t12 = (m3_urem(int(roundEven(t9 + 0.5)) + 4096, 3) & 255) == 0 ? 1.0 : abs(t11 - float(int(roundEven(t11))));
	float t13 = (m3_urem(int(roundEven(t11 + 0.5)) + 4096, 3) & 255) == 0 ? 1.0 : abs(t8 - float(int(roundEven(t8))));
	float t14 = t12 <= t13 ? t12 : t13;
	float t15 = t10 <= t14 ? t10 : t14;
	float t16 = t2 * mb3d_tritgrid2ifs_m0[2][0] + t3 * mb3d_tritgrid2ifs_m0[2][1] + t4 * mb3d_tritgrid2ifs_m0[2][2];
	float t17 = sqrt(t15 * t15 + t16 * t16) - RadiusMod;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t17 / Scale : t17;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}

void mb3d_tritgrid2ifs_prepare() {
	mb3d_tritgrid2ifs_m0 = m3_rot3(PlaneRot_X, PlaneRot_Y, PlaneRot_Z);
}
