#donotrun
// tritgridIFS
// M3Formulas/tritgridIFS.m3f from github.com/thargor6/mb3d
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
// Constants: double const0 = 0.5, double const1 = 0.866025
//
// Iso-surface made of a triangular grid of tubes.
// a = abs(styl-x - int(styl-x));
// x = x/2; y = y * sqrt(3)/2;
// b = abs(x+y - int(x+y));
// c = abs(x-y - int(x-y));
// DE = sqrt(sqr(min(a,b,c)) + sqr(z)) - tuberad;
//
// Luca GN 2012
// roundEven(x) rounds to nearest, ties to even (x87 default)
// int(x) x87 conversion, 0x80000000 for NaN or out of range

#group tritgridIFS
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

mat3 mb3d_tritgridifs_m0;

void mb3d_tritgridifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = t2 * mb3d_tritgridifs_m0[0][0] + t3 * mb3d_tritgridifs_m0[0][1] + t4 * mb3d_tritgridifs_m0[0][2];
	float t6 = Grid_styling - t5;
	float t7 = abs(t6 - float(int(roundEven(t6))));
	float t8 = 0.5 * t5;
	float t9 = 0.866025 * (t2 * mb3d_tritgridifs_m0[1][0] + t3 * mb3d_tritgridifs_m0[1][1] + t4 * mb3d_tritgridifs_m0[1][2]);
	float t10 = t8 + t9;
	float t11 = abs(t10 - float(int(roundEven(t10))));
	float t12 = t9 - t8;
	float t13 = abs(t12 - float(int(roundEven(t12))));
	float t14 = t11 <= t13 ? t11 : t13;
	float t15 = t7 <= t14 ? t7 : t14;
	float t16 = t2 * mb3d_tritgridifs_m0[2][0] + t3 * mb3d_tritgridifs_m0[2][1] + t4 * mb3d_tritgridifs_m0[2][2];
	float t17 = sqrt(t15 * t15 + t16 * t16) - RadiusMod;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t17 / Scale : t17;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}

void mb3d_tritgridifs_prepare() {
	mb3d_tritgridifs_m0 = m3_rot3(PlaneRot_X, PlaneRot_Y, PlaneRot_Z);
}
