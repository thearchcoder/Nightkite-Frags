#donotrun
// hextgridIFS
// M3Formulas/hextgridIFS.m3f from github.com/thargor6/mb3d
// Status: verified
// Converted to single precision for Fragmentarium
//
// Options: VERSION=6, DEOPTION=20, SSE2
// Parameters
//   Double         RadiusMod        default 1
//   2doubles       Scale            default 2
//   2doubles       Z add            default 0
//   Double         Y add            default 0
//   Double         X add            default 0
//   Double         Grid styling     default 0.12
//   Integer        Apply scale+add  default 1
//   3singleangles  PlaneRot         default 0
// Constants: double const0 = 8, double const1 = 6, double const2 = 4, double const3 = 2, double const4 = 3.46410162, double const5 = 6.92820323
//
// Beautiful iso-surface made of a hexagonal grid of tubes.
// Taken from K3DSurf forum, posted by user furan.
//
// Equation;
//   1 + 8*z^2
//   + cos(4*y)  +cos(2*sqrt(3)*x-2*y)  +cos(2*sqrt(3)*x+2*y)
//   + 0.12*( cos(4*sqrt(3)*x) +cos(6*y -2*sqrt(3)*x)  +cos(6*y +2*sqrt(3)*x)) = 0
//
// Luca GN 2012

#group hextgridIFS
// RadiusMod
uniform float RadiusMod; slider[-2,1,2]
// Scale
uniform float Scale; slider[-4,2,4]
// Z add
uniform float Z_add; slider[-2,0,2]
// Y add
uniform float Y_add; slider[-2,0,2]
// X add
uniform float X_add; slider[-2,0,2]
// Grid styling
uniform float Grid_styling; slider[-2,0.12,2]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// PlaneRot X
uniform float PlaneRot_X; slider[-180,0,180]
// PlaneRot Y
uniform float PlaneRot_Y; slider[-180,0,180]
// PlaneRot Z
uniform float PlaneRot_Z; slider[-180,0,180]
#group default

mat3 mb3d_hextgridifs_m0;

void mb3d_hextgridifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = t2 * mb3d_hextgridifs_m0[0][0] + t3 * mb3d_hextgridifs_m0[0][1] + t4 * mb3d_hextgridifs_m0[0][2];
	float t6 = 3.46410162 * t5;
	float t7 = t2 * mb3d_hextgridifs_m0[1][0] + t3 * mb3d_hextgridifs_m0[1][1] + t4 * mb3d_hextgridifs_m0[1][2];
	float t8 = 6.0 * t7;
	float t9 = cos(t6 + t8) * Grid_styling;
	bool t10 = t9 >= 0.0;
	float t11 = cos(t8 - t6) * Grid_styling;
	bool t12 = t11 >= 0.0;
	float t13 = cos(6.92820323 * t5) * Grid_styling;
	bool t14 = t13 >= 0.0;
	float t15 = 2.0 * t7;
	float t16 = cos(t6 + t15);
	bool t17 = t16 >= 0.0;
	float t18 = cos(t6 - t15);
	bool t19 = t18 >= 0.0;
	float t20 = cos(4.0 * t7);
	bool t21 = t20 >= 0.0;
	float t22 = t2 * mb3d_hextgridifs_m0[2][0] + t3 * mb3d_hextgridifs_m0[2][1] + t4 * mb3d_hextgridifs_m0[2][2];
	float t23 = abs(8.0 * (t22 * t22) + RadiusMod);
	float t24 = t21 ? t20 + t23 : t23;
	float t25 = t19 ? t18 + t24 : t24;
	float t26 = t17 ? t16 + t25 : t25;
	float t27 = t14 ? t13 + t26 : t26;
	float t28 = t12 ? t11 + t27 : t27;
	float t29 = t21 ? 0.0 : -t20;
	float t30 = t19 ? t29 : t29 - t18;
	float t31 = t17 ? t30 : t30 - t16;
	float t32 = t14 ? t31 : t31 - t13;
	float t33 = t12 ? t32 : t32 - t11;
	float t34 = sqrt(t10 ? t9 + t28 : t28) - sqrt(t10 ? t33 : t33 - t9);
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t34 / Scale : t34;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}

void mb3d_hextgridifs_prepare() {
	mb3d_hextgridifs_m0 = m3_rot3(PlaneRot_X, PlaneRot_Y, PlaneRot_Z);
}
