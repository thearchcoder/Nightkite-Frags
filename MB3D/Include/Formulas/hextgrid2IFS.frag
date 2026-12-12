#donotrun
// hextgrid2IFS
// M3Formulas/hextgrid2IFS.m3f from github.com/thargor6/mb3d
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
//   Double         Grid styling     default 1
//   Integer        Apply scale+add  default 1
//   3singleangles  PlaneRot         default 0
// Constants: double const0 = -2, double const1 = 0.5, double const2 = 0.866025, double const3 = -3, double const4 = 0.288675
//
// Beautiful iso-surface made of a hexagonal grid of tubes.
// Taken from K3DSurf forum, posted by user abdelhamid belaid.
//
// Equation (I optimized it btw);
//  min(max(abs(y-floor(y/2+0.5)*2),
//  abs(x-3/cos(pi/6)*floor(x/3*cos(pi/6)+0.5))*cos(pi/6)
//  +abs(y-floor(y/2+0.5)*2)*sin(pi/6))-1,
//  abs(y-floor(y/2+0.5)*2))^2+z^2-0.0225
//
// Luca GN 2012
// roundEven(x) rounds to nearest, ties to even (x87 default)

#group hextgrid2IFS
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
uniform float Grid_styling; slider[-2,1,2]
// Apply scale+add
uniform int Apply_scale_add; slider[0,1,10]
// PlaneRot X
uniform float PlaneRot_X; slider[-180,0,180]
// PlaneRot Y
uniform float PlaneRot_Y; slider[-180,0,180]
// PlaneRot Z
uniform float PlaneRot_Z; slider[-180,0,180]
#group default

mat3 mb3d_hextgrid2ifs_m0;

void mb3d_hextgrid2ifs_formula(inout float x, inout float y, inout float z, inout float w, inout M3Iteration it)
{
	bool t1 = Apply_scale_add == 0;
	float t2 = x * Scale + X_add;
	float t3 = y * Scale + Y_add;
	float t4 = z * Scale + Z_add;
	float t5 = t2 * mb3d_hextgrid2ifs_m0[1][0] + t3 * mb3d_hextgrid2ifs_m0[1][1] + t4 * mb3d_hextgrid2ifs_m0[1][2];
	float t6 = abs(-2.0 * roundEven(0.5 * t5) + t5);
	float t7 = t2 * mb3d_hextgrid2ifs_m0[0][0] + t3 * mb3d_hextgrid2ifs_m0[0][1] + t4 * mb3d_hextgrid2ifs_m0[0][2];
	float t8 = 0.5 * t6 + abs(-3.0 * roundEven(0.288675 * t7) + 0.866025 * t7);
	float t9 = (t8 <= t6 ? t6 : t8) - Grid_styling;
	float t10 = t9 <= t6 ? t9 : t6;
	float t11 = t2 * mb3d_hextgrid2ifs_m0[2][0] + t3 * mb3d_hextgrid2ifs_m0[2][1] + t4 * mb3d_hextgrid2ifs_m0[2][2];
	float t12 = sqrt(t10 * t10 + t11 * t11) - RadiusMod;
	x = t1 ? x : t2;
	y = t1 ? y : t3;
	z = t1 ? z : t4;
	it.Rout = t1 ? t12 / Scale : t12;
	it.VaryScale = t1 ? it.VaryScale : it.VaryScale * Scale;
}

void mb3d_hextgrid2ifs_prepare() {
	mb3d_hextgrid2ifs_m0 = m3_rot3(PlaneRot_X, PlaneRot_Y, PlaneRot_Z);
}
